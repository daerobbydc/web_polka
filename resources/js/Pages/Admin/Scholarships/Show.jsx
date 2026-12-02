import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Show({ scholarship }) {
    const deleteScholarship = () => {
        if (confirm('Apakah Anda yakin ingin menghapus program beasiswa ini?')) {
            router.delete(`/admin/scholarships/${scholarship.id}`);
        }
    };

    const getPriorityClass = (priority) => {
        const p = priority || 0;
        if (p >= 8) return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
        if (p >= 6 && p < 8) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
        if (p >= 4 && p < 6) return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    };

    return (
        <AdminLayout title="Detail Program Beasiswa">
            <Head title={`Detail Beasiswa - ${scholarship.title}`} />

            <div className="max-w-5xl mx-auto pb-20">
                {/* Action Buttons */}
                <div className="mb-6 flex justify-between items-center">
                    <Link
                        href="/admin/scholarships"
                        className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-sm font-semibold"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        Kembali ke Daftar
                    </Link>
                    <div className="flex space-x-2">
                        <Link
                            href={`/admin/scholarships/${scholarship.id}/edit`}
                            className="flex items-center px-4 py-2 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-xl hover:bg-blue-200 transition-colors text-sm font-semibold"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit
                        </Link>
                        <button
                            type="button"
                            onClick={deleteScholarship}
                            className="flex items-center px-4 py-2 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-xl hover:bg-red-200 transition-colors text-sm font-semibold"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Hapus
                        </button>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mr-4">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">{scholarship.title}</h3>
                                    <p className="text-xs text-slate-500 font-mono mt-0.5">/{scholarship.slug}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span
                                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${getPriorityClass(scholarship.priority)}`}
                                >
                                    Prioritas {scholarship.priority || 1}
                                </span>
                                <span
                                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                                        scholarship.is_published
                                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                                            : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                    }`}
                                >
                                    <span
                                        className={`w-2 h-2 mr-1.5 rounded-full ${
                                            scholarship.is_published ? 'bg-emerald-500' : 'bg-red-500'
                                        }`}
                                    />
                                    {scholarship.is_published ? 'Dipublikasikan' : 'Draft'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 space-y-6">
                        {/* Content */}
                        <div>
                            <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-3">Deskripsi Program</h4>
                            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                                <div
                                    className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300"
                                    dangerouslySetInnerHTML={{ __html: scholarship.content || '' }}
                                />
                            </div>
                        </div>

                        {/* Metadata */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                            <div>
                                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">Informasi Publikasi</h4>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                                        <span className="text-slate-500">Tanggal Publikasi:</span>
                                        <span className="font-medium text-slate-800 dark:text-white">
                                            {scholarship.published_at ? new Date(scholarship.published_at).toLocaleString('id-ID') : '-'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                                        <span className="text-slate-500">Tanggal Kadaluarsa:</span>
                                        <span className="font-medium text-slate-800 dark:text-white">
                                            {scholarship.expires_at ? new Date(scholarship.expires_at).toLocaleString('id-ID') : '-'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between py-1">
                                        <span className="text-slate-500">Dibuat Oleh:</span>
                                        <span className="font-medium text-slate-800 dark:text-white">{scholarship.user?.name ?? 'Admin'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
