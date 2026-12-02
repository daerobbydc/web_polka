import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';

export default function Index({ logs, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [selectedLog, setSelectedLog] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    const handleFilter = (e) => {
        e.preventDefault();
        router.get(
            '/admin/audit-logs',
            { search },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const handleReset = () => {
        setSearch('');
        router.get('/admin/audit-logs');
    };

    const openDetail = (log) => {
        setSelectedLog(log);
        setShowDetailModal(true);
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getActionColor = (action) => {
        const act = (action || '').toLowerCase();
        if (act.includes('delete') || act.includes('hapus') || act.includes('destroy')) {
            return 'bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400';
        }
        if (act.includes('create') || act.includes('tambah') || act.includes('store')) {
            return 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400';
        }
        if (act.includes('update') || act.includes('edit') || act.includes('ubah')) {
            return 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400';
        }
        return 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
    };

    return (
        <AdminLayout title="Audit Trail (Log Aktivitas)">
            <Head title="Audit Trail - Politeknik Krakatau" />

            <div className="space-y-6 animate-fade-in">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Keamanan</span>
                            <span className="text-slate-300 dark:text-slate-700">/</span>
                            <span className="text-slate-400">Audit Trail</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight">Audit Trail</h2>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                            Rekam jejak seluruh aktivitas login, perubahan konten, dan operasi sistem.
                        </p>
                    </div>
                </div>

                {/* Filter Section */}
                <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <form onSubmit={handleFilter} className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari email, aksi, modul, atau URL..."
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium text-slate-800 dark:text-white"
                            />
                            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                type="submit"
                                className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-500/20 text-sm"
                            >
                                Filter
                            </button>
                            {search && (
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 font-bold rounded-xl transition-all text-sm"
                                >
                                    Reset
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Table Section */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-400">
                                    <th className="px-6 py-4">Waktu</th>
                                    <th className="px-6 py-4">Pengguna</th>
                                    <th className="px-6 py-4">Aksi</th>
                                    <th className="px-6 py-4">Modul</th>
                                    <th className="px-6 py-4">IP Address</th>
                                    <th className="px-6 py-4 text-right">Detail</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {logs.data.map((log) => (
                                    <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{formatDate(log.created_at)}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-black text-xs uppercase shrink-0">
                                                    {(log.user?.name || log.user_email || 'S')[0]}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs font-black text-slate-800 dark:text-white truncate">{log.user?.name ?? 'System'}</p>
                                                    <p className="text-[10px] font-bold text-slate-400 truncate">{log.user_email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${getActionColor(log.action)}`}>
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                                                {log.model_type ? log.model_type.split('\\').pop() : '-'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-mono text-slate-500">{log.ip_address || '-'}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() => openDetail(log)}
                                                className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-slate-700 dark:text-slate-300 hover:text-blue-600 rounded-xl text-xs font-bold transition-all"
                                            >
                                                Lihat
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {logs.data.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="p-16 text-center text-slate-400 font-medium">
                                            Tidak ada data log yang sesuai dengan filter pencarian.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {logs.links?.length > 3 && (
                        <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                            <AdminPagination links={logs.links} />
                        </div>
                    )}
                </div>
            </div>

            {/* Detail Modal */}
            {showDetailModal && selectedLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-slate-900 rounded-xl max-w-2xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                            <div>
                                <h3 className="text-lg font-black text-slate-800 dark:text-white">Detail Log Audit</h3>
                                <p className="text-xs text-slate-400 mt-0.5">{formatDate(selectedLog.created_at)}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowDetailModal(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4 text-xs">
                            <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                <div>
                                    <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">User</span>
                                    <span className="font-bold text-slate-700 dark:text-slate-200">
                                        {selectedLog.user?.name || 'System'} ({selectedLog.user_email})
                                    </span>
                                </div>
                                <div>
                                    <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">Aksi</span>
                                    <span className="font-bold text-slate-700 dark:text-slate-200">{selectedLog.action}</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">IP Address</span>
                                    <span className="font-mono text-slate-700 dark:text-slate-200">{selectedLog.ip_address || '-'}</span>
                                </div>
                                <div>
                                    <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">Metode / URL</span>
                                    <span className="font-mono text-slate-700 dark:text-slate-200">{selectedLog.url || '-'}</span>
                                </div>
                            </div>

                            {selectedLog.user_agent && (
                                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                    <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">User Agent</span>
                                    <p className="font-mono text-[11px] text-slate-600 dark:text-slate-300 break-all">{selectedLog.user_agent}</p>
                                </div>
                            )}

                            {selectedLog.old_values && (
                                <div className="space-y-1">
                                    <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                                        Nilai Sebelumnya (Old Values)
                                    </span>
                                    <pre className="p-3 bg-slate-900 text-slate-200 rounded-xl overflow-x-auto text-[11px] font-mono">
                                        {JSON.stringify(
                                            typeof selectedLog.old_values === 'string'
                                                ? JSON.parse(selectedLog.old_values)
                                                : selectedLog.old_values,
                                            null,
                                            2
                                        )}
                                    </pre>
                                </div>
                            )}

                            {selectedLog.new_values && (
                                <div className="space-y-1">
                                    <span className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                                        Nilai Baru (New Values)
                                    </span>
                                    <pre className="p-3 bg-slate-900 text-slate-200 rounded-xl overflow-x-auto text-[11px] font-mono">
                                        {JSON.stringify(
                                            typeof selectedLog.new_values === 'string'
                                                ? JSON.parse(selectedLog.new_values)
                                                : selectedLog.new_values,
                                            null,
                                            2
                                        )}
                                    </pre>
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
                            <button
                                type="button"
                                onClick={() => setShowDetailModal(false)}
                                className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
