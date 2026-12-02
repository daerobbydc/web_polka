import { Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function LecturersShow({ lecturer, relatedLecturers = [], settings = {} }) {
    const pos = (lecturer.position || '').toLowerCase();
    const isPractitioner = pos.includes('praktisi') || (!lecturer.sinta_url && !lecturer.scholar_url);

    const p = lecturer.photo_url || lecturer.photo;
    const photoUrl = p ? (p.startsWith('http') ? p : `/storage/${p}`) : '/images/lecturer-placeholder.png';

    const industryExps = lecturer.industry_exp
        ? lecturer.industry_exp.split('\n').map((s) => s.trim()).filter(Boolean)
        : [];

    const educations = lecturer.education
        ? lecturer.education.split('\n').map((s) => s.trim()).filter(Boolean)
        : [];

    const pageTitle = `${lecturer.name} - ${settings?.site_name || 'Politeknik Krakatau'}`;

    return (
        <AppLayout title={pageTitle}>
            {/* Profile Header */}
            <div className="pt-[64px] lg:pt-[102px] bg-[#07142b]" />
            <section className="relative pt-14 pb-20 md:pt-16 md:pb-24 bg-gradient-to-br from-[#07142b] via-[#0b1f42] to-[#081733] overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
                    <div
                        className="absolute top-0 left-0 w-full h-full"
                        style={{
                            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)',
                            backgroundSize: '40px 40px',
                        }}
                    />
                </div>

                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px]" />

                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row items-center md:items-end gap-10">
                        <div className="relative reveal">
                            <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-2xl opacity-50" />
                            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-8 border-white/10 overflow-hidden shadow-2xl">
                                <img src={photoUrl} alt={lecturer.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute bottom-4 right-4 bg-emerald-500 text-white p-3 rounded-full shadow-lg border-4 border-slate-900">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                        </div>

                        <div className="text-center md:text-left flex-grow reveal" style={{ transitionDelay: '100ms' }}>
                            <span
                                className={`inline-block px-4 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest mb-4 ${
                                    isPractitioner
                                        ? 'bg-amber-500/20 border-amber-400/30 text-amber-300'
                                        : 'bg-blue-500/20 border-blue-400/30 text-blue-300'
                                }`}
                            >
                                {isPractitioner ? 'Industry Expert / ' : ''}
                                {lecturer.position || 'Dosen Pengajar'}
                            </span>

                            <h1 className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tighter leading-tight">
                                {lecturer.name}
                            </h1>

                            {lecturer.nip && (
                                <p className="text-blue-300/80 text-sm md:text-base font-bold mb-4 tracking-widest uppercase">
                                    NIP/NIDN: {lecturer.nip}
                                </p>
                            )}

                            <p className="text-blue-100/60 text-lg md:text-xl font-medium max-w-2xl">
                                {isPractitioner
                                    ? 'Membawa pengalaman industri nyata ke dalam ruang kelas untuk mempersiapkan mahasiswa menghadapi dunia kerja.'
                                    : 'Berdedikasi dalam mencetak generasi unggul melalui pendidikan dan penelitian di Politeknik Krakatau.'}
                            </p>

                            <div className="flex items-center justify-center md:justify-start gap-4 mt-8">
                                {lecturer.scholar_url && (
                                    <a
                                        href={lecturer.scholar_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-xl bg-white/10 hover:bg-blue-600 border border-white/10 flex items-center justify-center text-white transition-all group"
                                        title="Google Scholar"
                                    >
                                        <svg role="img" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                            <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.858 3.703c.027.301.115.73.332 1.29.187.483.437.89.75 1.22l.71 2.235h10.6l.76-2.4c.31-.33.56-.737.75-1.22.217-.56.305-.99.332-1.29L24 9.5 12 0z" />
                                        </svg>
                                    </a>
                                )}
                                {lecturer.sinta_url && (
                                    <a
                                        href={lecturer.sinta_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-xl bg-white/10 hover:bg-emerald-600 border border-white/10 flex items-center justify-center text-white transition-all group"
                                        title="SINTA"
                                    >
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                            <path d="M12 2L1 21h22L12 2zm0 3.45l8.15 14.1H3.85L12 5.45zM11 10v2h2v-2h-2zm0 4v4h2v-4h-2z" />
                                        </svg>
                                    </a>
                                )}
                                {lecturer.scopus_url && (
                                    <a
                                        href={lecturer.scopus_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-xl bg-white/10 hover:bg-orange-600 border border-white/10 flex items-center justify-center text-white transition-all group"
                                        title="Scopus"
                                    >
                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                                        </svg>
                                    </a>
                                )}
                                {lecturer.linkedin_url && (
                                    <a
                                        href={lecturer.linkedin_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-xl bg-white/10 hover:bg-[#0077B5] border border-white/10 flex items-center justify-center text-white transition-all group"
                                        title="LinkedIn Profile"
                                    >
                                        <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Profile Details */}
            <section className="py-20 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-12">
                            <div className="bg-white dark:bg-slate-900 rounded-xl p-10 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 reveal">
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-4">
                                    <span className="w-2 h-8 bg-blue-600 rounded-full" />
                                    Biografi Profesional
                                </h2>
                                <div
                                    className="prose prose-lg dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed font-medium"
                                    dangerouslySetInnerHTML={{
                                        __html: lecturer.bio || 'Informasi biografi belum tersedia untuk dosen ini.',
                                    }}
                                />
                            </div>

                            {(lecturer.industry_exp || isPractitioner) && (
                                <div className="bg-white dark:bg-slate-900 rounded-xl p-10 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 reveal">
                                    <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-4">
                                        <span className="w-2 h-8 bg-amber-500 rounded-full" />
                                        Pengalaman Industri
                                    </h2>
                                    {industryExps.length > 0 ? (
                                        <div className="space-y-6">
                                            {industryExps.map((exp, idx) => (
                                                <div key={idx} className="flex items-start gap-6 group">
                                                    <div className="mt-1 w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:bg-amber-600 group-hover:text-white transition-colors flex-shrink-0">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                        </svg>
                                                    </div>
                                                    <p className="text-lg font-bold text-slate-700 dark:text-slate-300 leading-tight pt-1">
                                                        {exp}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-slate-500 italic">
                                            Dosen praktisi dengan pengalaman profesional yang luas di bidang industri terkait.
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="bg-white dark:bg-slate-900 rounded-xl p-10 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 reveal">
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 flex items-center gap-4">
                                    <span className="w-2 h-8 bg-cyan-500 rounded-full" />
                                    Riwayat Pendidikan
                                </h2>
                                {educations.length > 0 ? (
                                    <div className="space-y-6">
                                        {educations.map((edu, idx) => (
                                            <div key={idx} className="flex items-start gap-6 group">
                                                <div className="mt-1 w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors flex-shrink-0">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                                    </svg>
                                                </div>
                                                <p className="text-lg font-bold text-slate-700 dark:text-slate-300 leading-tight pt-1">
                                                    {edu}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-slate-500">Informasi pendidikan belum diperbarui.</p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div
                                className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl p-10 text-white shadow-2xl shadow-blue-500/20 reveal"
                                style={{ transitionDelay: '200ms' }}
                            >
                                <h3 className="text-xl font-black mb-8 border-b border-white/10 pb-4">Informasi Kontak</h3>
                                <div className="space-y-6">
                                    {lecturer.nip && (
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-4 0H5m11 3h.01M16 12h.01M16 16h.01M8 12H3m5 4H3" />
                                                </svg>
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[10px] uppercase font-black tracking-widest opacity-60">NIP/NIDN</p>
                                                <p className="text-sm font-bold truncate">{lecturer.nip}</p>
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Email</p>
                                            <p className="text-sm font-bold truncate">
                                                {lecturer.email || 'email@poltekkrakatau.ac.id'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[10px] uppercase font-black tracking-widest opacity-60">Kantor</p>
                                            <p className="text-sm font-bold">Gedung Utama Lt. 2</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div
                                className="bg-white dark:bg-slate-900 rounded-xl p-10 border border-slate-100 dark:border-slate-800 shadow-xl reveal"
                                style={{ transitionDelay: '300ms' }}
                            >
                                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6">Link Akademik</h3>
                                <div className="grid grid-cols-1 gap-3">
                                    {lecturer.sinta_url && (
                                        <a
                                            href={lecturer.sinta_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-slate-600 dark:text-slate-400 hover:text-emerald-600 transition-all group font-bold text-sm"
                                        >
                                            Portal SINTA
                                            <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </a>
                                    )}
                                    {lecturer.scholar_url && (
                                        <a
                                            href={lecturer.scholar_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-slate-600 dark:text-slate-400 hover:text-blue-600 transition-all group font-bold text-sm"
                                        >
                                            Google Scholar
                                            <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {relatedLecturers && relatedLecturers.length > 0 && (
                        <div className="mt-32 pt-20 border-t border-slate-200/60 dark:border-slate-800/60 reveal">
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter mb-12">
                                Dosen Lainnya
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {relatedLecturers.map((rel) => {
                                    const relPhoto =
                                        rel.photo_url ||
                                        (rel.photo
                                            ? rel.photo.startsWith('http')
                                                ? rel.photo
                                                : `/storage/${rel.photo}`
                                            : '/images/lecturer-placeholder.png');
                                    return (
                                        <div
                                            key={rel.id}
                                            className="reveal group relative bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-xl p-8 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-[0_20px_50px_rgba(37,99,235,0.08)] transition-all duration-500 text-center h-full flex flex-col items-center"
                                        >
                                            <div className="relative w-32 h-32 md:w-36 md:h-36 mb-6 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl group-hover:scale-105 transition-transform duration-500">
                                                <img
                                                    src={relPhoto}
                                                    alt={rel.name}
                                                    className="w-full h-full object-cover"
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="mb-4 flex-grow">
                                                <h3 className="font-bold text-slate-800 dark:text-white text-base md:text-lg leading-tight mb-2 min-h-[3rem] flex items-center justify-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                    {rel.name}
                                                </h3>
                                                <p className="text-[10px] font-black text-blue-500 dark:text-blue-400 uppercase tracking-widest">
                                                    {rel.position || 'Dosen Pengajar'}
                                                </p>
                                            </div>
                                            <Link
                                                href={`/dosen/${rel.id}`}
                                                className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300"
                                            >
                                                Lihat Profil
                                            </Link>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </AppLayout>
    );
}
