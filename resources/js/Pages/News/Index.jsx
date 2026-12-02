import { useState, useEffect, useRef } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import Pagination from '@/Components/Pagination';
import PublicPageHeader from '@/Components/PublicPageHeader';
import ScrollReveal from '@/Components/ScrollReveal';

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

const stripHtml = (html) => {
    if (!html) return '';
    return html.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
};

const getReadingTime = (item) => {
    const text = stripHtml(item?.content || item?.excerpt || '');
    const words = text ? text.split(/\s+/).length : 0;
    return Math.max(1, Math.ceil(words / 180));
};

export default function NewsIndex({ news = { data: [], links: [] }, filters = { search: '' } }) {
    const [search, setSearch] = useState(filters.search || '');
    const [loading, setLoading] = useState(false);
    const isFirstRender = useRef(true);
    const searchTimeoutRef = useRef(null);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
        setLoading(true);
        searchTimeoutRef.current = setTimeout(() => {
            router.get(
                '/news',
                { search },
                {
                    preserveState: true,
                    replace: true,
                    preserveScroll: true,
                    onFinish: () => setLoading(false),
                }
            );
        }, 300);

        return () => {
            if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
        };
    }, [search]);

    return (
        <AppLayout title="Berita & Pengumuman - Politeknik Krakatau">
            <Head>
                <meta
                    name="description"
                    content="Kumpulan berita terkini, artikel akademik, kegiatan mahasiswa, pengumuman resmi, dan informasi seputar Politeknik Krakatau."
                />
                <meta property="og:title" content="Berita & Pengumuman - Politeknik Krakatau" />
                <meta property="og:description" content="Informasi terbaru dan agenda penting kampus Politeknik Krakatau." />
                <meta property="og:type" content="website" />
            </Head>

            <PublicPageHeader
                breadcrumbs={[{ label: 'Berita Kampus' }]}
                badge="Warta & Publikasi"
                title="Berita & Pengumuman"
                subtitle="Informasi terbaru seputar kegiatan akademik, kemahasiswaan, prestasi, dan pengumuman resmi kampus."
            />

            {/* News Grid */}
            <section className="py-14 md:py-20 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-[1400px] mx-auto px-6">
                    {/* Search Bar */}
                    <ScrollReveal direction="blur-up">
                        <div className="mb-12 max-w-2xl mx-auto">
                            <div className="relative bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    type="text"
                                    className="block w-full pl-11 pr-12 py-3.5 bg-transparent rounded-xl focus:ring-2 focus:ring-blue-500/30 outline-none text-slate-900 dark:text-white placeholder-slate-400 text-sm font-medium transition-all"
                                    placeholder="Cari berita kampus, kegiatan mahasiswa, atau pengumuman..."
                                />
                                {loading ? (
                                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                        <svg className="animate-spin h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                    </div>
                                ) : (
                                    search && (
                                        <button
                                            type="button"
                                            onClick={() => setSearch('')}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold flex items-center justify-center cursor-pointer"
                                        >
                                            ×
                                        </button>
                                    )
                                )}
                            </div>
                        </div>
                    </ScrollReveal>

                    {news.data && news.data.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {news.data.map((newsItem, idx) => (
                                <ScrollReveal key={newsItem.id} delay={(idx % 3) * 80} className="h-full">
                                    <article className="group h-full bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 overflow-hidden flex flex-col">
                                        <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
                                            {newsItem.image ? (
                                                <img
                                                    src={
                                                        newsItem.image.startsWith('http')
                                                            ? newsItem.image
                                                            : `/storage/${newsItem.image}`
                                                    }
                                                    alt={newsItem.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#061844] via-[#0a2563] to-[#051336] flex items-center justify-center">
                                                    <span className="text-5xl">📰</span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#061844]/85 via-[#061844]/20 to-transparent pointer-events-none" />

                                            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                                                <span className="px-3 py-1 bg-amber-400 text-slate-950 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">
                                                    {newsItem.category || 'Berita'}
                                                </span>
                                                <span className="px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 text-white text-[10px] font-semibold">
                                                    ⏱ {getReadingTime(newsItem)} mnt
                                                </span>
                                            </div>

                                            <div className="absolute bottom-3 left-4 text-[11px] font-semibold text-blue-100/90">
                                                {formatDate(newsItem.published_at)}
                                            </div>
                                        </div>

                                        <div className="p-6 flex flex-col flex-grow">
                                            <h2 className="font-black text-lg text-slate-900 dark:text-white mb-2.5 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors leading-snug">
                                                <Link href={`/news/${newsItem.slug}`}>{newsItem.title}</Link>
                                            </h2>
                                            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-5 line-clamp-3 leading-relaxed flex-grow">
                                                {newsItem.excerpt || stripHtml(newsItem.content)}
                                            </p>
                                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                                <Link
                                                    href={`/news/${newsItem.slug}`}
                                                    className="inline-flex items-center justify-between w-full text-xs font-bold text-[#061844] dark:text-blue-400 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors"
                                                >
                                                    <span>Baca Selengkapnya</span>
                                                    <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all">
                                                        →
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                </ScrollReveal>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 px-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                            <div className="text-5xl mb-3">🔍</div>
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1.5">
                                Tidak ditemukan hasil untuk &quot;{search}&quot;
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-5">
                                Coba gunakan kata kunci lain atau periksa ejaan Anda.
                            </p>
                            {search && (
                                <button
                                    onClick={() => setSearch('')}
                                    className="px-5 py-2.5 rounded-xl bg-[#061844] text-white text-xs font-bold cursor-pointer"
                                    type="button"
                                >
                                    Reset Pencarian
                                </button>
                            )}
                        </div>
                    )}

                    {/* Pagination */}
                    <div className="mt-12">
                        <Pagination links={news.links} />
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
