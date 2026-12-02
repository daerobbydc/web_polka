<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

use App\Models\Program;
use App\Models\ContactInfo;
use App\Models\Setting;
use Illuminate\Support\Facades\File;

class ChatbotController extends Controller
{
    /**
     * Handle the chatbot conversation.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\JsonResponse
     */
    public function chat(Request $request)
    {
        $request->validate([
            'message' => 'required|string|max:1000',
            'history' => 'nullable|array',
        ]);

        $userMessage = $request->input('message');
        $history = $request->input('history', []);
        
        // Ambil konfigurasi AI dari Pengaturan Admin (fallback ke .env/config)
        $provider = strtolower(trim((string) (Setting::getValue('ai_provider') ?: 'groq')));
        $groqKey = trim((string) (Setting::getValue('groq_api_key') ?: config('services.groq.key')));
        $groqModel = trim((string) (Setting::getValue('groq_model') ?: config('services.groq.model', 'qwen/qwen3.8-27b')));
        $geminiKey = trim((string) (Setting::getValue('gemini_api_key') ?: config('services.gemini.key')));
        $geminiModel = trim((string) (Setting::getValue('gemini_model') ?: 'gemini-2.5-flash'));

        // 1. Ambil data dinamis dari Database
        $programs = Program::where('is_active', true)->select('name', 'description')->get()->map(function($p) {
            return "- {$p->name}: " . strip_tags($p->description);
        })->implode("\n");

        $contacts = ContactInfo::select('type', 'value', 'label')->get()->map(function($c) {
            return "- {$c->label} ({$c->type}): {$c->value}";
        })->implode("\n");

        // 2. Ambil basis pengetahuan statis dari JSON
        $knowledgePath = storage_path('app/chatbot/knowledge.json');
        $staticKnowledge = File::exists($knowledgePath) ? File::get($knowledgePath) : '{}';
        
        // 3. Gabungkan dalam System Instruction
        $systemInstruction = "Anda adalah 'Polka AI', asisten cerdas resmi dari Politeknik Krakatau. " .
            "Tanggapi pengguna dengan ramah, profesional, dan dalam bahasa Indonesia yang baik.\n\n" .
            "INFORMASI KAMPUS (BASIS PENGETAHUAN):\n" .
            $staticKnowledge . "\n\n" .
            "PROGRAM STUDI YANG TERSEDIA:\n" .
            $programs . "\n\n" .
            "KONTAK RESMI:\n" .
            $contacts . "\n\n" .
            "INSTRUKSI: Gunakan data di atas untuk menjawab. Jika tidak ada di data, arahkan ke kontak resmi. " .
            "Jangan memberikan informasi yang bertentangan dengan basis pengetahuan di atas.";

        try {
            $callGroq = function () use ($groqKey, $groqModel, $systemInstruction, $history, $userMessage) {
                if (!$groqKey) {
                    return null;
                }

                $messages = [['role' => 'system', 'content' => $systemInstruction]];
                foreach ($history as $chat) {
                    $messages[] = [
                        'role' => ($chat['role'] === 'user' ? 'user' : 'assistant'),
                        'content' => $chat['content']
                    ];
                }
                $messages[] = ['role' => 'user', 'content' => $userMessage];

                $response = Http::withoutVerifying()
                    ->withToken($groqKey)
                    ->post("https://api.groq.com/openai/v1/chat/completions", [
                        'model' => $groqModel,
                        'messages' => $messages,
                        'temperature' => 0.7,
                        'max_tokens' => 2048,
                    ]);

                if ($response->successful()) {
                    $data = $response->json();
                    $reply = $data['choices'][0]['message']['content'] ?? 'Maaf, saya tidak mengerti itu.';
                    $reply = trim(preg_replace('/<think>.*?<\/think>\s*/is', '', $reply));

                    return response()->json([
                        'message' => $reply ?: 'Maaf, saya tidak mengerti itu.'
                    ]);
                }

                Log::warning('Chatbot Groq API failed', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);

                return null;
            };

            $callGemini = function () use ($geminiKey, $geminiModel, $systemInstruction, $history, $userMessage) {
                if (!$geminiKey) {
                    return null;
                }

                $contents = [];
                foreach ($history as $chat) {
                    $contents[] = [
                        'role' => ($chat['role'] === 'user' ? 'user' : 'model'),
                        'parts' => [['text' => $chat['content']]]
                    ];
                }
                $contents[] = ['role' => 'user', 'parts' => [['text' => $userMessage]]];

                $response = Http::withoutVerifying()
                    ->post("https://generativelanguage.googleapis.com/v1beta/models/{$geminiModel}:generateContent?key={$geminiKey}", [
                        'contents' => $contents,
                        'system_instruction' => ['parts' => [['text' => $systemInstruction]]],
                        'generationConfig' => ['temperature' => 0.7, 'maxOutputTokens' => 800]
                    ]);

                if ($response->successful()) {
                    $data = $response->json();
                    return response()->json([
                        'message' => $data['candidates'][0]['content']['parts'][0]['text'] ?? 'Maaf, saya tidak mengerti itu.'
                    ]);
                }

                Log::warning('Chatbot Gemini API failed', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);

                return null;
            };

            $result = $provider === 'gemini'
                ? ($callGemini() ?? $callGroq())
                : ($callGroq() ?? $callGemini());

            if ($result) {
                return $result;
            }

            return response()->json(['error' => 'API Key tidak dikonfigurasi.'], 500);

        } catch (\Exception $e) {
            Log::error('Chatbot Exception: ' . $e->getMessage());
            return response()->json(['error' => 'Terjadi kesalahan sistem.'], 500);
        }
    }
}
