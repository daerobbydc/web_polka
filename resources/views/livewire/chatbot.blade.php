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
        // Simple mock logic for demonstration
        // In real app, this could call Gemini API or a database search
        $query = strtolower($query);
        $response = "Maaf, saya sedang belajar. Silakan hubungi bagian administrasi untuk informasi lebih lanjut.";

        if (str_contains($query, 'daftar') || str_contains($query, 'pendaftaran')) {
            $response = "Pendaftaran mahasiswa baru Politeknik Krakatau dapat dilakukan melalui website **pmb.poltekkrakatau.ac.id**. Apakah Anda ingin saya bantu menjelaskan persyaratannya?";
        } elseif (str_contains($query, 'prodi') || str_contains($query, 'jurusan')) {
            $response = "Kami memiliki beberapa Program Studi unggulan seperti Teknik Informatika, Teknik Industri, dan Manajemen Bisnis. Anda bisa melihat detailnya di halaman **Program Studi**.";
        } elseif (str_contains($query, 'lokasi') || str_contains($query, 'alamat')) {
            $response = "Kampus Politeknik Krakatau berlokasi di **Cilegon, Banten**. Lokasi yang sangat strategis karena dekat dengan kawasan industri besar.";
        }

        // Simulate network delay
        usleep(800000); 

        $this->messages[] = ['role' => 'bot', 'content' => $response];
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
style="position: fixed; bottom: 10px; right: 90px; z-index: 1000; font-family: 'Plus Jakarta Sans', sans-serif;">
    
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
        <div class="trigger-text">Tanya Polka AI</div>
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
                    <img src="{{ asset('images/mascot.svg') }}" alt="Polka AI" onerror="this.src='{{ asset('favicon.ico') }}'" style="width: 80%; height: 80%; object-fit: contain;">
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
