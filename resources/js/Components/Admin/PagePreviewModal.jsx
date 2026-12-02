import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

export default function PagePreviewModal({ show = false, page = {}, onClose }) {
    const [deviceMode, setDeviceMode] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
    const [activeTab, setActiveTab] = useState('page'); // 'page' | 'seo'

    useEffect(() => {
        const handleKeydown = (e) => {
            if (e.key === 'Escape' && show) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeydown);
        return () => window.removeEventListener('keydown', handleKeydown);
    }, [show, onClose]);

    if (!show || typeof document === 'undefined') return null;

    const containerWidthClass =
        deviceMode === 'mobile'
            ? 'max-w-[390px] border-x-4 border-slate-700/60 rounded-xl shadow-2xl'
            : deviceMode === 'tablet'
            ? 'max-w-[768px] border-x-4 border-slate-700/60 rounded-xl shadow-2xl'
            : 'w-full';

    return createPortal(
        <div className="fixed inset-0 z-[9999] flex flex-col bg-slate-950/85 backdrop-blur-md">
            {/* Top Control Bar */}
            <header className="flex-shrink-0 h-16 bg-slate-900 border-b border-slate-800 px-4 md:px-8 flex items-center justify-between z-10 shadow-lg">
                {/* Left: Title & Badge */}
                <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <div className="flex flex-col">
                        <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                            <span>Pratinjau Halaman</span>
                            <span className="text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-normal border border-blue-500/30">
                                Live Preview
                            </span>
                        </h3>
                        <p className="text-[11px] text-slate-400 truncate max-w-xs md:max-w-md font-mono">
                            /{page.slug || 'url-halaman'}
                        </p>
                    </div>
                </div>

                {/* Center: Device Switcher & Tabs */}
                <div className="flex items-center gap-4">
                    <div className="hidden sm:flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
                        <button
                            onClick={() => setActiveTab('page')}
                            className={`px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 ${
                                activeTab === 'page' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
                            }`}
                            type="button"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span>Tampilan Web</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('seo')}
                            className={`px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 ${
                                activeTab === 'seo' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
                            }`}
                            type="button"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <span>Simulasi Google</span>
                        </button>
                    </div>

                    {activeTab === 'page' && (
                        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700">
                            <button
                                onClick={() => setDeviceMode('desktop')}
                                className={`p-1.5 rounded-xl transition-all ${
                                    deviceMode === 'desktop' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'
                                }`}
                                title="Layar Desktop"
                                type="button"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </button>
                            <button
                                onClick={() => setDeviceMode('tablet')}
                                className={`p-1.5 rounded-xl transition-all ${
                                    deviceMode === 'tablet' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'
                                }`}
                                title="Layar Tablet (768px)"
                                type="button"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                            </button>
                            <button
                                onClick={() => setDeviceMode('mobile')}
                                className={`p-1.5 rounded-xl transition-all ${
                                    deviceMode === 'mobile' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'
                                }`}
                                title="Layar Mobile (390px)"
                                type="button"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                            </button>
                        </div>
                    )}
                </div>

                {/* Right: Close Button */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all font-bold text-xs flex items-center gap-1.5 border border-slate-700"
                        type="button"
                    >
                        <span>Tutup</span>
                        <kbd className="hidden md:inline px-1 py-0.5 text-[10px] bg-slate-900 rounded border border-slate-600 text-slate-400">
                            Esc
                        </kbd>
                    </button>
                </div>
            </header>

            {/* Preview Canvas */}
            <main className="flex-grow overflow-y-auto p-4 md:p-6 flex justify-center items-start bg-slate-950/60">
                {activeTab === 'page' ? (
                    <div
                        className={`${containerWidthClass} transition-all duration-300 bg-white dark:bg-black overflow-hidden shadow-2xl my-auto min-h-[500px]`}
                    >
                        {/* Simulated Website Navbar */}
                        <div className="w-full bg-[#060d1f] px-6 py-4 flex items-center justify-between border-b border-white/10 select-none">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                                    PK
                                </div>
                                <span className="text-white font-black text-xs md:text-sm tracking-tight uppercase">
                                    Politeknik Krakatau
                                </span>
                            </div>
                            <div className="hidden sm:flex items-center gap-4 text-xs font-semibold text-slate-300">
                                <span>Beranda</span>
                                <span>Tentang</span>
                                <span className="text-blue-400 border-b border-blue-400 pb-0.5 font-bold">
                                    {page.title || 'Halaman'}
                                </span>
                                <span>Kontak</span>
                            </div>
                        </div>

                        {/* Page Header Banner */}
                        <section className="relative pt-12 pb-16 md:pt-16 md:pb-24 bg-gradient-hero overflow-hidden">
                            <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
                            <div className="absolute -top-24 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px]" />
                            <div className="absolute top-1/2 -right-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px]" />

                            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                                <div className="flex items-center justify-center text-xs text-blue-200/80 mb-6 font-medium">
                                    <span>Beranda</span>
                                    <svg className="w-3 h-3 mx-2 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                    <span className="text-white font-bold">{page.title || 'Judul Halaman'}</span>
                                </div>

                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-blue-500/30 mb-6 shadow-sm">
                                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                    <span className="text-[10px] font-black text-blue-200 uppercase tracking-[0.2em]">
                                        Informasi Halaman
                                    </span>
                                </div>

                                <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
                                    {page.title || 'Judul Halaman Anda'}
                                </h1>

                                {page.excerpt && (
                                    <p className="text-blue-100/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
                                        {page.excerpt}
                                    </p>
                                )}
                            </div>
                        </section>

                        {/* Main Content Body */}
                        <section className="py-12 md:py-16 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
                            <div className="max-w-4xl mx-auto">
                                {page.featured_image && (
                                    <div className="rounded-xl overflow-hidden shadow-xl mb-10 border border-slate-200 dark:border-slate-800">
                                        <img
                                            src={
                                                page.featured_image.startsWith('http')
                                                    ? page.featured_image
                                                    : `/storage/${page.featured_image}`
                                            }
                                            alt={page.title}
                                            className="w-full h-auto object-cover max-h-[450px]"
                                        />
                                    </div>
                                )}

                                <div className="page-content-wrapper">
                                    {page.content && page.content.trim() !== '' ? (
                                        <div
                                            className="jodit-content text-slate-800 dark:text-slate-200 leading-relaxed font-normal"
                                            dangerouslySetInnerHTML={{ __html: page.content }}
                                        />
                                    ) : (
                                        <div className="text-center py-16 text-slate-400 bg-white/60 dark:bg-slate-900/60 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                                            <svg className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                            <p className="font-medium text-sm">Konten masih kosong.</p>
                                            <p className="text-xs text-slate-400 mt-1">
                                                Isi konten pada editor atau pilih blok siap pakai untuk melihat hasilnya di sini.
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-8 text-center text-xs text-slate-400 font-bold uppercase tracking-widest">
                                    Status:{' '}
                                    <span className={page.status === 'published' ? 'text-emerald-500' : 'text-amber-500'}>
                                        {page.status === 'published' ? 'Tayang (Published)' : 'Konsep (Draft)'}
                                    </span>
                                </div>
                            </div>
                        </section>
                    </div>
                ) : (
                    <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 my-auto">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold text-lg">
                                G
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-slate-800 dark:text-white">
                                    Simulasi Hasil Pencarian Google
                                </h4>
                                <p className="text-xs text-slate-400">
                                    Begini tampilan halaman ini ketika muncul di hasil pencarian Google.
                                </p>
                            </div>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-800">
                            <div className="text-[12px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5 mb-1 truncate font-sans">
                                <span className="font-semibold text-slate-800 dark:text-slate-200">polka.ac.id</span>
                                <span>›</span>
                                <span>{page.slug || 'url-halaman'}</span>
                            </div>
                            <h3 className="text-lg md:text-xl font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer leading-snug line-clamp-1">
                                {page.meta_title || page.title || 'Judul Halaman - Politeknik Krakatau'}
                            </h3>
                            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                                {page.meta_description ||
                                    page.excerpt ||
                                    page.content?.replace(/<[^>]*>?/gm, '').substring(0, 160) ||
                                    'Belum ada deskripsi meta yang ditambahkan untuk halaman ini.'}
                            </p>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
                            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                                <span className="text-slate-400 block mb-1">Panjang Judul Meta:</span>
                                <span
                                    className={`font-bold ${
                                        (page.meta_title || page.title || '').length > 60
                                            ? 'text-amber-500'
                                            : 'text-emerald-500'
                                    }`}
                                >
                                    {(page.meta_title || page.title || '').length} / 60 karakter
                                </span>
                            </div>
                            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                                <span className="text-slate-400 block mb-1">Panjang Deskripsi Meta:</span>
                                <span
                                    className={`font-bold ${
                                        (page.meta_description || page.excerpt || '').length > 160
                                            ? 'text-amber-500'
                                            : 'text-emerald-500'
                                    }`}
                                >
                                    {(page.meta_description || page.excerpt || '').length} / 160 karakter
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>,
        document.body
    );
}
