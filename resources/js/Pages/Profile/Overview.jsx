import { Link } from '@inertiajs/react';
import ProfileLayout, { resolveStorageUrl } from '@/Components/ProfileLayout';
import ScrollReveal from '@/Components/ScrollReveal';

export default function Overview({
    page = null,
    directorGreeting = {},
    statistics = {},
    programs = [],
    settings = {},
}) {
    const siteName = settings?.site_name || settings?.app_name || 'Politeknik Krakatau';
    const directorName = directorGreeting?.director_name || 'Direktur Politeknik Krakatau';
    const directorTitle = directorGreeting?.director_title || `Direktur ${siteName}`;
    const greetingTitle = directorGreeting?.greeting_title || 'Sambutan Direktur';
    const greetingQuote = directorGreeting?.greeting_quote || '';
    const greetingContent = directorGreeting?.greeting_content || '';
    const directorPhoto = directorGreeting?.director_photo
        ? resolveStorageUrl(directorGreeting.director_photo)
        : (page?.featured_image ? resolveStorageUrl(page.featured_image) : '/images/hero/student.png');

    const overviewStats = [
        {
            value: `${programs.length || 5}+`,
            label: 'Program Studi Vokasi',
            sub: 'Kurikulum berbasis industri',
        },
        {
            value: `${statistics?.mahasiswa?.value || 2500}${statistics?.mahasiswa?.suffix || '+'}`,
            label: statistics?.mahasiswa?.label || 'Mahasiswa Aktif',
            sub: 'Talenta vokasi terapan',
        },
        {
            value: `${statistics?.dosen?.value || 150}${statistics?.dosen?.suffix || '+'}`,
            label: statistics?.dosen?.label || 'Dosen & Praktisi',
            sub: 'Akademisi berpengalaman',
        },
        {
            value: `${statistics?.kepuasan?.value || 95}${statistics?.kepuasan?.suffix || '%'}`,
            label: statistics?.kepuasan?.label || 'Tingkat Kepuasan',
            sub: 'Evaluasi layanan & mutu',
        },
        {
            value: `${statistics?.mitra?.value || 50}${statistics?.mitra?.suffix || '+'}`,
            label: statistics?.mitra?.label || 'Mitra Industri',
            sub: 'Magang & rekrutmen kerja',
        },
    ];

    return (
        <ProfileLayout
            activeTab="ikhtisar"
            title={greetingTitle}
            breadcrumbLabel="Sambutan Direktur"
            description={greetingQuote || page?.meta_description || page?.excerpt}
            customCss={page?.custom_css || ''}
        >
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-[1400px] mx-auto px-6">
                    <ScrollReveal>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12">
                            {/* Kolom Kiri: Foto & Identitas Direktur */}
                            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
                                <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-[#061844] via-[#0a2563] to-[#061844] border border-slate-200/80 dark:border-slate-800 shadow-lg">
                                    <div className="aspect-[3/4] w-full overflow-hidden">
                                        <img
                                            src={directorPhoto}
                                            alt={directorName}
                                            className="w-full h-full object-cover object-top"
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#061844] via-[#061844]/25 to-transparent pointer-events-none" />
                                    <div className="absolute bottom-0 inset-x-0 p-5">
                                        <span className="inline-block px-2.5 py-1 rounded-xl bg-amber-500 text-[#061844] text-[10px] font-black uppercase tracking-wider mb-2">
                                            Pimpinan Institusi
                                        </span>
                                        <h2 className="text-lg sm:text-xl font-black text-white leading-snug">
                                            {directorName}
                                        </h2>
                                        <p className="text-xs font-medium text-amber-300 mt-0.5">
                                            {directorTitle}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3 shadow-xs">
                                    <div className="w-10 h-10 rounded-xl bg-[#061844] text-amber-400 flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            {siteName}
                                        </p>
                                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                                            Pendidikan Vokasi Terapan • Cilegon
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Kolom Kanan: Isi Sambutan Direktur */}
                            <div className="lg:col-span-8">
                                <div className="p-6 sm:p-8 lg:p-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                                            Profil Kampus &amp; Sambutan Pimpinan
                                        </p>
                                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#061844] dark:text-white leading-tight tracking-tight">
                                            {greetingTitle}
                                        </h1>
                                    </div>

                                    {greetingQuote && (
                                        <blockquote className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border-l-4 border-amber-500 text-slate-800 dark:text-slate-200 text-base sm:text-lg font-semibold italic leading-relaxed">
                                            &ldquo;{greetingQuote}&rdquo;
                                        </blockquote>
                                    )}

                                    {greetingContent ? (
                                        <div
                                            className="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed space-y-4"
                                            dangerouslySetInnerHTML={{ __html: greetingContent }}
                                        />
                                    ) : page?.content ? (
                                        <div
                                            className="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed space-y-4"
                                            dangerouslySetInnerHTML={{ __html: page.content }}
                                        />
                                    ) : null}

                                    <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div>
                                            <p className="text-sm font-black text-[#061844] dark:text-white">
                                                {directorName}
                                            </p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                                {directorTitle}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-3">
                                            <Link
                                                href="/profil/sejarah"
                                                className="px-4 py-2.5 rounded-xl bg-[#061844] hover:bg-[#0a2563] text-white text-xs font-bold transition-colors"
                                            >
                                                Sejarah &amp; Tonggak →
                                            </Link>
                                            <Link
                                                href="/profil/struktur-organisasi"
                                                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                            >
                                                Struktur Organisasi
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        {overviewStats.map((item, idx) => (
                            <ScrollReveal key={item.label} delay={idx * 70}>
                                <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive h-full">
                                    <div className="text-2xl sm:text-3xl font-black text-[#0a192f] dark:text-white tracking-tight mb-1">
                                        {item.value}
                                    </div>
                                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.label}</p>
                                    <p className="text-[11px] text-slate-400 mt-0.5">{item.sub}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>
        </ProfileLayout>
    );
}
