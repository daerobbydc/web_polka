import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';
import { CurriculumTableView } from '@/Components/Admin/CurriculumTableEditor';

export default function ProgramsShow({ program, otherPrograms = [], settings = {} }) {
    const [activeSection, setActiveSection] = useState('overview'); // 'overview' | 'career' | 'lecturers' | 'gallery'
    const [lightboxImage, setLightboxImage] = useState(null);
    const pageTitle = `${program.name} - ${settings?.site_name || 'Politeknik Krakatau'}`;
    const programDescription = program.description
        ? program.description.replace(/<[^>]*>?/gm, '').substring(0, 160) + '...'
        : `Program Studi ${program.name} di Politeknik Krakatau.`;

    const programImage = program.kaprodi_photo
        ? program.kaprodi_photo.startsWith('http')
            ? program.kaprodi_photo
            : `/storage/${program.kaprodi_photo}`
        : '/images/krakatau_mascot.png';

    const jsonLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: program.name,
        description: programDescription,
        provider: {
            '@type': 'CollegeOrUniversity',
            name: 'Politeknik Krakatau',
            sameAs: '/',
        },
        educationalCredentialAwarded: program.degree,
        timeRequired: `P${program.duration_years || 3}Y`,
    });

    return (
        <AppLayout title={pageTitle}>
            <Head>
                <meta name="description" content={programDescription} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={programDescription} />
                <meta property="og:image" content={programImage} />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={programDescription} />
                <meta name="twitter:image" content={programImage} />
                <script type="application/ld+json">{jsonLd}</script>
            </Head>

            <PublicPageHeader
                breadcrumbs={[
                    { label: 'Program Studi', href: '/program-studi' },
                    { label: program.name },
                ]}
                align="left"
            >
                <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
                    <div className="w-full lg:w-7/12 portal-hero-enter">
                        <div className="flex flex-wrap items-center gap-2 mb-5">
                            <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                                {program.degree}
                            </span>
                            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[10px] font-black uppercase tracking-wider">
                                {program.accreditation_grade ? `Akreditasi ${program.accreditation_grade}` : 'Terakreditasi'}
                            </span>
                            {program.accreditation_sk && (
                                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-blue-100 text-[10px] font-semibold">
                                    SK: {program.accreditation_sk}
                                </span>
                            )}
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-5xl font-black text-white mb-4 leading-[1.12] tracking-tight">
                            {program.name}
                        </h1>

                        {program.description && (
                            <div
                                className="text-sm sm:text-base text-slate-200/90 leading-relaxed mb-6 max-w-2xl space-y-2 [&_p]:m-0"
                                dangerouslySetInnerHTML={{ __html: program.description }}
                            />
                        )}

                        <div className="flex flex-wrap gap-6 text-slate-300">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black tracking-widest leading-none mb-1 text-slate-400">
                                        Durasi
                                    </p>
                                    <p className="text-sm font-bold text-white">{program.duration_years || '3'} Tahun</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase font-black tracking-widest leading-none mb-1 text-slate-400">
                                        Status
                                    </p>
                                    <p className="text-sm font-bold text-white">Program Vokasi Aktif</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-5/12 portal-hero-enter portal-delay-200 flex justify-center lg:justify-end">
                        <div className="w-full max-w-sm bg-white/[0.06] backdrop-blur-xl rounded-xl border border-white/15 p-5 shadow-2xl">
                            <div className="aspect-[4/4] rounded-xl overflow-hidden bg-slate-900/60 border border-white/10 flex items-center justify-center mb-4">
                                {program.kaprodi_photo ? (
                                    <img
                                        src={
                                            program.kaprodi_photo.startsWith('http')
                                                ? program.kaprodi_photo
                                                : `/storage/${program.kaprodi_photo}`
                                        }
                                        alt={program.kaprodi_name || `Kaprodi ${program.name}`}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span className="text-7xl">👤</span>
                                )}
                            </div>
                            <div className="text-center">
                                <span className="inline-block px-2.5 py-0.5 rounded-xl bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-1">
                                    Ketua Program Studi
                                </span>
                                <h3 className="text-base font-black text-white">
                                    {program.kaprodi_name || `Kaprodi ${program.name}`}
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
            </PublicPageHeader>

            {/* Program Content */}
            <section className="py-16 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="grid lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2 space-y-6">
                            {/* Interactive Section Tabs */}
                            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 p-2 flex flex-wrap gap-1.5 shadow-xs">
                                {[
                                    { id: 'overview', label: 'Kurikulum' },
                                    ...(program.career_prospects ? [{ id: 'career', label: 'Prospek Karir' }] : []),
                                    { id: 'accreditation', label: `Akreditasi (${(program.accreditations || []).length})` },
                                    { id: 'lecturers', label: `Dosen (${(program.lecturers || []).length})` },
                                    { id: 'gallery', label: `Galeri (${(program.galleries || []).length})` },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveSection(tab.id)}
                                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                            activeSection === tab.id
                                                ? 'bg-[#061844] text-amber-300 shadow-sm'
                                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xs p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800">
                                {activeSection === 'overview' && (
                                    <div className="space-y-4">
                                        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Kurikulum Terapan</h2>
                                        {program.curriculum ? (
                                            <CurriculumTableView curriculum={program.curriculum} />
                                        ) : (
                                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                                Data kurikulum untuk program studi ini belum tersedia.
                                            </p>
                                        )}
                                    </div>
                                )}

                                {activeSection === 'career' && program.career_prospects && (
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">Prospek Karir &amp; Profil Lulusan</h2>
                                        <div
                                            className="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-medium"
                                            dangerouslySetInnerHTML={{ __html: program.career_prospects }}
                                        />
                                    </div>
                                )}

                                {activeSection === 'accreditation' && (
                                    <div className="space-y-6">
                                        <div className="flex flex-wrap items-center justify-between gap-4">
                                            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                                <span className="w-1.5 h-7 bg-emerald-500 rounded-full" />
                                                Riwayat &amp; Sertifikat Akreditasi
                                            </h2>
                                            {program.accreditation_grade && (
                                                <span className="px-3.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-black">
                                                    Status Terkini: {program.accreditation_grade}
                                                </span>
                                            )}
                                        </div>

                                        {program.accreditations && program.accreditations.length > 0 ? (
                                            <div className="space-y-4">
                                                {program.accreditations.map((acc) => (
                                                    <div
                                                        key={acc.id}
                                                        className={`p-5 rounded-xl border transition-all ${
                                                            acc.is_active
                                                                ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60'
                                                                : 'bg-slate-50/60 dark:bg-slate-950/50 border-slate-200/80 dark:border-slate-800'
                                                        }`}
                                                    >
                                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                                            <div className="space-y-1">
                                                                <div className="flex flex-wrap items-center gap-2">
                                                                    <span className="text-base font-black text-[#061844] dark:text-white">
                                                                        Peringkat: {acc.grade}
                                                                    </span>
                                                                    {acc.is_active && (
                                                                        <span className="px-2.5 py-0.5 rounded-xl bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider">
                                                                            Aktif Saat Ini
                                                                        </span>
                                                                    )}
                                                                    {acc.agency && (
                                                                        <span className="px-2.5 py-0.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase">
                                                                            {acc.agency}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                {acc.sk_number && (
                                                                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                                                        Nomor SK: {acc.sk_number}
                                                                    </p>
                                                                )}
                                                                {(acc.valid_from || acc.valid_until) && (
                                                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                                                        Masa Berlaku: {acc.valid_from || '—'} s/d {acc.valid_until || '—'}
                                                                    </p>
                                                                )}
                                                                {acc.notes && (
                                                                    <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                                                                        {acc.notes}
                                                                    </p>
                                                                )}
                                                            </div>

                                                            {acc.certificate_file && (
                                                                <a
                                                                    href={
                                                                        acc.certificate_file.startsWith('http')
                                                                            ? acc.certificate_file
                                                                            : `/storage/${acc.certificate_file}`
                                                                    }
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#061844] hover:bg-blue-600 text-white text-xs font-bold transition-colors"
                                                                >
                                                                    <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                                    </svg>
                                                                    <span>Unduh Sertifikat</span>
                                                                </a>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200/80 dark:border-slate-800 space-y-1">
                                                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                                                    {program.accreditation_grade ? `Akreditasi ${program.accreditation_grade}` : 'Terakreditasi'}
                                                </p>
                                                {program.accreditation_sk ? (
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                                        Nomor SK: {program.accreditation_sk}
                                                    </p>
                                                ) : (
                                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                                        Riwayat detail &amp; dokumen sertifikat akreditasi belum ditambahkan.
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}

                                {activeSection === 'lecturers' && (
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                            <span className="w-1.5 h-7 bg-amber-500 rounded-full" />
                                            Dosen Pengajar
                                        </h2>
                                        {program.lecturers && program.lecturers.length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {program.lecturers.map((lecturer) => {
                                                    const lecturerPhoto =
                                                        lecturer.photo_url ||
                                                        (lecturer.photo
                                                            ? lecturer.photo.startsWith('http')
                                                                ? lecturer.photo
                                                                : `/storage/${lecturer.photo}`
                                                            : '/images/lecturer-placeholder.png');
                                                    return (
                                                        <div
                                                            key={lecturer.id}
                                                            className="flex items-center gap-4 p-4 rounded-xl border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/40 hover:bg-blue-50/40 dark:hover:bg-slate-800/60 transition-all"
                                                        >
                                                            <img
                                                                src={lecturerPhoto}
                                                                alt={lecturer.name}
                                                                className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                                                            />
                                                            <div className="min-w-0">
                                                                <h4 className="font-bold text-slate-900 dark:text-white truncate">{lecturer.name}</h4>
                                                                <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">
                                                                    {lecturer.position || 'Dosen'}
                                                                </p>
                                                                <p className="text-xs text-blue-600 dark:text-amber-400 font-semibold truncate mt-0.5">
                                                                    {lecturer.education}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Belum ada data dosen yang ditautkan.</p>
                                        )}
                                    </div>
                                )}

                                {activeSection === 'gallery' && (
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                                            <span className="w-1.5 h-7 bg-blue-600 rounded-full" />
                                            Galeri Praktikum &amp; Kegiatan
                                        </h2>
                                        {program.galleries && program.galleries.length > 0 ? (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {program.galleries.map((gal) => {
                                                    const rawPath = gal.file || gal.image || '';
                                                    const imgSrc = rawPath.startsWith('http') || rawPath.startsWith('/')
                                                        ? rawPath
                                                        : `/storage/${rawPath}`;
                                                    return (
                                                        <button
                                                            key={gal.id}
                                                            type="button"
                                                            onClick={() => setLightboxImage({ src: imgSrc, caption: gal.caption || gal.title || program.name })}
                                                            className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 cursor-pointer text-left"
                                                        >
                                                            <img
                                                                src={imgSrc}
                                                                alt={gal.caption || program.name}
                                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                            />
                                                            {(gal.caption || gal.title) && (
                                                                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white text-xs font-semibold">
                                                                    {gal.caption || gal.title}
                                                                </div>
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Belum ada foto galeri untuk program studi ini.</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-1 space-y-6">
                            {(program.kaprodi_name || program.kaprodi_photo) && (
                                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xs p-6 border border-slate-200/80 dark:border-slate-800">
                                    <span className="inline-block px-2.5 py-0.5 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-4">
                                        Ketua Program Studi
                                    </span>
                                    <div className="flex items-center gap-4">
                                        <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-amber-400/50 bg-slate-100 dark:bg-slate-800 shrink-0 flex items-center justify-center">
                                            {program.kaprodi_photo ? (
                                                <img
                                                    src={
                                                        program.kaprodi_photo.startsWith('http')
                                                            ? program.kaprodi_photo
                                                            : `/storage/${program.kaprodi_photo}`
                                                    }
                                                    alt={program.kaprodi_name || 'Ketua Program Studi'}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <span className="text-3xl">👤</span>
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="font-black text-base text-slate-900 dark:text-white leading-snug">
                                                {program.kaprodi_name || 'Ketua Program Studi'}
                                            </h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                                Kaprodi {program.name}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xs p-6 border border-slate-200/80 dark:border-slate-800">
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Informasi Program</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/40 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-600 dark:text-blue-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-slate-900 dark:text-white">Durasi</p>
                                            <p className="text-xs text-slate-600 dark:text-slate-400">{program.duration_years || '3'} Tahun</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/40 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-600 dark:text-blue-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-slate-900 dark:text-white">Jenjang</p>
                                            <p className="text-xs text-slate-600 dark:text-slate-400">{program.degree}</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center flex-shrink-0 text-emerald-600 dark:text-emerald-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-slate-900 dark:text-white">Akreditasi</p>
                                            <p className="text-xs text-slate-600 dark:text-slate-400">
                                                {program.accreditation_grade || 'Terakreditasi'}
                                                {program.accreditation_sk ? ` (${program.accreditation_sk})` : ''}
                                            </p>
                                        </div>
                                    </li>
                                </ul>

                                {program.brochure_url && (
                                    <a
                                        href={program.brochure_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-5 w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                        <span>Unduh Brosur / Kurikulum</span>
                                    </a>
                                )}
                            </div>

                            <div className="bg-gradient-to-br from-[#061844] to-[#0a2563] rounded-xl shadow-lg p-6 text-white border border-white/10">
                                <span className="inline-block px-2.5 py-0.5 rounded-xl bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider mb-2">
                                    Penerimaan Mahasiswa Baru
                                </span>
                                <h3 className="font-black text-lg mb-2">Tertarik dengan {program.name}?</h3>
                                <p className="text-blue-100/80 text-sm mb-5 leading-relaxed">
                                    Konsultasikan jalur pendaftaran, beasiswa, dan prospek karir bersama tim admisi kami.
                                </p>
                                <Link
                                    href="/kontak"
                                    className="block w-full py-3 bg-amber-500 hover:bg-amber-400 text-[#061844] font-bold text-sm text-center rounded-xl transition-colors"
                                >
                                    Daftar / Konsultasi PMB
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Other Programs Section */}
                    {otherPrograms.length > 0 && (
                        <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white">Program Studi Lainnya</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        Jelajahi pilihan program studi vokasi lainnya di Politeknik Krakatau
                                    </p>
                                </div>
                                <Link href="/program-studi" className="text-xs font-bold text-blue-600 dark:text-amber-400 hover:underline">
                                    Lihat Semua &rarr;
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {otherPrograms.slice(0, 3).map((op) => (
                                    <Link
                                        key={op.id}
                                        href={`/program-studi/${op.slug}`}
                                        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/40 rounded-xl p-4 flex items-center gap-4 transition-all hover:shadow-md"
                                    >
                                        <div className="w-14 h-14 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0 flex items-center justify-center">
                                            {op.kaprodi_photo ? (
                                                <img
                                                    src={op.kaprodi_photo.startsWith('http') ? op.kaprodi_photo : `/storage/${op.kaprodi_photo}`}
                                                    alt={op.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <span className="text-xl">👤</span>
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <span className="inline-block px-2 py-0.5 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-amber-300 text-[10px] font-bold mb-1">
                                                {op.degree} • {op.duration_years || 3} Thn
                                            </span>
                                            <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">{op.name}</h4>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Lightbox Modal */}
            {lightboxImage && (
                <div
                    className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
                    onClick={() => setLightboxImage(null)}
                >
                    <div className="max-w-3xl w-full bg-[#061844] rounded-xl overflow-hidden border border-white/15 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <img src={lightboxImage.src} alt={lightboxImage.caption} className="w-full max-h-[75vh] object-contain bg-black" />
                        <div className="px-5 py-3 flex items-center justify-between text-white">
                            <span className="text-sm font-semibold">{lightboxImage.caption}</span>
                            <button
                                type="button"
                                onClick={() => setLightboxImage(null)}
                                className="px-3 py-1 rounded-xl bg-amber-500 text-[#061844] text-xs font-bold cursor-pointer"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Back Button */}
            <section className="py-8 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/program-studi"
                        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Kembali ke Daftar Program Studi
                    </Link>
                </div>
            </section>
        </AppLayout>
    );
}
