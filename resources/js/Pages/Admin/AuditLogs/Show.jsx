import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Show({ auditLog }) {
    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
    };

    return (
        <AdminLayout title="Detail Audit Log">
            <Head title="Detail Audit Log - Politeknik Krakatau" />

            <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Keamanan</span>
                            <span className="text-slate-300 dark:text-slate-700">/</span>
                            <span className="text-slate-400">Audit Trail</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Detail Log #{auditLog.id}</h2>
                    </div>

                    <Link
                        href="/admin/audit-logs"
                        className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                    >
                        Kembali
                    </Link>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50 dark:bg-slate-800 rounded-xl">
                        <div>
                            <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">Pengguna</span>
                            <span className="text-sm font-bold text-slate-800 dark:text-white">
                                {auditLog.user?.name || 'System'} ({auditLog.user_email})
                            </span>
                        </div>
                        <div>
                            <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">Waktu Kejadian</span>
                            <span className="text-sm font-bold text-slate-800 dark:text-white">{formatDate(auditLog.created_at)}</span>
                        </div>
                        <div>
                            <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">Aksi &amp; Modul</span>
                            <span className="text-sm font-bold text-slate-800 dark:text-white">
                                {auditLog.action} • {auditLog.model_type || '-'}
                            </span>
                        </div>
                        <div>
                            <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">IP Address</span>
                            <span className="text-sm font-mono font-bold text-slate-800 dark:text-white">{auditLog.ip_address || '-'}</span>
                        </div>
                    </div>

                    {auditLog.url && (
                        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                            <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">URL Endpoint</span>
                            <span className="text-xs font-mono text-slate-700 dark:text-slate-300 break-all">{auditLog.url}</span>
                        </div>
                    )}

                    {auditLog.user_agent && (
                        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                            <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">User Agent</span>
                            <span className="text-xs font-mono text-slate-600 dark:text-slate-400 break-all">{auditLog.user_agent}</span>
                        </div>
                    )}

                    {auditLog.old_values && (
                        <div className="space-y-2">
                            <span className="block text-xs font-black uppercase tracking-wider text-slate-500">
                                Nilai Sebelumnya (Old Values)
                            </span>
                            <pre className="p-4 bg-slate-900 text-slate-200 rounded-xl overflow-x-auto text-xs font-mono">
                                {JSON.stringify(
                                    typeof auditLog.old_values === 'string' ? JSON.parse(auditLog.old_values) : auditLog.old_values,
                                    null,
                                    2
                                )}
                            </pre>
                        </div>
                    )}

                    {auditLog.new_values && (
                        <div className="space-y-2">
                            <span className="block text-xs font-black uppercase tracking-wider text-slate-500">Nilai Baru (New Values)</span>
                            <pre className="p-4 bg-slate-900 text-slate-200 rounded-xl overflow-x-auto text-xs font-mono">
                                {JSON.stringify(
                                    typeof auditLog.new_values === 'string' ? JSON.parse(auditLog.new_values) : auditLog.new_values,
                                    null,
                                    2
                                )}
                            </pre>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
