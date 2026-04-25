<?php

use Livewire\Volt\Component;

new class extends Component {
    public $messages = [];
    public $input = '';
    public $isOpen = false;
    public $isLoading = false;

    public function mount()
    {
        $this->messages = [
            [
                'role' => 'bot',
                'content' => 'Halo! Saya **Polka AI**, asisten virtual Politeknik Krakatau. Ada yang bisa saya bantu terkait informasi kampus atau pendaftaran?'
            ]
        ];
    }

    public function toggle()
    {
        $this->isOpen = !$this->isOpen;
        if ($this->isOpen) {
            $this->dispatch('chat-opened');
        }
    }

    public function sendMessage()
    {
        if (empty(trim($this->input))) return;

        $userMessage = $this->input;
        $this->messages[] = ['role' => 'user', 'content' => $userMessage];
        $this->input = '';
        $this->isLoading = true;

        // Simulate AI thinking
        $this->dispatch('scroll-chat');
        
        // Use a small delay for simulation or call an actual AI service here
        $this->processAI($userMessage);
    }

    public function processAI($query)
    {
        // Ambil data dinamis dari Database untuk konteks AI
        $programs = \App\Models\Program::where('is_active', true)->select('name', 'description')->get()->map(function($p) {
            return "- {$p->name}: " . strip_tags($p->description);
        })->implode("\n");

        $contacts = \App\Models\ContactInfo::select('type', 'value', 'label')->get()->map(function($c) {
            return "- {$c->label} ({$c->type}): {$c->value}";
        })->implode("\n");

        // Ambil basis pengetahuan statis dari JSON
        $knowledgePath = storage_path('app/chatbot/knowledge.json');
        $staticKnowledge = \Illuminate\Support\Facades\File::exists($knowledgePath) ? \Illuminate\Support\Facades\File::get($knowledgePath) : '{}';

        // Gabungkan dalam System Instruction agar AI memiliki konteks kampus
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

        $groqKey = config('services.groq.key');
        $geminiKey = config('services.gemini.key');
        $aiResponse = "";

        try {
            // Priority 1: GROQ (Sangat Cepat)
            if ($groqKey) {
                $messages = [['role' => 'system', 'content' => $systemInstruction]];
                $history = array_slice($this->messages, -6);
                foreach ($history as $chat) {
                    $messages[] = [
                        'role' => ($chat['role'] === 'user' ? 'user' : 'assistant'),
                        'content' => $chat['content']
                    ];
                }

                $response = \Illuminate\Support\Facades\Http::withoutVerifying()
                    ->withToken($groqKey)
                    ->post("https://api.groq.com/openai/v1/chat/completions", [
                        'model' => config('services.groq.model', 'llama-3.3-70b-versatile'),
                        'messages' => $messages,
                        'temperature' => 0.7,
                        'max_tokens' => 1024,
                    ]);

                if ($response->successful()) {
                    $aiResponse = $response->json()['choices'][0]['message']['content'] ?? "";
                }
            }

            // Priority 2: Gemini Fallback (Jika Groq gagal atau tidak ada key)
            if (empty($aiResponse) && $geminiKey) {
                $contents = [];
                $history = array_slice($this->messages, -6);
                foreach ($history as $chat) {
                    $contents[] = [
                        'role' => ($chat['role'] === 'user' ? 'user' : 'model'),
                        'parts' => [['text' => $chat['content']]]
                    ];
                }

                $response = \Illuminate\Support\Facades\Http::withoutVerifying()
                    ->post("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={$geminiKey}", [
                        'contents' => $contents,
                        'system_instruction' => ['parts' => [['text' => $systemInstruction]]],
                        'generationConfig' => ['temperature' => 0.7, 'maxOutputTokens' => 800]
                    ]);

                if ($response->successful()) {
                    $aiResponse = $response->json()['candidates'][0]['content']['parts'][0]['text'] ?? "";
                }
            }

            // Final Fallback jika semua gagal
            if (empty($aiResponse)) {
                $aiResponse = "Maaf, saya sedang tidak bisa terhubung ke otak buatan saya. Silakan hubungi bagian administrasi untuk bantuan langsung.";
            }

        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Chatbot Livewire Error: ' . $e->getMessage());
            $aiResponse = "Maaf, terjadi kesalahan sistem. Silakan coba beberapa saat lagi.";
        }

        $this->messages[] = ['role' => 'bot', 'content' => $aiResponse];
        $this->isLoading = false;
        $this->dispatch('scroll-chat');
    }
}; ?>

<div x-data="{ 
    open: @entangle('isOpen'),
    scrollBottom() {
        const el = this.$refs.messages;
        if(el) {
            setTimeout(() => {
                el.scrollTop = el.scrollHeight;
            }, 50);
        }
    }
}" 
x-on:chat-opened.window="scrollBottom()"
x-on:scroll-chat.window="scrollBottom()"
class="chatbot-wrapper" 
style="position: fixed; bottom: 20px; right: 20px; z-index: 1000; font-family: 'Plus Jakarta Sans', sans-serif;">
    
    {{-- Trigger Button --}}
    <button @click="open = !open" 
            class="chatbot-trigger" 
            :class="open ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'"
            aria-label="Buka Chatbot">
        <div class="trigger-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
        </div>
        {{-- Text hidden via CSS or removed --}}
    </button>

    {{-- Chat Window --}}
    <div x-show="open" 
         x-transition:enter="transition ease-out duration-300 transform"
         x-transition:enter-start="opacity-0 translate-y-12 scale-95"
         x-transition:enter-end="opacity-100 translate-y-0 scale-100"
         x-transition:leave="transition ease-in duration-200 transform"
         x-transition:leave-start="opacity-100 translate-y-0 scale-100"
         x-transition:leave-end="opacity-0 translate-y-12 scale-95"
         class="chatbot-window active"
         style="display: none;">
        
        {{-- Window Header --}}
        <div class="chatbot-header">
            <div class="header-info">
                <div class="bot-avatar" style="background: white; border: 2px solid #e2e8f0; display: flex; align-items: center; justify-content: center; overflow: hidden; border-radius: 12px;">
                    <img src="{{ asset('images/mascot.svg') }}" alt="Polka AI" onerror="this.onerror=null; this.src='{{ asset('favicon.ico') }}'" style="width: 80%; height: 80%; object-fit: contain;">
                    <span class="status-indicator"></span>
                </div>
                <div>
                    <h3 class="bot-name">Polka AI</h3>
                    <p class="bot-status">Online • Asisten Virtual</p>
                </div>
            </div>
            <button @click="open = false" class="close-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>

        {{-- Messages Area --}}
        <div x-ref="messages" class="chatbot-messages">
            @foreach($messages as $msg)
                <div class="message {{ $msg['role'] === 'user' ? 'user-message' : 'bot-message' }}">
                    {!! nl2br(e($msg['content'])) !!}
                </div>
            @endforeach

            {{-- Loading Indicator --}}
            @if($isLoading)
                <div class="chatbot-loading">
                    <div class="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            @endif
        </div>

        {{-- Input Area --}}
        <div class="chatbot-input-area">
            <form wire:submit.prevent="sendMessage" class="flex gap-2">
                <input type="text" 
                       wire:model="input" 
                       placeholder="Ketik pesan..." 
                       autocomplete="off"
                       class="flex-grow border border-slate-200 p-3 rounded-xl text-sm outline-none focus:border-blue-500 transition-all">
                <button type="submit" class="send-btn shrink-0" wire:loading.attr="disabled">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                </button>
            </form>
        </div>
    </div>
</div>
