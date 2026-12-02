import { useState, useEffect, useMemo, useRef } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import CardCarousel from '@/Components/CardCarousel';
import { LecturerCard, LecturerQuickModal } from '@/Components/LecturerCard';

const formatDate = (dateStr) => {
    if (!dateStr) return { day: '-', month: '-', full: '-' };
    const d = new Date(dateStr);
    return {
        day: d.toLocaleDateString('id-ID', { day: '2-digit' }),
        month: d.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase(),
        full: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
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

const isExternalUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url);

const resolveStorageUrl = (path, fallback = '') => {
    if (!path) return fallback;
    return path.startsWith('http') || path.startsWith('/') ? path : `/storage/${path}`;
};

export default function Home({
    programs = [],
    announcements = [],
    news = [],
    partners = [],
    services = [],
    lecturers = [],
    statistics = {},
    settings = {},
    homeContent = {},
    testimonials = [],
    academicCalendars = [],
}) {
    const siteName = settings?.site_name || settings?.app_name || 'Politeknik Krakatau';
    const pmbUrl = settings?.pmb_url || 'https://pmb.polka.ac.id';
    const [lecturerProdiFilter, setLecturerProdiFilter] = useState('ALL');
    const [previewLecturer, setPreviewLecturer] = useState(null);

    const homeLecturerProdis = useMemo(() => {
        const set = new Set((lecturers || []).map((l) => l.program?.name).filter(Boolean));
        return ['ALL', ...Array.from(set)];
    }, [lecturers]);

    const filteredHomeLecturers = useMemo(() => {
        if (lecturerProdiFilter === 'ALL') return lecturers || [];
        return (lecturers || []).filter((l) => l.program?.name === lecturerProdiFilter);
    }, [lecturers, lecturerProdiFilter]);

    const jsonLd = useMemo(
        () =>
            JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: siteName,
                url: '/',
                potentialAction: {
                    '@type': 'SearchAction',
                    target: '/news?search={search_term_string}',
                    'query-input': 'required name=search_term_string',
                },
            }),
        [siteName]
    );

    const [counts, setCounts] = useState({
        mahasiswa: 0,
        dosen: 0,
        kepuasan: 0,
        mitra: 0,
    });
    const rafIdsRef = useRef([]);
    const heroRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let ticking = false;
        const updateParallax = () => {
            if (heroRef.current) {
                const clampedY = Math.min(window.scrollY, 700);
                heroRef.current.style.setProperty('--hero-scroll', `${clampedY}px`);
            }
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        Object.keys(statistics || {}).forEach((key) => {
            const target = parseInt(statistics[key]?.value || 0, 10);
            let startTime = null;
            const duration = 1400;
            const step = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                setCounts((prev) => ({ ...prev, [key]: Math.floor(progress * target) }));
                if (progress < 1) {
                    const id = window.requestAnimationFrame(step);
                    rafIdsRef.current.push(id);
                }
            };
            const id = window.requestAnimationFrame(step);
            rafIdsRef.current.push(id);
        });

        return () => {
            rafIdsRef.current.forEach((id) => window.cancelAnimationFrame(id));
        };
    }, [statistics]);

    const [activeNewsCategory, setActiveNewsCategory] = useState('Semua');

    const newsCategories = useMemo(() => {
        const cats = Array.from(
            new Set((news || []).map((item) => item.category || 'Berita Kampus').filter(Boolean))
        );
        return ['Semua', ...cats.slice(0, 4)];
    }, [news]);

    const filteredNews = useMemo(() => {
        if (!news || news.length === 0) return [];
        if (activeNewsCategory === 'Semua') return news;
        return news.filter((item) => (item.category || 'Berita Kampus') === activeNewsCategory);
    }, [news, activeNewsCategory]);

    const featuredNews = filteredNews.length > 0 ? filteredNews[0] : null;
    const sideNews = filteredNews.length > 1 ? filteredNews.slice(1, 4) : [];
    const urgentAnnouncement = announcements && announcements.length > 0 ? announcements[0] : null;
    const featuredTestimonial = testimonials && testimonials.length > 0 ? testimonials[0] : null;

    const [activeDegree, setActiveDegree] = useState('Semua');
    const programDegrees = useMemo(() => {
        const degrees = Array.from(
            new Set((programs || []).map((p) => p.degree).filter(Boolean))
        );
        return ['Semua', ...degrees];
    }, [programs]);

    const filteredPrograms = useMemo(() => {
        if (!programs || programs.length === 0) return [];
        if (activeDegree === 'Semua') return programs;
        return programs.filter((p) => p.degree === activeDegree);
    }, [programs, activeDegree]);

    return (
        <AppLayout title={`${siteName} - Kampus Vokasi Teknologi Terdepan`}>
            <Head>
                <meta
                    name="description"
                    content={`Portal resmi ${siteName}. Kampus vokasi modern berbasis industri di Cilegon, Banten. Info PMB, beasiswa, program studi, riset industri, dan fasilitas kampus terdepan.`}
                />
                <meta
                    name="keywords"
                    content={`${siteName}, politeknik krakatau, pmb politeknik krakatau, vokasi banten, kuliah teknik cilegon, beasiswa krakatau, kampus industri`}
                />
                <meta property="og:title" content={`${siteName} - Kampus Vokasi Teknologi Terdepan`} />
                <meta
                    property="og:description"
                    content={`Pendidikan vokasi terdepan dengan kurikulum berbasis industri dan kemitraan strategis nasional di ${siteName}.`}
                />
                <meta property="og:type" content="website" />
                <meta property="og:image" content="/images/krakatau_mascot.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <script type="application/ld+json">{jsonLd}</script>
            </Head>

            {/* Spacer for fixed single-row Navbar */}
            <div className="pt-[64px] lg:pt-[68px] bg-[#061844]" />

            {/* Urgent Announcement Ticker Strip */}
            {urgentAnnouncement && (
                <div className="bg-amber-50 dark:bg-amber-950/50 border-b border-amber-200/80 dark:border-amber-800/40">
                    <div className="w-full max-w-[1400px] mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span className="shrink-0 px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider">
                                {urgentAnnouncement.priority === 'urgent' || urgentAnnouncement.priority === 'high'
                                    ? 'Penting'
                                    : 'Pengumuman'}
                            </span>
                            <p className="font-semibold text-slate-800 dark:text-amber-100 truncate">
                                {urgentAnnouncement.title}
                            </p>
                        </div>
                        <Link
                            href="/akademik"
                            className="shrink-0 font-bold text-amber-700 dark:text-amber-300 hover:underline inline-flex items-center gap-1"
                        >
                            <span>Baca Selengkapnya</span>
                            <span>→</span>
                        </Link>
                    </div>
                </div>
            )}

            {/* 1. Deep Royal Navy Institutional Hero Section */}
            <section
                ref={heroRef}
                style={{ '--hero-scroll': '0px' }}
                className="relative bg-gradient-to-br from-[#061844] via-[#0a2563] to-[#051336] text-white overflow-hidden"
            >
                {/* Subtle Architectural Grid Pattern (Parallax Layer 1) */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-80 will-change-transform"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
                        backgroundSize: '44px 44px',
                        transform: 'translate3d(0, calc(var(--hero-scroll, 0px) * 0.2), 0)',
                    }}
                />
                {/* Soft Ambient Glows (Parallax Layer 2) */}
                <div
                    className="absolute inset-0 pointer-events-none will-change-transform"
                    style={{ transform: 'translate3d(0, calc(var(--hero-scroll, 0px) * -0.14), 0)' }}
                >
                    <div className="absolute -top-32 right-0 w-[520px] h-[520px] bg-blue-500/20 rounded-full blur-[140px] portal-ambient-float" />
                    <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-indigo-500/15 rounded-full blur-[120px] portal-ambient-float-slow" />
                </div>

                <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pt-12 pb-24 md:pt-16 md:pb-28">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        {/* Left Column: Typography & Actions (Subtle Parallax) */}
                        <div
                            className="lg:col-span-7 will-change-transform"
                            style={{ transform: 'translate3d(0, calc(var(--hero-scroll, 0px) * 0.05), 0)' }}
                        >
                            {homeContent.hero_badge && (
                                <div className="portal-hero-enter inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-[10px] font-bold uppercase tracking-widest text-blue-100 mb-6">
                                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                                    <span>{homeContent.hero_badge}</span>
                                </div>
                            )}

                            <h1 className="portal-hero-enter portal-delay-100 text-3xl sm:text-5xl lg:text-[3.25rem] font-black leading-[1.12] tracking-tight text-white mb-5">
                                {homeContent.hero_title}{' '}
                                {homeContent.hero_title_highlight && (
                                    <span className="text-amber-400">{homeContent.hero_title_highlight}</span>
                                )}
                            </h1>

                            <p className="portal-hero-enter portal-delay-200 text-blue-100/80 text-sm sm:text-base leading-relaxed max-w-xl mb-8">
                                {homeContent.hero_subtitle}
                            </p>

                            <div className="portal-hero-enter portal-delay-300 flex flex-wrap items-center gap-3 mb-7">
                                <a
                                    href={pmbUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group portal-btn-sheen px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                    <span>{homeContent.hero_primary_btn_text || 'Pendaftaran PMB'}</span>
                                </a>
                                {homeContent.hero_secondary_btn_text && (
                                    <Link
                                        href={homeContent.hero_secondary_btn_url || '/program-studi'}
                                        className="px-5 py-3 rounded-xl bg-white/[0.08] hover:bg-white/15 border border-white/15 hover:border-white/30 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                                    >
                                        <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        <span>{homeContent.hero_secondary_btn_text}</span>
                                    </Link>
                                )}
                                {homeContent.hero_tertiary_btn_text && (
                                    <Link
                                        href={homeContent.hero_tertiary_btn_url || '/akademik'}
                                        className="px-5 py-3 rounded-xl bg-white/[0.08] hover:bg-white/15 border border-white/15 hover:border-white/30 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                                    >
                                        <svg className="w-4 h-4 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        <span>{homeContent.hero_tertiary_btn_text}</span>
                                    </Link>
                                )}
                            </div>

                            {/* Trust Indicators */}
                            {(homeContent.hero_trust_1 || homeContent.hero_trust_2) && (
                                <div className="portal-hero-enter portal-delay-400 flex flex-wrap items-center gap-5 text-xs text-blue-100/80 font-medium">
                                    {homeContent.hero_trust_1 && (
                                        <div className="inline-flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                            <span>{homeContent.hero_trust_1}</span>
                                        </div>
                                    )}
                                    {homeContent.hero_trust_2 && (
                                        <div className="inline-flex items-center gap-2">
                                            <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span>{homeContent.hero_trust_2}</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Right Column: Hero Visual (Foreground Parallax) */}
                        <div
                            className="lg:col-span-5 portal-hero-enter portal-delay-200 flex justify-center lg:justify-end will-change-transform"
                            style={{ transform: 'translate3d(0, calc(var(--hero-scroll, 0px) * 0.11), 0)' }}
                        >
                            <div className="group relative w-full max-w-[540px] xl:max-w-[600px]">
                                <img
                                    src={settings?.hero_image ? resolveStorageUrl(settings.hero_image) : '/images/hero/student.png'}
                                    alt={`Mahasiswa ${siteName}`}
                                    className="w-full h-[380px] sm:h-[450px] lg:h-[520px] xl:h-[560px] object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)] group-hover:scale-[1.03] transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Floating White Stats Bar Straddling Hero Edge */}
            <div className="relative z-20 -mt-14 md:-mt-16 px-6 mb-4">
                <ScrollReveal direction="blur-up" duration={700}>
                    <div className="max-w-5xl mx-auto rounded-xl bg-white dark:bg-slate-900 shadow-[0_20px_50px_rgba(6,24,68,0.12)] border border-slate-100 dark:border-slate-800 px-6 py-7 md:px-10 hover:shadow-[0_25px_60px_rgba(6,24,68,0.16)] transition-shadow duration-500">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800">
                            {Object.entries(statistics || {}).map(([key, stat], idx) => {
                                const accentColors = [
                                    'text-slate-900 dark:text-white',
                                    'text-amber-500',
                                    'text-blue-600 dark:text-blue-400',
                                    'text-emerald-600 dark:text-emerald-400',
                                ];
                                return (
                                    <div key={key} className="pt-3 md:pt-0 px-2">
                                        <div className={`text-2xl sm:text-3xl font-black tracking-tight tabular-nums ${accentColors[idx % accentColors.length]}`}>
                                            {counts[key] || stat.value}
                                            {stat.suffix}
                                        </div>
                                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
                                            {stat.label}
                                        </div>
                                        <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                                            {stat.sub || `Data terverifikasi ${siteName}`}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </ScrollReveal>
            </div>

            {/* 2. Quick Access / Layanan Digital (4 Cards) */}
            {services && services.length > 0 && (
                <section className="py-12 bg-slate-50 dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800/80">
                    <div className="w-full max-w-[1400px] mx-auto px-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {services.slice(0, 4).map((service, idx) => (
                                <ScrollReveal key={service.id} delay={idx * 90} className="h-full">
                                    <div className="group h-full p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 flex flex-col justify-between relative">
                                        <div>
                                            <div className="w-11 h-11 rounded-xl bg-[#0a192f]/5 dark:bg-blue-950/60 border border-slate-200/60 dark:border-blue-900 flex items-center justify-center mb-4 overflow-hidden p-2 group-hover:scale-110 group-hover:bg-[#0a192f] group-hover:text-amber-400 transition-all duration-300">
                                                {service.image ? (
                                                    <img
                                                        src={resolveStorageUrl(service.image)}
                                                        alt={service.title}
                                                        className="w-full h-full object-contain"
                                                        loading="lazy"
                                                    />
                                                ) : service.icon ? (
                                                    <div dangerouslySetInnerHTML={{ __html: service.icon }} className="text-xl" />
                                                ) : (
                                                    <svg className="w-5 h-5 text-[#0a192f] dark:text-blue-400 group-hover:text-amber-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                    </svg>
                                                )}
                                            </div>
                                            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-1.5 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                                {service.title}
                                            </h3>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 mb-4">
                                                {service.description}
                                            </p>
                                        </div>

                                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#0a192f] dark:text-blue-400">
                                            <span>Akses Layanan</span>
                                            <span className="group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                                        </div>

                                        {service.href && isExternalUrl(service.href) ? (
                                            <a
                                                href={service.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="absolute inset-0 z-10"
                                                aria-label={service.title}
                                            />
                                        ) : (
                                            service.href && (
                                                <Link
                                                    href={service.href}
                                                    className="absolute inset-0 z-10"
                                                    aria-label={service.title}
                                                />
                                            )
                                        )}
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 3. Warta & Kabar Terkini (Editorial Featured + Filterable Side Stack) */}
            {news && news.length > 0 && (
                <section className="py-16 bg-white dark:bg-slate-950 relative overflow-hidden">
                    <div className="w-full max-w-[1400px] mx-auto px-6">
                        <ScrollReveal>
                            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
                                <div>
                                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                                        <span className="w-6 h-0.5 bg-amber-500 rounded-full" />
                                        <span>Berita &amp; Publikasi</span>
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                        Warta &amp; Kabar Terkini {siteName}
                                    </h2>
                                </div>

                                {/* Interactive Category Filter Pills */}
                                <div className="flex flex-wrap items-center gap-2">
                                    {newsCategories.map((cat) => {
                                        const isActive = activeNewsCategory === cat;
                                        return (
                                            <button
                                                key={cat}
                                                type="button"
                                                onClick={() => setActiveNewsCategory(cat)}
                                                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                                                    isActive
                                                        ? 'bg-[#0a192f] text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-800'
                                                }`}
                                            >
                                                {cat}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </ScrollReveal>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                            {/* Featured News Card (Left 7 Cols) */}
                            {featuredNews && (
                                <ScrollReveal direction="left" className="lg:col-span-7 flex">
                                    <article className="w-full group rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs portal-card-interactive hover:border-amber-400/50 flex flex-col">
                                        <div className="relative h-64 sm:h-80 lg:h-[340px] overflow-hidden bg-slate-100 dark:bg-slate-800">
                                            {featuredNews.image ? (
                                                <img
                                                    src={resolveStorageUrl(featuredNews.image)}
                                                    alt={featuredNews.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#07142b] to-[#0f2954] flex items-center justify-center text-5xl">
                                                    📰
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#07142b]/85 via-[#07142b]/20 to-transparent pointer-events-none" />

                                            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                                                <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-md">
                                                    Berita Utama
                                                </span>
                                                <span className="px-3 py-1 rounded-full bg-[#07142b]/80 backdrop-blur-md border border-white/15 text-white text-[10px] font-bold">
                                                    ⏱ {getReadingTime(featuredNews)} mnt baca
                                                </span>
                                            </div>

                                            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center gap-2 text-xs text-slate-200">
                                                <span className="px-2.5 py-0.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/15 font-bold text-amber-300">
                                                    {featuredNews.category || 'Berita Kampus'}
                                                </span>
                                                <span className="text-white/60">•</span>
                                                <span className="font-medium">{formatDate(featuredNews.published_at).full}</span>
                                            </div>
                                        </div>

                                        <div className="p-6 sm:p-7 flex flex-col flex-grow">
                                            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-blue-700 dark:group-hover:text-amber-400 transition-colors leading-snug">
                                                <Link href={`/news/${featuredNews.slug}`}>{featuredNews.title}</Link>
                                            </h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 mb-6 flex-grow">
                                                {featuredNews.excerpt || stripHtml(featuredNews.content)}
                                            </p>
                                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                                <Link
                                                    href={`/news/${featuredNews.slug}`}
                                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0a192f] hover:bg-[#132b52] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold group-hover:gap-3 transition-all duration-300"
                                                >
                                                    <span>Baca Artikel Lengkap</span>
                                                    <span>→</span>
                                                </Link>
                                                <span className="text-[11px] font-semibold text-slate-400">
                                                    {featuredNews.author || `Humas ${siteName}`}
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                </ScrollReveal>
                            )}

                            {/* Side News Stack (Right 5 Cols) */}
                            <div className="lg:col-span-5 flex flex-col gap-4">
                                {sideNews.length > 0 ? (
                                    sideNews.map((item, idx) => (
                                        <ScrollReveal key={item.id} direction="right" delay={idx * 90} className="flex-1 flex">
                                            <article className="w-full group flex gap-4 p-4 rounded-xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900 hover:border-amber-400/50 portal-card-interactive relative">
                                                <div className="relative w-28 sm:w-32 h-24 sm:h-28 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                                                    {item.image ? (
                                                        <img
                                                            src={resolveStorageUrl(item.image)}
                                                            alt={item.title}
                                                            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-[#0a192f] flex items-center justify-center text-2xl">
                                                            📰
                                                        </div>
                                                    )}
                                                    <span className="absolute top-1.5 left-1.5 w-6 h-6 rounded-xl bg-[#07142b]/85 text-amber-400 text-[10px] font-black flex items-center justify-center backdrop-blur-xs">
                                                        0{idx + 1}
                                                    </span>
                                                </div>
                                                <div className="flex flex-col justify-between min-w-0 flex-1">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1.5">
                                                            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold">
                                                                {item.category || 'Warta'}
                                                            </span>
                                                            <span className="text-[11px] font-medium text-slate-400">
                                                                {formatDate(item.published_at).full}
                                                            </span>
                                                        </div>
                                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-blue-700 dark:group-hover:text-amber-400 transition-colors leading-snug">
                                                            <Link href={`/news/${item.slug}`}>{item.title}</Link>
                                                        </h4>
                                                    </div>
                                                    <div className="flex items-center justify-between mt-2">
                                                        <Link
                                                            href={`/news/${item.slug}`}
                                                            className="text-xs font-bold text-[#0a192f] dark:text-amber-400 inline-flex items-center gap-1 group-hover:gap-2 transition-all duration-300"
                                                        >
                                                            <span>Selengkapnya</span>
                                                            <span>→</span>
                                                        </Link>
                                                        <span className="text-[10px] text-slate-400 font-medium">
                                                            {getReadingTime(item)} mnt
                                                        </span>
                                                    </div>
                                                </div>
                                            </article>
                                        </ScrollReveal>
                                    ))
                                ) : (
                                    <div className="flex-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 p-8 flex flex-col items-center justify-center text-center">
                                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
                                            Menampilkan artikel utama untuk kategori <span className="text-slate-900 dark:text-white font-bold">{activeNewsCategory}</span>.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setActiveNewsCategory('Semua')}
                                            className="px-4 py-2 rounded-xl bg-[#0a192f] text-white text-xs font-bold hover:bg-[#132b52] transition-colors cursor-pointer"
                                        >
                                            Tampilkan Semua Berita
                                        </button>
                                    </div>
                                )}

                                <Link
                                    href="/news"
                                    className="group mt-auto px-5 py-3.5 rounded-xl bg-[#07142b] hover:bg-[#0d2247] text-white text-xs font-bold flex items-center justify-between border border-white/10 shadow-sm transition-all duration-300"
                                >
                                    <span>Jelajahi Seluruh Arsip Berita &amp; Warta Kampus</span>
                                    <span className="w-7 h-7 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black group-hover:translate-x-1 transition-transform duration-300">
                                        →
                                    </span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 4. Pengumuman Resmi & Agenda Mendatang (2 Columns) */}
            {(announcements.length > 0 || academicCalendars.length > 0) && (
                <section className="py-16 bg-slate-50 dark:bg-slate-950/60 border-y border-slate-200/70 dark:border-slate-800/80">
                    <div className="w-full max-w-[1400px] mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Left: Pengumuman Resmi */}
                            <div>
                                <ScrollReveal>
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                                            <span className="w-2.5 h-6 rounded-full bg-amber-500" />
                                            <span>Pengumuman Resmi</span>
                                        </h3>
                                        <Link href="/akademik" className="group inline-flex items-center gap-1 text-xs font-bold text-[#0a192f] dark:text-blue-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                                            <span>Arsip Semua</span>
                                            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                                        </Link>
                                    </div>
                                </ScrollReveal>

                                <div className="space-y-4">
                                    {announcements.slice(0, 3).map((item, idx) => (
                                        <ScrollReveal key={item.id} delay={idx * 90}>
                                            <div className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-amber-400/50">
                                                <div className="flex items-center justify-between gap-2 mb-2.5">
                                                    <span
                                                        className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                                            item.priority === 'urgent' || item.priority === 'high'
                                                                ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
                                                                : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400'
                                                        }`}
                                                    >
                                                        {item.priority === 'urgent' || item.priority === 'high' ? 'Penting' : 'Pengumuman'}
                                                    </span>
                                                    <span className="text-[11px] text-slate-400 font-medium">
                                                        {formatDate(item.published_at).full}
                                                    </span>
                                                </div>
                                                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1.5 leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                                    {item.title}
                                                </h4>
                                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                                                    {stripHtml(item.content)}
                                                </p>
                                            </div>
                                        </ScrollReveal>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Agenda & Kalender Akademik Mendatang */}
                            <div>
                                <ScrollReveal>
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                                            <span className="w-2.5 h-6 rounded-full bg-[#0a192f] dark:bg-blue-500" />
                                            <span>Agenda &amp; Kalender Akademik</span>
                                        </h3>
                                        <Link href="/akademik" className="group inline-flex items-center gap-1 text-xs font-bold text-[#0a192f] dark:text-blue-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                                            <span>Kalender Lengkap</span>
                                            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                                        </Link>
                                    </div>
                                </ScrollReveal>

                                {academicCalendars && academicCalendars.length > 0 ? (
                                    <div className="space-y-4">
                                        {academicCalendars.slice(0, 3).map((ev, idx) => {
                                            const d = formatDate(ev.start_date);
                                            return (
                                                <ScrollReveal key={ev.id} delay={idx * 90}>
                                                    <div className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 flex items-start gap-4">
                                                        <div className="w-14 h-16 rounded-xl bg-[#0a192f] text-white flex flex-col items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-blue-900 transition-all duration-300 shadow-sm">
                                                            <span className="text-[10px] font-bold text-amber-400 uppercase">{d.month}</span>
                                                            <span className="text-xl font-black leading-none mt-0.5">{d.day}</span>
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                                {ev.academic_year && (
                                                                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                                                                        {ev.academic_year}
                                                                    </span>
                                                                )}
                                                                {ev.semester && (
                                                                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">
                                                                        • Semester {ev.semester}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1 leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                                                                {ev.title}
                                                            </h4>
                                                            {ev.description && (
                                                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                                                                    {ev.description}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </ScrollReveal>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="p-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center text-xs text-slate-400">
                                        Jadwal agenda akademik belum tersedia.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 5. Program Studi Unggulan */}
            {programs && programs.length > 0 && (
                <section className="py-20 bg-gradient-to-b from-white via-slate-50/60 to-white dark:from-slate-950 dark:via-slate-900/40 dark:to-slate-950 relative overflow-hidden">
                    <div className="w-full max-w-[1400px] mx-auto px-6">
                        <ScrollReveal>
                            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                                <div>
                                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                                        <span className="w-6 h-0.5 bg-amber-500 rounded-full" />
                                        <span>{homeContent.programs_eyebrow || 'Program Pendidikan Vokasi'}</span>
                                    </div>
                                    <h2 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                                        {homeContent.programs_title || 'Program Studi Vokasi Unggulan'}
                                    </h2>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-xl">
                                        {homeContent.programs_subtitle}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    {programDegrees.length > 2 && (
                                        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-full border border-slate-200/80 dark:border-slate-800">
                                            {programDegrees.map((deg) => {
                                                const isActive = activeDegree === deg;
                                                return (
                                                    <button
                                                        key={deg}
                                                        type="button"
                                                        onClick={() => setActiveDegree(deg)}
                                                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                                                            isActive
                                                                ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-xs'
                                                                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                                                        }`}
                                                    >
                                                        {deg}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}
                                    <Link
                                        href="/program-studi"
                                        className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white dark:bg-blue-950/60 dark:hover:bg-blue-600 dark:text-blue-300 dark:hover:text-white text-xs font-bold transition-all duration-300 border border-blue-200/70 dark:border-blue-800/60"
                                    >
                                        <span>Lihat Semua Jurusan</span>
                                        <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredPrograms.slice(0, 6).map((program, idx) => (
                                <ScrollReveal key={program.id} delay={(idx % 3) * 90} className="h-full">
                                    <div className="group h-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-[0_20px_45px_rgba(6,24,68,0.1)] hover:-translate-y-1.5 hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 flex flex-col relative">
                                        {/* Image Header */}
                                        <div className="relative h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                            {program.image ? (
                                                <img
                                                    src={resolveStorageUrl(program.image)}
                                                    alt={program.name}
                                                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#061844] via-[#0a2563] to-[#051336] flex items-center justify-center text-5xl">
                                                    🎓
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#061844]/85 via-[#061844]/20 to-transparent pointer-events-none" />

                                            {/* Top Badges */}
                                            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                                                {program.degree ? (
                                                    <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-md">
                                                        {program.degree}
                                                    </span>
                                                ) : (
                                                    <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                                                        Vokasi
                                                    </span>
                                                )}
                                                <span className="px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 text-white text-[10px] font-semibold">
                                                    {program.duration_years ? `${program.duration_years} Tahun` : 'Terapan'}
                                                </span>
                                            </div>

                                            {/* Bottom Caption inside Image */}
                                            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-blue-100/90 font-medium">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                    <span>{homeContent.programs_badge_image || 'Kurikulum Industri'}</span>
                                                </span>
                                                <span className="text-amber-300 font-bold">
                                                    {String(idx + 1).padStart(2, '0')}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-6 flex flex-col flex-grow">
                                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors leading-snug">
                                                <Link href={`/program-studi/${program.slug}`} className="focus:outline-none">
                                                    {program.name}
                                                </Link>
                                            </h3>
                                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-5 flex-grow">
                                                {stripHtml(program.description) ||
                                                    'Kurikulum vokasi berbasis praktik industri untuk mencetak lulusan siap kerja dan berdaya saing global.'}
                                            </p>

                                            {/* Feature Chips */}
                                            <div className="flex flex-wrap items-center gap-2 mb-5">
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 text-[11px] font-semibold">
                                                    <svg className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                                    </svg>
                                                    <span>{homeContent.programs_chip_1 || '70% Praktik'}</span>
                                                </span>
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-[11px] font-semibold">
                                                    <svg className="w-3.5 h-3.5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    <span>{homeContent.programs_chip_2 || 'Sertifikasi Kompetensi'}</span>
                                                </span>
                                            </div>

                                            {/* Footer Action */}
                                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                                <Link
                                                    href={`/program-studi/${program.slug}`}
                                                    className="inline-flex items-center justify-between w-full text-xs font-bold text-[#061844] dark:text-blue-400 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors"
                                                >
                                                    <span>Pelajari Program Studi</span>
                                                    <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-amber-400 dark:group-hover:text-slate-950 flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5">
                                                        →
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 6. Mengapa Memilih Kami (Keunggulan Institusi Dinamis) */}
            {(homeContent.advantages || []).length > 0 && (
                <section className="py-16 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200/70 dark:border-slate-800/80">
                    <div className="w-full max-w-[1400px] mx-auto px-6">
                        <ScrollReveal>
                            <div className="text-center max-w-2xl mx-auto mb-10">
                                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                                    {homeContent.advantages_eyebrow || 'Keunggulan Institusi'}
                                </p>
                                <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
                                    {homeContent.advantages_title || `Mengapa Memilih ${siteName}?`}
                                </h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    {homeContent.advantages_subtitle}
                                </p>
                            </div>
                        </ScrollReveal>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {(homeContent.advantages || []).map((item, idx) => (
                                <ScrollReveal key={`${item.title}-${idx}`} delay={idx * 90} className="h-full">
                                    <div className="group h-full p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40">
                                        <div className="w-10 h-10 rounded-xl bg-[#0a192f]/5 dark:bg-blue-950/60 text-[#0a192f] dark:text-blue-400 flex items-center justify-center mb-4 group-hover:bg-[#0a192f] group-hover:text-amber-400 group-hover:scale-110 transition-all duration-300">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                                            </svg>
                                        </div>
                                        <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">{item.title}</h3>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 6B. Dosen & Praktisi Akademik */}
            {lecturers && lecturers.length > 0 && (
                <section className="py-16 bg-white dark:bg-slate-950 border-t border-slate-200/70 dark:border-slate-800/80">
                    <div className="w-full max-w-[1400px] mx-auto px-6">
                        <ScrollReveal>
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                                <div>
                                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                                        <span className="w-6 h-0.5 bg-amber-500 rounded-full" />
                                        <span>Tenaga Pendidik Profesional</span>
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                        Dosen &amp; Praktisi Akademik
                                    </h2>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-xl">
                                        Dibimbing langsung oleh akademisi berpengalaman dan praktisi industri manufaktur &amp; teknologi.
                                    </p>
                                </div>
                                <Link
                                    href="/profil/struktur-organisasi"
                                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white dark:bg-blue-950/60 dark:hover:bg-blue-600 dark:text-blue-300 dark:hover:text-white text-xs font-bold transition-all duration-300 border border-blue-200/70 dark:border-blue-800/60 shrink-0"
                                >
                                    <span>Lihat Semua Dosen</span>
                                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                                </Link>
                            </div>
                        </ScrollReveal>

                        {homeLecturerProdis.length > 1 && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {homeLecturerProdis.map((prodi) => (
                                    <button
                                        key={prodi}
                                        type="button"
                                        onClick={() => setLecturerProdiFilter(prodi)}
                                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                            lecturerProdiFilter === prodi
                                                ? 'bg-[#061844] text-amber-300 shadow-xs'
                                                : 'bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                                        }`}
                                    >
                                        {prodi === 'ALL' ? 'Semua Prodi' : prodi}
                                    </button>
                                ))}
                            </div>
                        )}

                        <CardCarousel
                            items={filteredHomeLecturers}
                            itemClassName="w-[82%] sm:w-[48%] lg:w-[calc(25%-15px)]"
                            autoPlayMs={4500}
                            renderItem={(lecturer) => (
                                <LecturerCard lecturer={lecturer} onQuickView={setPreviewLecturer} />
                            )}
                        />
                    </div>
                </section>
            )}

            <LecturerQuickModal lecturer={previewLecturer} onClose={() => setPreviewLecturer(null)} />

            {/* 7B. Testimoni & Jejak Alumni */}
            {testimonials && testimonials.length > 0 && (
                <section className="py-16 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200/70 dark:border-slate-800/80">
                    <div className="w-full max-w-[1400px] mx-auto px-6">
                        <ScrollReveal>
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                                <div>
                                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                                        <span className="w-6 h-0.5 bg-amber-500 rounded-full" />
                                        <span>Suara Lulusan</span>
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                        Jejak &amp; Testimoni Alumni
                                    </h2>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-xl">
                                        Kisah sukses alumni {siteName} yang telah berkarya di berbagai sektor industri nasional dan multinasional.
                                    </p>
                                </div>
                                <Link
                                    href="/testimoni-alumni"
                                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white dark:bg-blue-950/60 dark:hover:bg-blue-600 dark:text-blue-300 dark:hover:text-white text-xs font-bold transition-all duration-300 border border-blue-200/70 dark:border-blue-800/60 shrink-0"
                                >
                                    <span>Semua Testimoni Alumni</span>
                                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                                </Link>
                            </div>
                        </ScrollReveal>

                        <CardCarousel
                            items={testimonials}
                            itemClassName="w-[88%] md:w-[48%] lg:w-[calc(33.333%-14px)]"
                            autoPlayMs={5200}
                            renderItem={(item) => (
                                <div className="group h-full p-6 sm:p-7 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between gap-3 mb-4">
                                            <span className="text-3xl font-black text-amber-400 leading-none">“</span>
                                            {item.graduation_year && (
                                                <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider">
                                                    Angkatan {item.graduation_year}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 line-clamp-4">
                                            {item.message || item.content}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3.5">
                                        <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#061844] text-amber-400 flex items-center justify-center font-black text-sm shrink-0">
                                            {item.photo ? (
                                                <img
                                                    src={resolveStorageUrl(item.photo)}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                    loading="lazy"
                                                />
                                            ) : (
                                                (item.name || 'A').charAt(0).toUpperCase()
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-sm font-black text-slate-900 dark:text-white truncate">
                                                {item.name}
                                            </div>
                                            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                                                {item.program || `Alumni ${siteName}`}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        />
                    </div>
                </section>
            )}

            {/* 8. Partners & Help Strip */}
            <section className="py-10 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800">
                <div className="w-full max-w-[1400px] mx-auto px-6 space-y-8">
                    {partners && partners.length > 0 && (
                        <ScrollReveal>
                            <div className="space-y-4">
                                <div className="flex items-center justify-center gap-3">
                                    <span className="h-px w-10 bg-slate-300 dark:bg-slate-700" />
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                                        {homeContent.partners_title || 'Mitra Industri & Kerja Sama Strategis'}
                                    </p>
                                    <span className="h-px w-10 bg-slate-300 dark:bg-slate-700" />
                                </div>

                                <div className="partner-marquee-wrapper relative overflow-hidden py-2">
                                    <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-slate-50 dark:from-slate-900 to-transparent z-10" />
                                    <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-slate-50 dark:from-slate-900 to-transparent z-10" />

                                    <div className="partner-marquee-track items-center gap-5">
                                        {[...partners, ...partners].map((partner, index) => (
                                            <div
                                                key={`${partner.id}-${index}`}
                                                className="shrink-0 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-blue-500/40 hover:shadow-md transition-all duration-300 flex items-center justify-center min-w-[150px] h-[68px]"
                                                title={partner.name}
                                            >
                                                <img
                                                    src={resolveStorageUrl(partner.logo)}
                                                    alt={partner.name}
                                                    className="h-8 max-w-[120px] w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-300"
                                                    loading="lazy"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    )}

                    <ScrollReveal delay={100}>
                        <div className="p-6 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div>
                                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                                    {homeContent.help_title || 'Butuh Bantuan atau Informasi Lebih Lanjut?'}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    {homeContent.help_subtitle || 'Tim admisi dan layanan akademik kami siap membantu pertanyaan Anda.'}
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 shrink-0">
                                <Link
                                    href="/kontak"
                                    className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                                >
                                    Hubungi Helpdesk
                                </Link>
                                <Link
                                    href="/download-center"
                                    className="portal-btn-sheen px-4 py-2.5 rounded-xl bg-[#0a192f] hover:bg-[#11274a] text-white text-xs font-bold hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
                                >
                                    Download Panduan
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </AppLayout>
    );
}
