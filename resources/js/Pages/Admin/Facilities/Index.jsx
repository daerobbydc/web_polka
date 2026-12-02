import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';
import AdminSearchBar from '@/Components/Admin/AdminSearchBar';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';
import StatusTogglePill from '@/Components/Admin/StatusTogglePill';

export default function Index({ facilities = { data: [] }, filters = {} }) {
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const confirmDelete = (item) => {
        setDeleteTarget(item);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/admin/facilities/${deleteTarget.id}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
                setDeleteTarget(null);
            },
        });
    };

    const rows = facilities?.data || [];

    return (
        <AdminLayout title="Fasilitas & Sarpras" subtitle="Kelola sarana gedung, laboratorium, dan koordinat peta kampus">
            <Head title="Manajemen Fasilitas - Politeknik Krakatau" />

            <div className="space-y-6">
                {/* Royal Navy Hero Header */}
                <div className="bg-gradient-to-r from-[#061844] via-[#0a2563] to-[#1e3a8a] rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-xl bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-400/30 mb-2">
                            Sarana &amp; Prasarana
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Fasilitas Kampus</h2>
                        <p className="text-sm text-blue-100/80 mt-1">
                            Gedung kuliah, laboratorium praktikum, bengkel mesin, dan titik koordinat peta.
                        </p>
                    </div>
                    <Link
                        href="/admin/facilities/create"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-[#061844] font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all active:scale-95 self-start md:self-auto"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                        </svg>
                        Tambah Fasilitas
                    </Link>
                </div>

                <AdminSearchBar
                    endpoint="/admin/facilities"
                    initialSearch={filters?.search}
                    placeholder="Cari nama fasilitas atau lokasi..."
                />

                {/* Table Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/5 rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Fasilitas &amp; Gedung</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Lokasi / Titik Peta</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Urutan</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {rows.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-slate-400 text-sm">
                                            Belum ada data fasilitas.
                                        </td>
                                    </tr>
                                ) : (
                                    rows.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0 flex items-center justify-center">
                                                        {item.image ? (
                                                            <img src={`/storage/${item.image}`} className="w-full h-full object-cover" alt={item.title} />
                                                        ) : (
                                                            <i className={`${item.icon || 'fas fa-building'} text-blue-500 text-lg`} />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-900 dark:text-white leading-tight">{item.title}</h4>
                                                        <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{item.description}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                                                <p className="font-bold text-slate-800 dark:text-white">{item.location_name || 'Kampus Utama'}</p>
                                                {item.latitude && item.longitude && (
                                                    <p className="text-slate-400 font-mono mt-0.5">
                                                        {item.latitude}, {item.longitude}
                                                    </p>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-xs font-bold text-slate-500">
                                                #{item.sort_order || 0}
                                            </td>
                                            <td className="px-6 py-4">
                                                <StatusTogglePill
                                                    active={Boolean(item.is_active)}
                                                    endpoint={`/admin/facilities/${item.id}/toggle-status`}
                                                    activeLabel="Aktif"
                                                    inactiveLabel="Nonaktif"
                                                />
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link
                                                        href={`/admin/facilities/${item.id}/edit`}
                                                        className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-900/40 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors"
                                                        title="Edit Fasilitas"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                        </svg>
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() => confirmDelete(item)}
                                                        className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-rose-50 dark:bg-slate-800 dark:hover:bg-rose-900/40 text-slate-600 dark:text-slate-300 hover:text-rose-600 transition-colors"
                                                        title="Hapus Fasilitas"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {facilities?.links && (
                        <div className="p-4 border-t border-slate-100 dark:border-white/5">
                            <AdminPagination links={facilities.links} />
                        </div>
                    )}
                </div>
            </div>

            <DeleteConfirmModal
                show={showDeleteModal}
                title="Hapus Fasilitas?"
                message={`Apakah Anda yakin ingin menghapus '${deleteTarget?.title}'?`}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
