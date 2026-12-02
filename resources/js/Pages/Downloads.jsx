import { useState, useMemo } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';
import ScrollReveal from '@/Components/ScrollReveal';

const getFileBadge = (download) => {
    const raw = (download.file_type || download.file_path || '').toLowerCase();
    if (raw.includes('pdf')) {
        return {
            ext: 'PDF',
            badgeClass: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60',
            iconWrap: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 group-hover:bg-rose-600 group-hover:text-white',
        };
    }
    if (raw.includes('doc')) {
        return {
            ext: 'DOC',
            badgeClass: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/60',
            iconWrap: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white',
        };
    }
    if (raw.includes('xls') || raw.includes('csv')) {
        return {
            ext: 'XLS',
            badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
            iconWrap: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white',
        };
    }
    if (raw.includes('zip') || raw.includes('rar')) {
        return {
            ext: 'ZIP',
            badgeClass: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
            iconWrap: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950',
        };
    }
    return {
        ext: 'FILE',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
        iconWrap: 'bg-[#061844]/5 text-[#061844] dark:bg-blue-950/50 dark:text-blue-400 group-hover:bg-[#061844] group-hover:text-amber-400',
    };
};

const resolveFileUrl = (path) => {
    if (!path) return '#';
    return path.startsWith('http') || path.startsWith('/') ? path : `/storage/${path}`;
};

