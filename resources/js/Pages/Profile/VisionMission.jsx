import { Link } from '@inertiajs/react';
import ProfileLayout from '@/Components/ProfileLayout';
import ScrollReveal from '@/Components/ScrollReveal';

const DEFAULT_MISSION_PILLARS = [
    {
        pilar: 'PILAR 1',
        title: 'Pendidikan Vokasi Unggul',
        desc: 'Menyelenggarakan pendidikan tinggi vokasi berstandar nasional dengan porsi praktik industri yang dominan.',
        foot: 'Kurikulum Link & Match',
    },
    {
        pilar: 'PILAR 2',
        title: 'Riset & Inovasi Terapan',
        desc: 'Mengembangkan penelitian terapan dan solusi teknologi yang berdampak langsung bagi dunia usaha dan industri.',
        foot: 'Hilirisasi Teknologi',
    },
    {
        pilar: 'PILAR 3',
        title: 'Pengabdian & Kemitraan',
        desc: 'Memperluas kolaborasi dengan industri, pemerintah, dan masyarakat untuk pemberdayaan ekonomi daerah.',
        foot: 'Jejaring Strategis',
    },
    {
        pilar: 'PILAR 4',
        title: 'Tata Kelola Berintegritas',
        desc: 'Mewujudkan tata kelola perguruan tinggi yang transparan, akuntabel, adaptif, dan berorientasi mutu.',
        foot: 'Good University Governance',
    },
];

const DEFAULT_CORE_VALUES = [
    { letter: 'K', name: 'Kompeten', desc: 'Unggul dalam keahlian terapan & sertifikasi.' },
    { letter: 'R', name: 'Responsif', desc: 'Cepat tanggap terhadap dinamika industri.' },
    { letter: 'A', name: 'Adaptif', desc: 'Luwes menguasai teknologi manufaktur modern.' },
    { letter: 'K', name: 'Kolaboratif', desc: 'Bersinergi aktif dengan mitra strategis.' },
    { letter: 'A', name: 'Akuntabel', desc: 'Transparan dan bertanggung jawab penuh.' },
    { letter: 'T', name: 'Terampil', desc: 'Teruji melalui praktik intensif di laboratorium.' },
    { letter: 'U', name: 'Unggul', desc: 'Berdaya saing tinggi di tingkat global.' },
];

const DEFAULT_VISION =
    'Menjadi Politeknik Unggul di Bidang Teknologi Industri dan Manajemen Terapan yang Menghasilkan Lulusan Kompeten, Berkarakter, dan Berdaya Saing Global.';

export default function VisionMission({
    page = null,
    vision = '',
    missionPillars = null,
    coreValues = null,
    settings = {},
}) {
    const siteName = settings?.site_name || settings?.app_name || 'Politeknik Krakatau';
    const resolvedVision = vision || DEFAULT_VISION;
    const pillars = missionPillars && missionPillars.length > 0 ? missionPillars : DEFAULT_MISSION_PILLARS;
    const values = coreValues && coreValues.length > 0 ? coreValues : DEFAULT_CORE_VALUES;

    return (
        <ProfileLayout
            activeTab="visi-misi"
            title="Visi, Misi & Budaya"
            breadcrumbLabel="Visi & Misi"
            description={`Visi, empat pilar misi, dan nilai budaya ${siteName}.`}
            customCss={page?.custom_css || ''}
        >
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-[1400px] mx-auto px-6 space-y-12">
                    <ScrollReveal>
                        <div className="text-center max-w-2xl mx-auto">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                                Visi &amp; Misi Institusi
                            </p>
                            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                                Visi &amp; Empat Pilar Misi Vokasi
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                Arah strategis pengembangan {siteName} menuju pusat pendidikan tinggi vokasi berdaya saing global.
                            </p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="scale">
                        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#07142b] via-[#0c2044] to-[#081733] text-white p-8 md:p-12 border border-white/10 shadow-xl">
                            <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl portal-ambient-float pointer-events-none" />
                            <div className="relative z-10 max-w-4xl">
                                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-widest text-amber-300 mb-4">
                                    Visi Institusi
                                </span>
                                <blockquote className="text-xl sm:text-2xl md:text-3xl font-black leading-snug text-white">
                                    &ldquo;{resolvedVision}&rdquo;
                                </blockquote>
                            </div>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {pillars.map((item, idx) => (
                            <ScrollReveal key={item.pilar} delay={idx * 85} className="h-full">
                                <div className="group h-full p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-amber-400/50 flex flex-col justify-between">
                                    <div>
                                        <span className="inline-block px-2.5 py-0.5 rounded bg-[#0a192f]/5 dark:bg-blue-950/60 text-[#0a192f] dark:text-amber-400 text-[10px] font-black uppercase tracking-wider mb-3">
                                            {item.pilar}
                                        </span>
                                        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-amber-400 transition-colors">
                                            {item.title}
                                        </h2>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                                            {item.desc}
                                        </p>
                                    </div>
                                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-bold text-[#0a192f] dark:text-blue-400">
                                        {item.foot}
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <div>
                        <ScrollReveal>
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                                        Nilai-Nilai Budaya
                                    </p>
                                    <h2 className="text-xl font-black text-slate-900 dark:text-white">
                                        Nilai Budaya Kerja &amp; Akademik
                                    </h2>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Prinsip dasar seluruh sivitas akademika dalam berkarya.
                                </p>
                            </div>
                        </ScrollReveal>

                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
                            {values.map((val, idx) => (
                                <ScrollReveal key={`${val.name}-${idx}`} delay={idx * 50}>
                                    <div className="group p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-center portal-card-interactive h-full">
                                        <div className="w-10 h-10 mx-auto rounded-full bg-[#07142b] text-amber-400 font-black text-sm flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform duration-300">
                                            {val.letter}
                                        </div>
                                        <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-1">{val.name}</h3>
                                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">{val.desc}</p>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-between items-center pt-4">
                        <Link
                            href="/profil/sejarah"
                            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#0a192f] dark:hover:text-amber-400 transition-colors"
                        >
                            ← Sejarah &amp; Tonggak
                        </Link>
                        <Link
                            href="/profil/struktur-organisasi"
                            className="px-4 py-2.5 rounded-xl bg-[#0a192f] hover:bg-[#132b52] text-white text-xs font-bold transition-colors"
                        >
                            Lanjut ke Struktur Organisasi →
                        </Link>
                    </div>
                </div>
            </section>
        </ProfileLayout>
    );
}
