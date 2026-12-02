import { Link } from '@inertiajs/react';
import ProfileLayout from '@/Components/ProfileLayout';
import ScrollReveal from '@/Components/ScrollReveal';

const DEFAULT_MILESTONES = [
    {
        era: 'TAHAP AWAL',
        year: 'Pendirian',
        title: 'Inisiasi Pendidikan Tinggi Vokasi Industri',
        desc: 'Berdiri untuk menjawab kebutuhan tenaga ahli teknik dan manajemen industri terapan di kawasan industri Cilegon dan Banten.',
        tags: ['Kurikulum Terapan', 'Fokus Industri'],
        highlight: false,
    },
    {
        era: 'PENGEMBANGAN',
        year: 'Ekspansi',
        title: 'Penguatan Program Studi & Laboratorium Teknik',
        desc: 'Membuka program studi unggulan berbasis praktik bengkel dan laboratorium guna mencetak lulusan siap kerja.',
        tags: ['70% Praktik Lab', 'Bengkel Terpadu'],
        highlight: false,
    },
    {
        era: 'KEMITRAAN',
        year: 'Sinergi',
        title: 'Kolaborasi Strategis dengan Industri Nasional',
        desc: 'Menjalin kemitraan magang bersertifikat dan penyaluran lulusan bersama perusahaan manufaktur, energi, dan teknologi.',
        tags: ['Magang Industri', 'Sertifikasi BNSP'],
        highlight: false,
    },
    {
        era: 'TRANSFORMASI',
        year: '2024+',
        title: 'Kampus Vokasi Modern & Inovasi Digital',
        desc: 'Mengintegrasikan sistem pembelajaran digital, riset terapan, dan standar penjaminan mutu untuk daya saing global.',
        tags: ['Smart Campus', 'Riset Terapan', 'Daya Saing Global'],
        highlight: true,
    },
];

export default function History({ page = null, milestones = null, settings = {} }) {
    const siteName = settings?.site_name || settings?.app_name || 'Politeknik Krakatau';
    const items = milestones && milestones.length > 0 ? milestones : DEFAULT_MILESTONES;

    return (
        <ProfileLayout
            activeTab="sejarah"
            title="Sejarah & Tonggak Institusi"
            breadcrumbLabel="Sejarah & Tonggak"
            description={`Sejarah perkembangan dan tonggak transformasi ${siteName}.`}
            customCss={page?.custom_css || ''}
        >
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-[1400px] mx-auto px-6">
                    <ScrollReveal>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-1.5">
                                    Sejarah &amp; Perkembangan
                                </p>
                                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                                    Tonggak Bersejarah Transformasi Institusi
                                </h1>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
                                Perjalanan dedikasi {siteName} dalam membangun ekosistem pendidikan tinggi vokasi yang relevan dengan kebutuhan industri.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="space-y-4 mb-10">
                        {items.map((m, idx) => (
                            <ScrollReveal key={m.year} delay={idx * 80}>
                                <div className="group p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-amber-400/50 portal-card-interactive grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                                    <div className="md:col-span-2">
                                        <div
                                            className={`rounded-xl p-4 text-center border ${
                                                m.highlight
                                                    ? 'bg-[#07142b] text-white border-[#07142b]'
                                                    : 'bg-slate-50 dark:bg-slate-950 text-[#0a192f] dark:text-white border-slate-200 dark:border-slate-800'
                                            }`}
                                        >
                                            <span
                                                className={`block text-[10px] font-bold uppercase tracking-wider mb-1 ${
                                                    m.highlight ? 'text-amber-400' : 'text-slate-400'
                                                }`}
                                            >
                                                {m.era}
                                            </span>
                                            <span className="text-xl font-black">{m.year}</span>
                                        </div>
                                    </div>
                                    <div className="md:col-span-10">
                                        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-blue-700 dark:group-hover:text-amber-400 transition-colors">
                                            {m.title}
                                        </h2>
                                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                                            {m.desc}
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {m.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <div className="flex justify-between items-center pt-4">
                        <Link
                            href="/profil"
                            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#0a192f] dark:hover:text-amber-400 transition-colors"
                        >
                            ← Kembali ke Ikhtisar Kampus
                        </Link>
                        <Link
                            href="/profil/visi-misi"
                            className="px-4 py-2.5 rounded-xl bg-[#0a192f] hover:bg-[#132b52] text-white text-xs font-bold transition-colors"
                        >
                            Lanjut ke Visi &amp; Misi →
                        </Link>
                    </div>
                </div>
            </section>
        </ProfileLayout>
    );
}
