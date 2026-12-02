import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Show({ contact }) {
    const markAsRead = () => {
        router.put(`/admin/contacts/${contact.id}`, {
            is_read: true,
        });
    };

    const deleteMessage = () => {
        if (confirm('Hapus pesan ini secara permanen?')) {
            router.delete(`/admin/contacts/${contact.id}`);
        }
    };

    return (
        <AdminLayout title="Detail Pesan">
            <Head title={`Detail Pesan - ${contact.first_name} ${contact.last_name}`} />

            <div className="max-w-4xl mx-auto pb-20">
                {/* Back Navigation */}
                <div className="mb-6 flex items-center justify-between">
                    <Link
                        href="/admin/contacts"
                        className="inline-flex items-center text-slate-500 hover:text-blue-600 transition-colors font-bold text-sm"
                    >
                        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        KEMBALI KE DAFTAR
                    </Link>

                    <div className="flex items-center space-x-2">
                        {!contact.is_read && (
                            <button
                                type="button"
                                onClick={markAsRead}
                                className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-bold text-sm shadow-lg shadow-blue-200"
                            >
                                TANDAI DIBACA
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={deleteMessage}
                            className="p-2 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Main Message Card */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
                    {/* Message Header */}
                    <div className="p-8 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex items-center">
                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center font-black text-white text-2xl shadow-lg border-4 border-white dark:border-slate-800">
                                    {(contact.first_name || 'U').substr(0, 1)}
                                </div>
                                <div className="ml-5">
                                    <h2 className="text-2xl font-black text-slate-800 dark:text-white">
                                        {contact.first_name} {contact.last_name}
                                    </h2>
                                    <div className="flex flex-wrap gap-2 mt-1">
                                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center">
                                            <svg className="w-4 h-4 mr-1 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            {contact.email}
                                        </span>
                                        {contact.phone && (
                                            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center before:content-['•'] before:mr-2 before:opacity-30">
                                                <svg className="w-4 h-4 mr-1 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                                {contact.phone}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="text-right">
                                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                                    Diterima Pada
                                </p>
                                <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                                    {contact.created_at ? new Date(contact.created_at).toLocaleString('id-ID') : '-'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Subject Badge Area */}
                    <div className="px-8 py-4 bg-white dark:bg-slate-800 flex items-center border-b border-slate-100 dark:border-slate-700">
                        <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest mr-4">PERIHAL</span>
                        <span className="px-4 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-black uppercase tracking-widest border border-blue-100 dark:border-blue-800 italic">
                            # {contact.subject}
                        </span>
                    </div>

                    {/* Message Content */}
                    <div className="p-8 bg-white dark:bg-slate-800 min-h-[300px]">
                        <div className="prose dark:prose-invert max-w-none">
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg whitespace-pre-wrap">
                                {contact.message}
                            </p>
                        </div>
                    </div>

                    {/* Message Footer Actions */}
                    <div className="p-8 border-t border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 flex flex-wrap gap-4 items-center justify-between">
                        <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                            <span
                                className={`w-2 h-2 rounded-full mr-2 ${
                                    contact.is_read ? 'bg-slate-300' : 'bg-amber-400 animate-pulse'
                                }`}
                            />
                            Status: {contact.is_read ? 'SUDAH DITINJAU' : 'BUTUH TINJAUAN'}
                        </div>

                        <div className="flex items-center space-x-3">
                            <a
                                href={`mailto:${contact.email}?subject=RE: ${contact.subject} - Politeknik Krakatau`}
                                className="inline-flex items-center px-6 py-2.5 bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-xl transition-all font-bold text-sm"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                BALAS VIA EMAIL
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
