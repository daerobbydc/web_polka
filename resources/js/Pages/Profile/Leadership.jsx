import { useState, useMemo } from 'react';
import { Link } from '@inertiajs/react';
import ProfileLayout, { resolveStorageUrl } from '@/Components/ProfileLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import { LecturerCard, LecturerQuickModal } from '@/Components/LecturerCard';

const LEVEL_LABELS = {
    1: 'Pimpinan Institusi',
    2: 'Jajaran Wakil Direktur & Senat',
    3: 'Kepala Bagian, Unit & Ketua Program Studi',
    4: 'Koordinator & Staf Pelaksana',
};

function OrgMemberCard({ member, featured = false }) {
    const isCoordination = member.line_type === 'coordination';

    return (
        <div
            className={`rounded-xl border transition-all overflow-hidden flex flex-col w-full ${
                featured
                    ? 'bg-gradient-to-br from-[#061844] to-[#0a2563] text-white border-amber-400/40 shadow-xl max-w-md mx-auto'
                    : isCoordination
                    ? 'bg-white dark:bg-slate-900 border-amber-400/60 dark:border-amber-500/40 border-dashed shadow-xs hover:shadow-md hover:-translate-y-0.5'
                    : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:-translate-y-0.5'
            }`}
        >
            <div className="p-5 flex items-center gap-4">
                <div
                    className={`w-16 h-16 rounded-xl overflow-hidden shrink-0 flex items-center justify-center border ${
                        featured
                            ? 'bg-white/10 border-amber-400/50'
                            : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                    }`}
                >
                    {member.photo ? (
                        <img
                            src={resolveStorageUrl(member.photo)}
                            alt={member.name}
                            className="w-full h-full object-cover object-top"
                            loading="lazy"
                        />
                    ) : (
                        <span className="text-2xl">👤</span>
                    )}
                </div>
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        {member.unit && (
                            <span
                                className={`inline-block px-2 py-0.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${
                                    featured
                                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                                        : 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-amber-300'
                                }`}
                            >
                                {member.unit}
                            </span>
                        )}
                        {!featured && isCoordination && (
                            <span className="inline-block px-2 py-0.5 rounded-xl text-[9px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                                Koordinasi
                            </span>
                        )}
                    </div>
                    <h3
                        className={`font-black leading-snug ${
                            featured ? 'text-lg text-white' : 'text-sm text-slate-900 dark:text-white'
                        }`}
                    >
                        {member.name}
                    </h3>
                    <p
                        className={`text-xs font-semibold mt-0.5 ${
                            featured ? 'text-amber-300' : 'text-blue-600 dark:text-blue-400'
                        }`}
                    >
                        {member.position}
                    </p>
                </div>
            </div>
            {member.bio && (
                <div
                    className={`px-5 pb-4 pt-2 text-xs leading-relaxed border-t ${
                        featured
                            ? 'border-white/10 text-blue-100/85'
                            : 'border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                >
                    {member.bio}
                </div>
            )}
        </div>
    );
}

export default function Leadership({ page = null, organizationMembers = [], lecturers = [], settings = {} }) {
    const siteName = settings?.site_name || settings?.app_name || 'Politeknik Krakatau';
    const [lecturerProdi, setLecturerProdi] = useState('ALL');
    const [lecturerSearch, setLecturerSearch] = useState('');
    const [previewLecturer, setPreviewLecturer] = useState(null);

    const lecturerProdis = useMemo(() => {
        const set = new Set((lecturers || []).map((l) => l.program?.name).filter(Boolean));
        return ['ALL', ...Array.from(set)];
    }, [lecturers]);

    const filteredLecturers = useMemo(() => {
        const q = lecturerSearch.trim().toLowerCase();
        return (lecturers || []).filter((l) => {
            const matchProdi = lecturerProdi === 'ALL' || l.program?.name === lecturerProdi;
            const matchQuery =
                !q ||
                (l.name && l.name.toLowerCase().includes(q)) ||
                (l.expertise && l.expertise.toLowerCase().includes(q)) ||
                (l.position && l.position.toLowerCase().includes(q));
            return matchProdi && matchQuery;
        });
    }, [lecturers, lecturerProdi, lecturerSearch]);

    const groupedByLevel = useMemo(() => {
        const groups = { 1: [], 2: [], 3: [], 4: [] };
        (organizationMembers || []).forEach((m) => {
            const lvl = [1, 2, 3, 4].includes(Number(m.level)) ? Number(m.level) : 4;
            groups[lvl].push(m);
        });
        return groups;
    }, [organizationMembers]);

    const activeLevels = useMemo(
        () => [1, 2, 3, 4].filter((lvl) => (groupedByLevel[lvl] || []).length > 0),
        [groupedByLevel]
    );

    const hasOrgMembers = (organizationMembers || []).length > 0;

    return (
        <ProfileLayout
            activeTab="pimpinan"
            title="Struktur Organisasi"
            breadcrumbLabel="Struktur Organisasi"
            description={`Struktur organisasi, garis komando, garis koordinasi, dan jajaran dosen ${siteName}.`}
            customCss={page?.custom_css || ''}
        >
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-[1400px] mx-auto px-6 space-y-10">
                    <ScrollReveal>
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-1.5">
                                    Tata Pamong &amp; Hierarki Institusi
                                </p>
                                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                                    Struktur Organisasi {siteName}
                                </h1>
                            </div>
                            <Link
                                href="/program-studi"
                                className="group inline-flex items-center gap-2 text-xs font-bold text-[#0a192f] dark:text-blue-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                            >
                                <span>Lihat Direktori Program Studi</span>
                                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                            </Link>
                        </div>
                    </ScrollReveal>

                    {/* Organization Legend */}
                    {hasOrgMembers && (
                        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                Keterangan Bagan
                            </span>
                            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-700 dark:text-slate-200">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-8 h-0.5 bg-[#0a2563] dark:bg-blue-500 inline-block rounded-full" />
                                    <span>Garis Komando (Struktural)</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <span className="w-8 border-t-2 border-dashed border-amber-500 inline-block" />
                                    <span>Garis Koordinasi (Fungsional)</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Organization Hierarchy Tree with Command & Coordination Lines */}
                    {hasOrgMembers ? (
                        <div className="space-y-0">
                            {activeLevels.map((level, levelIdx) => {
                                const list = groupedByLevel[level];
                                const isFirst = levelIdx === 0;
                                const hasNext = levelIdx < activeLevels.length - 1;
                                const allCoordination = list.every((m) => m.line_type === 'coordination');

                                return (
                                    <ScrollReveal key={level}>
                                        <div className="relative">
                                            {/* Top Horizontal Bus Connector from previous level */}
                                            {!isFirst && (
                                                <div className="hidden md:flex flex-col items-center">
                                                    <div
                                                        className={`w-3/4 h-0 border-t-2 ${
                                                            allCoordination
                                                                ? 'border-dashed border-amber-500'
                                                                : 'border-[#0a2563]/40 dark:border-blue-500/50'
                                                        }`}
                                                    />
                                                </div>
                                            )}

                                            {/* Level Pill Label */}
                                            <div className="flex items-center justify-center my-3">
                                                <span className="px-3.5 py-1 rounded-xl bg-[#061844] text-amber-300 text-[10px] font-black uppercase tracking-wider shadow-xs">
                                                    {LEVEL_LABELS[level]}
                                                </span>
                                            </div>

                                            {/* Level Cards */}
                                            {level === 1 ? (
                                                <div className="flex flex-wrap justify-center gap-5">
                                                    {list.map((member) => (
                                                        <OrgMemberCard key={member.id} member={member} featured />
                                                    ))}
                                                </div>
                                            ) : (
                                                <div
                                                    className={`grid gap-5 ${
                                                        list.length === 1
                                                            ? 'grid-cols-1 max-w-md mx-auto'
                                                            : list.length === 2
                                                            ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                                                            : level === 2
                                                            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                                                            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                                                    }`}
                                                >
                                                    {list.map((member) => {
                                                        const isCoord = member.line_type === 'coordination';
                                                        return (
                                                            <div key={member.id} className="flex flex-col items-center">
                                                                {/* Vertical Drop Line per Card (Command vs Coordination) */}
                                                                {!isFirst && (
                                                                    <div className="flex flex-col items-center">
                                                                        <div
                                                                            className={`h-6 border-l-2 ${
                                                                                isCoord
                                                                                    ? 'border-dashed border-amber-500'
                                                                                    : 'border-[#0a2563]/50 dark:border-blue-500/60'
                                                                            }`}
                                                                        />
                                                                        <div
                                                                            className={`w-2 h-2 rounded-full -mt-1 mb-1 ${
                                                                                isCoord ? 'bg-amber-500' : 'bg-[#0a2563] dark:bg-blue-500'
                                                                            }`}
                                                                        />
                                                                    </div>
                                                                )}
                                                                <OrgMemberCard member={member} />
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            {/* Bottom Vertical Stem connecting to next level */}
                                            {hasNext && (
                                                <div className="flex justify-center">
                                                    <div className="h-8 border-l-2 border-[#0a2563]/50 dark:border-blue-500/60" />
                                                </div>
                                            )}
                                        </div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-10 text-center">
                            <div className="text-4xl mb-3">🏛️</div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                                Bagan Struktur Organisasi Belum Diisi
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Data struktur organisasi dapat ditambahkan melalui panel Admin pada menu Struktur Organisasi.
                            </p>
                        </div>
                    )}

                    {/* Lecturers Directory */}
                    {lecturers.length > 0 && (
                        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-amber-400 mb-1">
                                        Tenaga Pendidik Profesional
                                    </p>
                                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">Jajaran Dosen Pengajar</h2>
                                </div>
                                <div className="relative w-full md:w-72">
                                    <svg
                                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <input
                                        type="text"
                                        value={lecturerSearch}
                                        onChange={(e) => setLecturerSearch(e.target.value)}
                                        placeholder="Cari nama atau keahlian..."
                                        className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 outline-none focus:border-blue-600"
                                    />
                                </div>
                            </div>

                            {lecturerProdis.length > 1 && (
                                <div className="flex flex-wrap gap-2">
                                    {lecturerProdis.map((prodi) => (
                                        <button
                                            key={prodi}
                                            type="button"
                                            onClick={() => setLecturerProdi(prodi)}
                                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                                lecturerProdi === prodi
                                                    ? 'bg-[#061844] text-amber-300 shadow-xs'
                                                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                            }`}
                                        >
                                            {prodi === 'ALL' ? 'Semua Prodi' : prodi}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {filteredLecturers.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                    {filteredLecturers.map((lecturer, idx) => (
                                        <ScrollReveal key={lecturer.id} delay={(idx % 4) * 60} className="h-full">
                                            <LecturerCard lecturer={lecturer} onQuickView={setPreviewLecturer} />
                                        </ScrollReveal>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
                                    Tidak ada dosen yang cocok dengan filter atau kata kunci tersebut.
                                </div>
                            )}
                        </div>
                    )}

                    <LecturerQuickModal lecturer={previewLecturer} onClose={() => setPreviewLecturer(null)} />

                    <div className="flex justify-between items-center pt-4">
                        <Link
                            href="/profil/visi-misi"
                            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#0a192f] dark:hover:text-amber-400 transition-colors"
                        >
                            ← Visi &amp; Misi
                        </Link>
                        <Link
                            href="/profil/akreditasi"
                            className="px-4 py-2.5 rounded-xl bg-[#0a192f] hover:bg-[#132b52] text-white text-xs font-bold transition-colors"
                        >
                            Lanjut ke Akreditasi →
                        </Link>
                    </div>
                </div>
            </section>
        </ProfileLayout>
    );
}
