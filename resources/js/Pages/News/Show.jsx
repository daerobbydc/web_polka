import { useState, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

const cleanTextForSpeech = (html) => {
    if (!html || typeof document === 'undefined') return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
};

export default function NewsShow({ newsItem, relatedNews = [], settings = {} }) {
    const { url: currentUrl } = usePage();
    const imageUrl = newsItem.image
        ? newsItem.image.startsWith('http')
            ? newsItem.image
            : `/storage/${newsItem.image}`
        : '/images/og-image.jpg';

    const pageTitle = `${newsItem.title} - ${settings?.site_name || 'Politeknik Krakatau'}`;
    const pageDescription = newsItem.excerpt || newsItem.title;

    const [isSpeechSupported, setIsSpeechSupported] = useState(false);
    const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
    const [isPausedSpeech, setIsPausedSpeech] = useState(false);

    useEffect(() => {
        setIsSpeechSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
        return () => {
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    const toggleSpeech = () => {
        if (!isSpeechSupported) return;
        const synth = window.speechSynthesis;

        if (isPlayingSpeech && !isPausedSpeech) {
            synth.pause();
            setIsPausedSpeech(true);
            return;
        }

        if (isPausedSpeech) {
            synth.resume();
            setIsPausedSpeech(false);
            return;
        }

        synth.cancel();
        const fullText = `${newsItem.title}. ${cleanTextForSpeech(newsItem.content)}`;
        const utterance = new SpeechSynthesisUtterance(fullText);
        utterance.lang = 'id-ID';
        utterance.rate = 0.95;

        const voices = synth.getVoices();
        const idVoice = voices.find((v) => v.lang.startsWith('id') || v.lang.startsWith('ID'));
        if (idVoice) utterance.voice = idVoice;

        utterance.onstart = () => {
            setIsPlayingSpeech(true);
            setIsPausedSpeech(false);
        };
        utterance.onend = () => {
            setIsPlayingSpeech(false);
            setIsPausedSpeech(false);
        };
        utterance.onerror = () => {
            setIsPlayingSpeech(false);
            setIsPausedSpeech(false);
        };

        synth.speak(utterance);
    };

    const stopSpeech = () => {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        setIsPlayingSpeech(false);
        setIsPausedSpeech(false);
    };

    const jsonLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: newsItem.title,
        description: pageDescription,
        image: [imageUrl],
        datePublished: newsItem.published_at || newsItem.created_at,
        dateModified: newsItem.updated_at || newsItem.published_at || newsItem.created_at,
        author: [
            {
                '@type': 'Person',
                name: newsItem.user?.name || 'Redaksi Politeknik Krakatau',
            },
        ],
        publisher: {
            '@type': 'CollegeOrUniversity',
            name: 'Politeknik Krakatau',
            logo: {
                '@type': 'ImageObject',
                url: '/images/krakatau_mascot.png',
            },
        },
    });

    return (
        <AppLayout title={pageTitle}>
            <Head>
                <meta name="description" content={pageDescription} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:image" content={imageUrl} />
                <meta property="og:type" content="article" />
                <meta property="article:published_time" content={newsItem.published_at || newsItem.created_at} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={pageDescription} />
                <meta name="twitter:image" content={imageUrl} />
                <script type="application/ld+json">{jsonLd}</script>
            </Head>

            <PublicPageHeader
                breadcrumbs={[
                    { label: 'Berita', href: '/news' },
                    { label: newsItem.title },
                ]}
                align="left"
            >
                <div className="portal-hero-enter">
                    <div className="flex items-center gap-3 mb-5">
                        <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                            {newsItem.category || 'Berita Kampus'}
                        </span>
                        <span className="text-white/40">•</span>
                        <span className="text-slate-300 text-xs font-medium flex items-center gap-1.5">
                            <svg className="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {formatDate(newsItem.published_at)}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-black text-white mb-6 leading-[1.15] tracking-tight max-w-4xl">
                        {newsItem.title}
                    </h1>

                    {newsItem.user && (
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-xs font-black text-amber-400">
                                {newsItem.user.name?.charAt(0).toUpperCase() || 'A'}
                            </div>
                            <span className="text-xs font-semibold text-slate-300">{newsItem.user.name}</span>
                        </div>
                    )}
                </div>
            </PublicPageHeader>

            {/* Article Content */}
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-black">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {newsItem.image && (
                        <div className="rounded-xl overflow-hidden shadow-xl mb-10 reveal">
                            <img src={imageUrl} alt={newsItem.title} className="w-full h-auto" />
                        </div>
                    )}

                    {/* Audio Accessibility Reader (TTS) */}
                    {isSpeechSupported && (
                        <div className="mb-8 p-4 sm:p-5 rounded-xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-transparent border border-blue-500/20 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 reveal">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-500/20">
                                    {!isPlayingSpeech || isPausedSpeech ? (
                                        <svg className="w-5 h-5 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    )}
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <span>Dengarkan Artikel Berita Ini</span>
                                        {isPlayingSpeech && !isPausedSpeech && (
                                            <span className="flex gap-1 items-end h-3">
                                                <span className="w-1 bg-blue-500 animate-pulse h-2 rounded-full" />
                                                <span className="w-1 bg-blue-500 animate-pulse h-3 rounded-full delay-75" />
                                                <span className="w-1 bg-blue-500 animate-pulse h-1.5 rounded-full delay-150" />
                                            </span>
                                        )}
                                    </h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        {isPlayingSpeech
                                            ? isPausedSpeech
                                                ? 'Pemutaran dijeda'
                                                : 'Sedang membacakan artikel...'
                                            : 'Fitur ramah aksesibilitas (Voice Reader Bahasa Indonesia)'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 self-end sm:self-center">
                                <button
                                    type="button"
                                    onClick={toggleSpeech}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                                        isPlayingSpeech && !isPausedSpeech
                                            ? 'bg-amber-500 hover:bg-amber-600 text-white'
                                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-500/20'
                                    }`}
                                >
                                    {!isPlayingSpeech ? (
                                        <span>▶️ Putar Audio</span>
                                    ) : isPausedSpeech ? (
                                        <span>▶️ Lanjutkan</span>
                                    ) : (
                                        <span>⏸️ Jeda</span>
                                    )}
                                </button>
                                {isPlayingSpeech && (
                                    <button
                                        type="button"
                                        onClick={stopSpeech}
                                        className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                                    >
                                        ⏹️ Berhenti
                                    </button>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Content Card */}
                    <article className="card-modern p-6 md:p-12 reveal bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-sm">
                        <div
                            className="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-medium"
                            dangerouslySetInnerHTML={{ __html: newsItem.content || '' }}
                        />

                        {/* Share Buttons */}
                        <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
                            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Bagikan:</h4>
                            <div className="flex gap-3">
                                <a
                                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 hover:-translate-y-1 transition-all"
                                    aria-label="Bagikan ke Facebook"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </a>
                                <a
                                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(newsItem.title)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 hover:-translate-y-1 transition-all"
                                    aria-label="Bagikan ke Twitter / X"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                    </svg>
                                </a>
                                <a
                                    href={`https://wa.me/?text=${encodeURIComponent(newsItem.title + ' ' + currentUrl)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 hover:-translate-y-1 transition-all"
                                    aria-label="Bagikan ke WhatsApp"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </article>

                    {/* Back Button */}
                    <div className="mt-8 reveal">
                        <Link
                            href="/news"
                            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium hover:gap-3 transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Kembali ke Daftar Berita
                        </Link>
                    </div>

                    {/* Related News */}
                    {relatedNews && relatedNews.length > 0 && (
                        <div className="mt-12 reveal">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Berita Terkait</h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                {relatedNews.map((related) => (
                                    <Link
                                        key={related.id}
                                        href={`/news/${related.slug}`}
                                        className="card-modern overflow-hidden hover-lift bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800"
                                    >
                                        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center overflow-hidden">
                                            {related.image ? (
                                                <img
                                                    src={
                                                        related.image.startsWith('http')
                                                            ? related.image
                                                            : `/storage/${related.image}`
                                                    }
                                                    alt={related.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <span className="text-4xl">📰</span>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                                                {formatDate(related.published_at)}
                                            </p>
                                            <h4 className="font-semibold text-slate-900 dark:text-white line-clamp-2 hover:text-blue-600 transition-colors">
                                                {related.title}
                                            </h4>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </AppLayout>
    );
}
