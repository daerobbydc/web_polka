import { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';
import ScrollReveal from '@/Components/ScrollReveal';
import { CurriculumTableView } from '@/Components/Admin/CurriculumTableEditor';

const stripHtml = (html) => (html ? html.replace(/<[^>]*>?/gm, '') : '');

export default function ProgramsIndex({ programs = [] }) {
    const [selectedDegree, setSelectedDegree] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');
    const [curriculumProgram, setCurriculumProgram] = useState(null);

    const degrees = useMemo(() => {
        const set = new Set(programs.map((p) => p.degree).filter(Boolean));
        return ['ALL', ...Array.from(set)];
    }, [programs]);

    const filteredPrograms = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return programs.filter((p) => {
            const matchDegree = selectedDegree === 'ALL' || p.degree === selectedDegree;
            const matchSearch =
                !q ||
                (p.name && p.name.toLowerCase().includes(q)) ||
                stripHtml(p.description).toLowerCase().includes(q) ||
                stripHtml(p.career_prospects).toLowerCase().includes(q);
            return matchDegree && matchSearch;
        });
    }, [programs, selectedDegree, searchQuery]);

    return (
        <AppLayout title="Program Studi - Politeknik Krakatau">
            <Head>
                <meta
                    name="description"
                    content="Eksplorasi program studi vokasi unggulan di Politeknik Krakatau. Kurikulum terapan, sertifikasi profesi, dan penempatan magang industri strategis."
                />
                <meta property="og:title" content="Program Studi Vokasi - Politeknik Krakatau" />
                <meta
                    property="og:description"
                    content="Pilihan program studi vokasi siap kerja yang terhubung dengan industri di Politeknik Krakatau."
                />
                <meta property="og:type" content="website" />
            </Head>

            <PublicPageHeader
                breadcrumbs={[{ label: 'Program Studi' }]}
                badge="Pendidikan Vokasi"
                title="Program Studi"
                subtitle="Temukan jalur akademik terbaik untuk masa depan karir profesional Anda melalui kurikulum berbasis industri."
            />

            <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden min-h-[650px]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
                    {/* Filter & Search Toolbar */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                            {degrees.map((deg) => (
                                <button
                                    key={deg}
                                    type="button"
                                    onClick={() => setSelectedDegree(deg)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                        selectedDegree === deg
                                            ? 'bg-[#061844] text-amber-300 shadow-sm'
                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                                    }`}
                                >
                                    {deg === 'ALL' ? 'Semua Jenjang' : deg}
                                </button>
                            ))}
                        </div>

                        <div className="relative w-full md:w-80">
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
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari prodi atau prospek karir..."
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none"
                            />
                        </div>
                    </div>

                    {/* Programs Cards Grid */}
                    {filteredPrograms.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredPrograms.map((program, idx) => (
                                <ScrollReveal key={program.id} delay={idx * 60}>
                                    <div className="group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                                        {/* Card Header Strip (No Banner) */}
                                        <div className="px-6 py-4 bg-gradient-to-r from-[#061844] to-[#0a2563] text-white flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2">
                                                <span className="px-2.5 py-0.5 rounded-xl bg-amber-500 text-[#061844] text-[10px] font-black uppercase tracking-wider">
                                                    {program.degree}
                                                </span>
                                                <span className="px-2.5 py-0.5 rounded-xl bg-white/10 text-amber-200 text-[10px] font-bold">
                                                    {program.accreditation_grade ? `Akreditasi ${program.accreditation_grade}` : 'Terakreditasi'}
                                                </span>
                                            </div>
                                            <span className="text-[11px] font-bold text-blue-100/90">
                                                {program.duration_years || 3} Tahun
                                            </span>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                                            <div>
                                                <h3 className="text-xl font-black text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors">
                                                    {program.name}
                                                </h3>
                                                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 line-clamp-3 leading-relaxed">
                                                    {stripHtml(program.description) || 'Program pendidikan vokasi berbasis kompetensi industri.'}
                                                </p>
                                            </div>

                                            <div className="space-y-4">
                                                {(program.kaprodi_name || program.kaprodi_photo) && (
                                                    <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                                                        <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-700 shrink-0 flex items-center justify-center">
                                                            {program.kaprodi_photo ? (
                                                                <img
                                                                    src={
                                                                        program.kaprodi_photo.startsWith('http')
                                                                            ? program.kaprodi_photo
                                                                            : `/storage/${program.kaprodi_photo}`
                                                                    }
                                                                    alt={program.kaprodi_name || 'Kaprodi'}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            ) : (
                                                                <span className="text-sm">👤</span>
                                                            )}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Kaprodi</div>
                                                            <div className="text-xs font-bold text-slate-800 dark:text-white truncate">
                                                                {program.kaprodi_name || 'Ketua Program Studi'}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-800">
                                                    <span className="font-semibold">
                                                        {(program.lecturers || []).length} Dosen Pengajar
                                                    </span>
                                                    <span className="font-semibold">
                                                        {(program.galleries || []).length} Foto Praktikum
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <Link
                                                        href={`/program-studi/${program.slug}`}
                                                        className="flex-1 py-2.5 px-4 bg-[#061844] hover:bg-blue-700 text-white text-xs font-bold rounded-xl text-center transition-colors"
                                                    >
                                                        Lihat Detail &rarr;
                                                    </Link>
                                                    {program.curriculum && (
                                                        <button
                                                            type="button"
                                                            onClick={() => setCurriculumProgram(program)}
                                                            className="py-2.5 px-3.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                                                            title="Lihat Tabel Kurikulum"
                                                        >
                                                            Kurikulum
                                                        </button>
                                                    )}
                                                    {program.brochure_url && (
                                                        <a
                                                            href={program.brochure_url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="py-2.5 px-3.5 bg-amber-500/15 hover:bg-amber-500 text-amber-700 dark:text-amber-300 hover:text-[#061844] border border-amber-500/30 text-xs font-bold rounded-xl transition-colors"
                                                            title="Unduh Brosur / Kurikulum"
                                                        >
                                                            Brosur
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                            <div className="text-5xl mb-3">🎓</div>
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Program Studi Tidak Ditemukan</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Coba ubah kata kunci pencarian atau pilih semua jenjang.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Curriculum Table Modal */}
            {curriculumProgram && (
                <div
                    className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
                    onClick={() => setCurriculumProgram(null)}
                >
                    <div
                        className="w-full max-w-4xl max-h-[85vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl flex flex-col overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 bg-gradient-to-r from-[#061844] to-[#0a2563] text-white flex items-center justify-between gap-4 shrink-0">
                            <div>
                                <span className="inline-block px-2.5 py-0.5 rounded-xl bg-amber-500 text-[#061844] text-[10px] font-black uppercase tracking-wider mb-1">
                                    {curriculumProgram.degree} • Kurikulum
                                </span>
                                <h3 className="text-lg font-black leading-tight">{curriculumProgram.name}</h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setCurriculumProgram(null)}
                                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                                title="Tutup"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-6">
                            <CurriculumTableView curriculum={curriculumProgram.curriculum} />
                        </div>
                        <div className="px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between gap-3 shrink-0">
                            <Link
                                href={`/program-studi/${curriculumProgram.slug}`}
                                className="text-xs font-bold text-blue-600 dark:text-amber-400 hover:underline"
                            >
                                Buka Halaman Lengkap Prodi &rarr;
                            </Link>
                            <button
                                type="button"
                                onClick={() => setCurriculumProgram(null)}
                                className="px-4 py-2 bg-[#061844] text-white text-xs font-bold rounded-xl cursor-pointer"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