export default function Downloads({ downloads = {} }) {
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = useMemo(() => Object.keys(downloads || {}), [downloads]);

    const totalAllFiles = useMemo(
        () => Object.values(downloads || {}).reduce((acc, items) => acc + (Array.isArray(items) ? items.length : 0), 0),
        [downloads]
    );

    const filteredDownloadsGrouped = useMemo(() => {
        const result = {};
        const query = search.trim().toLowerCase();

        for (const [cat, items] of Object.entries(downloads || {})) {
            if (activeCategory !== 'all' && activeCategory !== cat) {
                continue;
            }

            const filteredItems = (items || []).filter((item) => {
                if (!query) return true;
                return (
                    (item.title && item.title.toLowerCase().includes(query)) ||
                    (item.description && item.description.toLowerCase().includes(query)) ||
                    cat.toLowerCase().includes(query)
                );
            });

            if (filteredItems.length > 0) {
                result[cat] = filteredItems;
            }
        }
        return result;
    }, [downloads, search, activeCategory]);

    const totalFilesCount = useMemo(
        () => Object.values(filteredDownloadsGrouped).reduce((acc, items) => acc + items.length, 0),
        [filteredDownloadsGrouped]
    );

    const resetFilters = () => {
        setSearch('');
        setActiveCategory('all');
    };

    return (
        <AppLayout title="Pusat Unduhan - Politeknik Krakatau">
            <PublicPageHeader
                breadcrumbs={[{ label: 'Pusat Unduhan' }]}
                badge="Repositori Dokumen Resmi"
                title="Pusat Unduhan"
                subtitle="Akses cepat dokumen resmi, panduan akademik, formulir pendaftaran, dan berkas administrasi kampus dalam satu pintu."
            />

            {/* Content Section */}
            <section className="py-14 md:py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
                <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">
                    {/* Quick Summary Strip */}
                    <ScrollReveal direction="blur-up">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{totalAllFiles}</div>
                                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Dokumen Tersedia</div>
                                </div>
                            </div>

                            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{categories.length}</div>
                                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Kategori Arsip</div>
                                </div>
                            </div>

                            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">{totalFilesCount}</div>
                                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Dokumen Ditampilkan</div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Search & Category Filter Bar */}
                    <ScrollReveal delay={60}>
                        <div className="mb-12 p-5 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row gap-5 lg:items-center justify-between">
                            <div className="relative flex-grow max-w-xl">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    type="text"
                                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-11 pr-10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none transition-all"
                                    placeholder="Cari panduan akademik, formulir, SK, atau dokumen..."
                                />
                                {search && (
                                    <button
                                        type="button"
                                        onClick={() => setSearch('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center text-xs font-bold cursor-pointer"
                                        aria-label="Hapus pencarian"
                                    >
                                        ×
                                    </button>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    onClick={() => setActiveCategory('all')}
                                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                                        activeCategory === 'all'
                                            ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-sm'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                                    }`}
                                    type="button"
                                >
                                    <span>Semua</span>
                                    <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${activeCategory === 'all' ? 'bg-white/20 text-white' : 'bg-white dark:bg-slate-900 text-slate-500'}`}>
                                        {totalAllFiles}
                                    </span>
                                </button>
                                {categories.map((cat) => {
                                    const isActive = activeCategory === cat;
                                    const count = (downloads[cat] || []).length;
                                    return (
                                        <button
                                            key={cat}
                                            onClick={() => setActiveCategory(cat)}
                                            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                                                isActive
                                                    ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-sm'
                                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                                            }`}
                                            type="button"
                                        >
                                            <span>{cat}</span>
                                            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${isActive ? 'bg-white/20 text-white' : 'bg-white dark:bg-slate-900 text-slate-500'}`}>
                                                {count}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Grouped Document Cards */}
                    {totalFilesCount > 0 ? (
                        <div className="space-y-14">
                            {Object.entries(filteredDownloadsGrouped).map(([category, items]) => (
                                <div key={category} className="scroll-mt-32">
                                    <ScrollReveal>
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="inline-flex items-center gap-2.5">
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                                                <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                                                    {category}
                                                </h2>
                                            </div>
                                            <span className="h-px flex-grow bg-slate-200 dark:bg-slate-800" />
                                            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-full">
                                                {items.length} Dokumen
                                            </span>
                                        </div>
                                    </ScrollReveal>

                                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                        {items.map((download, idx) => {
                                            const badge = getFileBadge(download);
                                            const fileUrl = resolveFileUrl(download.file_path);

                                            return (
                                                <ScrollReveal key={download.id} delay={(idx % 3) * 80} className="h-full">
                                                    <div className="group h-full bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 flex flex-col relative overflow-hidden">
                                                        <div className="flex items-start justify-between gap-4 mb-4">
                                                            <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 ${badge.iconWrap}`}>
                                                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                                                </svg>
                                                            </div>
                                                            <span className={`px-2.5 py-1 rounded-xl border text-[10px] font-black uppercase tracking-wider ${badge.badgeClass}`}>
                                                                {badge.ext}
                                                            </span>
                                                        </div>

                                                        <div className="flex-grow mb-5">
                                                            <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors leading-snug mb-2">
                                                                {download.title}
                                                            </h3>
                                                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                                                                {download.description || 'Dokumen resmi yang dapat diunduh untuk keperluan akademik dan administrasi.'}
                                                            </p>
                                                        </div>

                                                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                                                            <div className="flex flex-col">
                                                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                                                    Ukuran Berkas
                                                                </span>
                                                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                                                    {download.file_size || 'Dokumen Resmi'}
                                                                </span>
                                                            </div>

                                                            <a
                                                                href={fileUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="portal-btn-sheen px-4 py-2.5 bg-blue-600 hover:bg-[#061844] text-white rounded-xl text-xs font-bold transition-all duration-300 inline-flex items-center gap-2 shadow-sm shadow-blue-600/20"
                                                                download
                                                            >
                                                                <span>Unduh</span>
                                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                                                </svg>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </ScrollReveal>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <ScrollReveal>
                            <div className="text-center py-20 px-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1.5">
                                    Dokumen Tidak Ditemukan
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-6">
                                    Tidak ada berkas yang cocok dengan kata kunci atau kategori yang Anda pilih.
                                </p>
                                {(search || activeCategory !== 'all') && (
                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="px-5 py-2.5 rounded-xl bg-[#061844] hover:bg-blue-600 text-white text-xs font-bold transition-colors cursor-pointer"
                                    >
                                        Reset Pencarian &amp; Filter
                                    </button>
                                )}
                            </div>
                        </ScrollReveal>
                    )}
                </div>
            </section>
        </AppLayout>
    );
}
