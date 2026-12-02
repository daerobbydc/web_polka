import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Show({ lecturer }) {
    return (
        <AdminLayout title={`Detail Dosen: ${lecturer.name}`} subtitle="Profil lengkap dan informasi akademik">
            <Head title={`Detail Dosen - ${lecturer.name}`} />

            <div className="max-w-4xl mx-auto space-y-8 pb-20">
                <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10">
                    <Link
                        href="/admin/lecturers"
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Kembali ke Daftar Dosen
                    </Link>

                    <Link
                        href={`/admin/lecturers/${lecturer.id}/edit`}
                        className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md"
                    >
                        Edit Profil
                    </Link>
                </div>

                {/* Profile Overview Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/5 rounded-xl p-8 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-8">
                    <div className="w-32 h-32 rounded-xl bg-blue-50 dark:bg-blue-900/30 overflow-hidden border-2 border-slate-200 dark:border-slate-700 shrink-0 shadow-md">
                        {lecturer.photo ? (
                            <img src={`/storage/${lecturer.photo}`} className="w-full h-full object-cover" alt={lecturer.name} />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-blue-500 font-black text-4xl">
                                {lecturer.name.charAt(0)}
                            </div>
                        )}
                    </div>

                    <div className="flex-1 text-center sm:text-left space-y-3">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                            <span
                                className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                                    lecturer.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                                }`}
                            >
                                {lecturer.is_active ? 'Aktif Mengajar' : 'Nonaktif'}
                            </span>
                            {lecturer.position && (
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                    {lecturer.position}
                                </span>
                            )}
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">{lecturer.name}</h2>
                        <p className="text-sm font-mono text-slate-400">NIP: {lecturer.nip || '-'}</p>

                        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                            <p>
                                <strong className="text-slate-400">Email:</strong>{' '}
                                <span className="font-medium text-slate-800 dark:text-slate-200 ml-1">{lecturer.email}</span>
                            </p>
                            <p>
                                <strong className="text-slate-400">Telepon:</strong>{' '}
                                <span className="font-medium text-slate-800 dark:text-slate-200 ml-1">{lecturer.phone || '-'}</span>
                            </p>
                            <p>
                                <strong className="text-slate-400">Program Studi:</strong>{' '}
                                <span className="font-medium text-slate-800 dark:text-slate-200 ml-1">
                                    {lecturer.program?.name || 'Umum'}
                                </span>
                            </p>
                            <p>
                                <strong className="text-slate-400">Pendidikan:</strong>{' '}
                                <span className="font-medium text-slate-800 dark:text-slate-200 ml-1">{lecturer.education || '-'}</span>
                            </p>
                        </div>

                        {/* Research links */}
                        <div className="pt-4 flex flex-wrap gap-2">
                            {lecturer.scholar_url && (
                                <a
                                    href={lecturer.scholar_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-600 text-xs font-bold hover:bg-blue-100"
                                >
                                    Google Scholar ↗
                                </a>
                            )}
                            {lecturer.sinta_url && (
                                <a
                                    href={lecturer.sinta_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-bold hover:bg-emerald-100"
                                >
                                    SINTA ↗
                                </a>
                            )}
                            {lecturer.scopus_url && (
                                <a
                                    href={lecturer.scopus_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-600 text-xs font-bold hover:bg-amber-100"
                                >
                                    Scopus ↗
                                </a>
                            )}
                            {lecturer.linkedin_url && (
                                <a
                                    href={lecturer.linkedin_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-600 text-xs font-bold hover:bg-blue-100"
                                >
                                    LinkedIn ↗
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
