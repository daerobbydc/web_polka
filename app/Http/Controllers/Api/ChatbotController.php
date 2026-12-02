<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

use App\Models\Program;
use App\Models\ContactInfo;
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
        
        // Prioritaskan Groq jika ada, fallback ke Gemini
        $groqKey = config('services.groq.key') ?? env('GROQ_API_KEY');
        $geminiKey = config('services.gemini.key') ?? env('GEMINI_API_KEY');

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
            if ($groqKey) {
                // Integrasi GROQ (Sangat Cepat)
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
                        'model' => config('services.groq.model', 'llama-3.3-70b-versatile'),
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
            }

            // Fallback ke Gemini jika Groq gagal atau key tidak ada
            if ($geminiKey) {
                $contents = [];
                foreach ($history as $chat) {
                    $contents[] = [
                        'role' => ($chat['role'] === 'user' ? 'user' : 'model'),
                        'parts' => [['text' => $chat['content']]]
                    ];
                }
                $contents[] = ['role' => 'user', 'parts' => [['text' => $userMessage]]];

                $response = Http::withoutVerifying()
                    ->post("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={$geminiKey}", [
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
            }

            return response()->json(['error' => 'API Key tidak dikonfigurasi.'], 500);

        } catch (\Exception $e) {
            Log::error('Chatbot Exception: ' . $e->getMessage());
            return response()->json(['error' => 'Terjadi kesalahan sistem.'], 500);
        }
    }
}
