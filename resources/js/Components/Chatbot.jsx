import { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const quickQuestions = [
    'Program studi apa saja yang tersedia?',
    'Bagaimana cara mendaftar kuliah?',
    'Apa saja fasilitas unggulan kampus?',
    'Nomor kontak resmi pendaftaran?',
];

const formatMessage = (text) => {
    if (!text) return '';
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(
            /\[(.*?)\]\((.*?)\)/g,
            '<a href="$2" target="_blank" rel="noopener" class="text-amber-600 dark:text-amber-400 underline font-semibold">$1</a>'
        )
        .replace(/\n/g, '<br/>');
};

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [inputMessage, setInputMessage] = useState('');
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            content:
                'Halo! Saya **Polka AI**, asisten virtual cerdas Politeknik Krakatau. Ada yang bisa saya bantu terkait informasi kampus, program studi, atau pendaftaran mahasiswa baru?',
        },
    ]);
    const messagesContainerRef = useRef(null);

    const scrollToBottom = () => {
        setTimeout(() => {
            if (messagesContainerRef.current) {
                messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
            }
        }, 0);
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [isOpen, messages, isLoading]);

    const sendTextMessage = async (textToSend) => {
        const text = textToSend.trim();
        if (!text || isLoading) return;

        const updatedMessages = [...messages, { role: 'user', content: text }];
        setMessages(updatedMessages);
        setInputMessage('');
        setIsLoading(true);

        try {
            const historyPayload = updatedMessages.slice(-6).map((m) => ({
                role: m.role === 'user' ? 'user' : 'assistant',
                content: m.content,
            }));

            const res = await axios.post('/api/chatbot/chat', {
                message: text,
                history: historyPayload,
            });

            const reply = res.data?.message || 'Maaf, saya tidak dapat memproses jawaban saat ini.';
            setMessages((prev) => [...prev, { role: 'bot', content: reply }]);
        } catch (err) {
            console.error('Chatbot error:', err);
            setMessages((prev) => [
                ...prev,
                {
                    role: 'bot',
                    content:
                        'Maaf, terjadi kendala saat menghubungi asisten AI. Silakan coba kembali atau hubungi layanan bantuan kami.',
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendTextMessage(inputMessage);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[1040]">
            {/* Floating Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="portal-btn-sheen relative flex items-center gap-3 bg-gradient-to-r from-[#07142b] via-[#0c2044] to-[#081733] hover:from-[#0b1f42] hover:to-[#102a56] text-white px-4 py-3 rounded-full shadow-2xl shadow-[#07142b]/35 border border-amber-400/30 transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] active:scale-95 group cursor-pointer"
                type="button"
                aria-label="Buka Chat Polka AI"
            >
                <div className="relative w-8 h-8 rounded-full overflow-hidden bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                    <span className="text-lg">🤖</span>
                    <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#07142b]" />
                </div>
                <span className="font-bold text-sm hidden sm:inline-block pr-1 text-white">Tanya Polka AI</span>
                {!isOpen && <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
            </button>

            {/* Chat Window Modal */}
            {isOpen && (
                <div className="portal-hero-enter fixed sm:absolute bottom-0 sm:bottom-16 right-0 w-full sm:w-[400px] h-[550px] sm:max-h-[85vh] bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-xl shadow-2xl border border-slate-200/90 dark:border-slate-800 flex flex-col overflow-hidden transition-all duration-300 z-[1050]">
                    {/* Chat Header */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-[#07142b] via-[#0c2044] to-[#081733] p-4 text-white flex items-center justify-between shrink-0 border-b border-white/10">
                        <div className="flex items-center gap-3 relative z-10">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 backdrop-blur-md flex items-center justify-center text-xl shadow-inner">
                                🤖
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-base leading-tight text-white">Polka AI</h3>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                                        Online
                                    </span>
                                </div>
                                <p className="text-xs text-slate-300 leading-tight">Asisten Resmi Politeknik Krakatau</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="relative z-10 w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white cursor-pointer"
                            type="button"
                            aria-label="Tutup Chat"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div
                        ref={messagesContainerRef}
                        className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950/50"
                    >
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div
                                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-[10px] font-black shrink-0 ${
                                        msg.role === 'user'
                                            ? 'bg-amber-500 text-slate-950'
                                            : 'bg-[#07142b] text-amber-400 border border-white/10'
                                    }`}
                                >
                                    {msg.role === 'user' ? 'Anda' : '🤖'}
                                </div>
                                <div
                                    className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                                        msg.role === 'user'
                                            ? 'bg-[#0a192f] text-white rounded-tr-none shadow-sm'
                                            : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-xs border border-slate-200/80 dark:border-slate-700/80 rounded-tl-none'
                                    }`}
                                >
                                    <div dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }} />
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex items-center gap-2 text-slate-400 text-xs py-2 pl-2">
                                <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" />
                                <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.2s]" />
                                <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce [animation-delay:0.4s]" />
                                <span className="ml-1 text-slate-500 dark:text-slate-400">Polka AI sedang mengetik...</span>
                            </div>
                        )}

                        {messages.length <= 2 && (
                            <div className="pt-2">
                                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                                    Pertanyaan Populer:
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {quickQuestions.map((q, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => sendTextMessage(q)}
                                            className="text-xs bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-full hover:bg-amber-50 dark:hover:bg-slate-700 hover:border-amber-400/60 hover:text-[#0a192f] dark:hover:text-amber-300 transition-all text-left cursor-pointer"
                                            type="button"
                                        >
                                            {q}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <form
                        onSubmit={handleSubmit}
                        className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
                    >
                        <input
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            type="text"
                            placeholder="Ketik pertanyaan Anda..."
                            className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2.5 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#0a192f]/25 dark:focus:ring-amber-400/35 transition-all placeholder:text-slate-400"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={!inputMessage.trim() || isLoading}
                            className="w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 flex items-center justify-center transition-all shrink-0 shadow-sm cursor-pointer"
                            aria-label="Kirim Pesan"
                        >
                            <svg className="w-4 h-4 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
