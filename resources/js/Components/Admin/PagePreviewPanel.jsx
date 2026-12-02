import { useState } from 'react';

export default function PagePreviewPanel({
    page = {},
    showExpandButton = true,
    maxHeightClass = 'max-h-[calc(100vh-150px)]',
    onExpand,
}) {
    const [deviceMode, setDeviceMode] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
    const [activeTab, setActiveTab] = useState('page'); // 'page' | 'seo'

    const containerWidthClass =
        deviceMode === 'mobile'
            ? 'max-w-[390px] mx-auto border-x-4 border-slate-700/60 rounded-xl shadow-2xl'
            : deviceMode === 'tablet'
            ? 'max-w-[768px] mx-auto border-x-4 border-slate-700/60 rounded-xl shadow-2xl'
            : 'w-full';

    return (
        <div className="flex flex-col bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all">
            {page.custom_css && <style>{page.custom_css}</style>}

            {/* Top Control Bar */}
            <div className="px-4 py-3 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 select-none">
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>LIVE</span>
                    </div>

                    <div className="flex items-center bg-slate-800/90 p-0.5 rounded-xl text-xs font-semibold">
                        <button
                            type="button"
                            onClick={() => setActiveTab('page')}
                            className={`px-3 py-1 rounded-xl transition-all ${
                                activeTab === 'page' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            Tampilan Web
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('seo')}
                            className={`px-3 py-1 rounded-xl transition-all flex items-center gap-1 ${
                                activeTab === 'seo' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            <span>SEO Google</span>
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {activeTab === 'page' && (
                        <div className="flex items-center bg-slate-800 p-0.5 rounded-xl">
                            <button
                                onClick={() => setDeviceMode('desktop')}
                                className={`p-1.5 rounded-xl transition-all ${
                                    deviceMode === 'desktop' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'
                                }`}
                                title="Layar Penuh (Desktop)"
                                type="button"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                            </button>
                        </div>
                    )}

                    {showExpandButton && (
                        <button
                            onClick={onExpand}
                            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all text-xs font-semibold flex items-center gap-1 border border-slate-700"
                            title="Buka Pratinjau Layar Penuh (Modal)"
                            type="button"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                            </svg>
                            <span className="hidden sm:inline text-[11px]">Layar Penuh</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Scrollable Preview Body */}
            <div className={`${maxHeightClass} overflow-y-auto bg-slate-100 dark:bg-slate-950/80 p-3 sm:p-4`}>
                {activeTab === 'page' ? (
                    <div
                        className={`${containerWidthClass} transition-all duration-300 bg-white dark:bg-black rounded-xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-800`}
                    >
                        {/* Simulated Website Navbar */}
                        <div className="w-full bg-[#060d1f] px-5 py-3 flex items-center justify-between border-b border-white/10 select-none">
                            <div className="flex items-center gap-2.5">
                                <div className="w-7 h-7 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-[11px]">
                                    PK
                                </div>
                                <span className="text-white font-black text-xs tracking-tight uppercase">
                                    Politeknik Krakatau
                                </span>
                            </div>
                            <div className="hidden sm:flex items-center gap-3 text-[11px] font-semibold text-slate-300">
                                <span>Beranda</span>
                                <span className="text-blue-400 border-b border-blue-400 pb-0.5 font-bold">
                                    {page.title || 'Halaman'}
                                </span>
                                <span>Kontak</span>
                            </div>
                        </div>

                        {/* Page Header Banner */}
                        <section className="relative pt-8 pb-10 sm:pt-12 sm:pb-16 bg-gradient-hero overflow-hidden text-center px-4">
                            <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
                            <div className="absolute -top-24 -left-20 w-60 h-60 bg-blue-600/20 rounded-full blur-[80px]" />
                            <div className="absolute top-1/2 -right-20 w-60 h-60 bg-blue-600/20 rounded-full blur-[80px]" />

                            <div className="relative z-10 max-w-3xl mx-auto">
                                <div className="flex items-center justify-center text-[11px] text-blue-200/80 mb-3 font-medium">
                                    <span>Beranda</span>
                                    <svg className="w-3 h-3 mx-1.5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                    <span className="text-white font-bold truncate max-w-[200px]">
                                        {page.title || 'Judul Halaman'}
                                    </span>
                                </div>

                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-blue-500/30 mb-4 shadow-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                    <span className="text-[9px] font-black text-blue-200 uppercase tracking-wider">
                                        Halaman Informasi
                                    </span>
                                </div>

                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 tracking-tight leading-tight">
                                    {page.title || 'Judul Halaman Anda'}
                                </h1>

                                {page.excerpt && (
                                    <p className="text-blue-100/90 text-xs sm:text-sm max-w-xl mx-auto font-medium leading-relaxed">
                                        {page.excerpt}
                                    </p>
                                )}
                            </div>
                        </section>

                        {/* Main Content Body */}
                        <section className="py-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-black px-4 sm:px-6">
                            <div className="max-w-4xl mx-auto">
                                {page.featured_image && (
                                    <div className="rounded-xl overflow-hidden shadow-lg mb-6 border border-slate-200/80 dark:border-slate-800">
                                        <img
                                            src={
                                                page.featured_image.startsWith('http')
                                                    ? page.featured_image
                                                    : `/storage/${page.featured_image}`
                                            }
                                            alt={page.title}
                                            className="w-full h-auto object-cover max-h-[350px]"
                                        />
                                    </div>
                                )}

                                <div className="page-content-wrapper">
                                    {page.content && page.content.trim() !== '' ? (
                                        <div
                                            className="jodit-content text-slate-800 dark:text-slate-200 text-sm leading-relaxed"
                                            dangerouslySetInnerHTML={{ __html: page.content }}
                                        />
                                    ) : (
                                        <div className="text-center py-12 text-slate-400 bg-white/60 dark:bg-slate-900/60 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                                            <svg className="w-10 h-10 mx-auto mb-2 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                            <p className="font-bold text-xs text-slate-500 dark:text-slate-400">Konten Masih Kosong</p>
                                            <p className="text-[11px] text-slate-400 mt-1">
                                                Ketik konten atau pilih blok siap pakai di sebelah kiri untuk melihat tampilan langsung.
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-8 pt-4 border-t border-slate-200/60 dark:border-slate-800/80 text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                    Status:{' '}
                                    <span className={page.status === 'published' ? 'text-emerald-500' : 'text-amber-500'}>
                                        {page.status === 'published' ? 'Tayang (Published)' : 'Konsep (Draft)'}
                                    </span>
                                </div>
                            </div>
                        </section>
                    </div>
                ) : (
                    <div className="w-full max-w-xl mx-auto bg-white dark:bg-slate-900 rounded-xl shadow-lg p-5 border border-slate-200 dark:border-slate-800 my-4">
                        <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold text-sm">
                                G
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-800 dark:text-white">
                                    Simulasi Hasil Pencarian Google
                                </h4>
                                <p className="text-[10px] text-slate-400">Hasil pratinjau cuplikan SEO halaman ini.</p>
                            </div>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 font-sans">
                            <div className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1 mb-1 truncate">
                                <span className="font-semibold text-slate-800 dark:text-slate-200">poltekkrakatau.ac.id</span>
                                <span>›</span>
                                <span>{page.slug || 'url-halaman'}</span>
                            </div>
                            <h3 className="text-base font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer leading-snug line-clamp-1">
                                {page.meta_title || page.title || 'Judul Halaman - Politeknik Krakatau'}
                            </h3>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed line-clamp-2">
                                {page.meta_description ||
                                    page.excerpt ||
                                    page.content?.replace(/<[^>]*>?/gm, '').substring(0, 160) ||
                                    'Belum ada deskripsi meta yang ditambahkan.'}
                            </p>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
                            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                                <span className="text-slate-400 block mb-0.5">Judul Meta:</span>
                                <span
                                    className={`font-bold ${
                                        (page.meta_title || page.title || '').length > 60
                                            ? 'text-amber-500'
                                            : 'text-emerald-500'
                                    }`}
                                >
                                    {(page.meta_title || page.title || '').length} / 60 char
                                </span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                                <span className="text-slate-400 block mb-0.5">Deskripsi Meta:</span>
                                <span
                                    className={`font-bold ${
                                        (page.meta_description || page.excerpt || '').length > 160
                                            ? 'text-amber-500'
                                            : 'text-emerald-500'
                                    }`}
                                >
                                    {(page.meta_description || page.excerpt || '').length} / 160 char
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
