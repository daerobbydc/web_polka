<script setup>
import { ref, nextTick } from 'vue';
import axios from 'axios';

const isOpen = ref(false);
const isLoading = ref(false);
const inputMessage = ref('');
const messagesContainer = ref(null);

const messages = ref([
    {
        role: 'bot',
        content: 'Halo! Saya **Polka AI**, asisten virtual cerdas Politeknik Krakatau. Ada yang bisa saya bantu terkait informasi kampus, program studi, atau pendaftaran mahasiswa baru?'
    }
]);

const quickQuestions = [
    'Program studi apa saja yang tersedia?',
    'Bagaimana cara mendaftar kuliah?',
    'Apa saja fasilitas unggulan kampus?',
    'Nomor kontak resmi pendaftaran?'
];

const toggleChat = () => {
    isOpen.value = !isOpen.value;
    if (isOpen.value) {
        scrollToBottom();
    }
};

const scrollToBottom = () => {
    nextTick(() => {
        if (messagesContainer.value) {
            messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
        }
    });
};

const sendPreset = (question) => {
    inputMessage.value = question;
    sendMessage();
};

const formatMessage = (text) => {
    if (!text) return '';
    // Basic markdown parsing: **bold**, *italic*, [link](url), newlines
    let formatted = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener" class="text-blue-500 underline font-semibold">$1</a>')
        .replace(/\n/g, '<br/>');
    return formatted;
};

const sendMessage = async () => {
    const text = inputMessage.value.trim();
    if (!text || isLoading.value) return;

    messages.value.push({ role: 'user', content: text });
    inputMessage.value = '';
    isLoading.value = true;
    scrollToBottom();

    try {
        const historyPayload = messages.value.slice(-6).map(m => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.content
        }));

        const res = await axios.post('/api/chatbot/chat', {
            message: text,
            history: historyPayload
        });

        const reply = res.data?.message || 'Maaf, saya tidak dapat memproses jawaban saat ini.';
        messages.value.push({ role: 'bot', content: reply });
    } catch (err) {
        console.error('Chatbot error:', err);
        messages.value.push({
            role: 'bot',
            content: 'Maaf, terjadi kendala saat menghubungi asisten AI. Silakan coba kembali atau hubungi layanan bantuan kami.'
        });
    } finally {
        isLoading.value = false;
        scrollToBottom();
    }
};
</script>

<template>
    <div class="fixed bottom-6 right-6 z-[1040]">
        <!-- Floating Trigger Button -->
        <button
            @click="toggleChat"
            class="relative flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-3 rounded-full shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 active:scale-95 group"
            type="button"
            aria-label="Buka Chat Polka AI"
        >
            <div class="relative w-8 h-8 rounded-full overflow-hidden bg-white/20 flex items-center justify-center">
                <span class="text-lg">🤖</span>
                <span class="absolute top-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-blue-600"></span>
            </div>
            <span class="font-bold text-sm hidden sm:inline-block pr-1">Tanya Polka AI</span>
            <div v-if="!isOpen" class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
        </button>

        <!-- Chat Window Modal -->
        <div
            v-if="isOpen"
            class="fixed sm:absolute bottom-0 sm:bottom-16 right-0 w-full sm:w-[400px] h-[550px] sm:max-h-[85vh] bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden transition-all duration-300 z-[1050]"
        >
            <!-- Chat Header -->
            <div class="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white flex items-center justify-between shrink-0">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-xl shadow-inner">
                        🤖
                    </div>
                    <div>
                        <div class="flex items-center gap-2">
                            <h3 class="font-bold text-base leading-tight">Polka AI</h3>
                            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/30 text-emerald-200 border border-emerald-400/30">Online</span>
                        </div>
                        <p class="text-xs text-blue-100/80 leading-tight">Asisten Resmi Politeknik Krakatau</p>
                    </div>
                </div>
                <button
                    @click="toggleChat"
                    class="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
                    type="button"
                    aria-label="Tutup Chat"
                >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <!-- Messages Area -->
            <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/50">
                <!-- Message Bubble -->
                <div
                    v-for="(msg, index) in messages"
                    :key="index"
                    class="flex items-start gap-2.5"
                    :class="msg.role === 'user' ? 'flex-row-reverse' : ''"
                >
                    <!-- Avatar -->
                    <div
                        class="w-7 h-7 rounded-xl flex items-center justify-center text-xs shrink-0"
                        :class="msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white'"
                    >
                        {{ msg.role === 'user' ? 'Anda' : '🤖' }}
                    </div>

                    <!-- Message Body -->
                    <div
                        class="max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed"
                        :class="msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-200/80 dark:border-slate-700/80 rounded-tl-none'"
                    >
                        <div v-html="formatMessage(msg.content)"></div>
                    </div>
                </div>

                <!-- Typing Indicator -->
                <div v-if="isLoading" class="flex items-center gap-2 text-slate-400 text-xs py-2 pl-2">
                    <span class="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></span>
                    <span class="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0.2s]"></span>
                    <span class="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0.4s]"></span>
                    <span class="ml-1 text-slate-500 dark:text-slate-400">Polka AI sedang mengetik...</span>
                </div>

                <!-- Quick Questions Chips -->
                <div v-if="messages.length <= 2" class="pt-2">
                    <p class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Pertanyaan Populer:</p>
                    <div class="flex flex-wrap gap-1.5">
                        <button
                            v-for="(q, idx) in quickQuestions"
                            :key="idx"
                            @click="sendPreset(q)"
                            class="text-xs bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-full hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-left"
                            type="button"
                        >
                            {{ q }}
                        </button>
                    </div>
                </div>
            </div>

            <!-- Input Area -->
            <form @submit.prevent="sendMessage" class="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
                <input
                    v-model="inputMessage"
                    type="text"
                    placeholder="Ketik pertanyaan Anda..."
                    class="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-400"
                    :disabled="isLoading"
                />
                <button
                    type="submit"
                    :disabled="!inputMessage.trim() || isLoading"
                    class="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all shrink-0"
                    aria-label="Kirim Pesan"
                >
                    <svg class="w-4 h-4 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                </button>
            </form>
        </div>
    </div>
</template>
