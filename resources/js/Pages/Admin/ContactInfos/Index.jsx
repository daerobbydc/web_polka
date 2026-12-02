import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';
import AdminSearchBar from '@/Components/Admin/AdminSearchBar';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';
import StatusTogglePill from '@/Components/Admin/StatusTogglePill';

const getTypeBadgeClass = (type) => {
    switch (type) {
        case 'address':
            return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800';
        case 'phone':
            return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-800';
        case 'email':
            return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800';
        case 'hours':
            return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-900/20 dark:border-amber-800';
        default:
            return 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-700 dark:border-slate-600';
    }
};

export default function Index({ contactInfos, stats, filters = {} }) {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const confirmDelete = (item) => {
        setItemToDelete(item);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        if (!itemToDelete) return;
        router.delete(`/admin/contact-infos/${itemToDelete.id}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
                setItemToDelete(null);
            },
        });
    };

    const rows = contactInfos?.data || [];

    return (
        <AdminLayout title="Manajemen Informasi Kontak">
            <Head title="Manajemen Informasi Kontak - Politeknik Krakatau" />

            <div className="space-y-8 animate-fade-in">
                {/* Header & Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Detail Kontak Institusi</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">Kelola data alamat, telepon, dan jam operasional kampus</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link
                            href="/admin/contact-infos/create"
                            className="group flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-lg shadow-blue-500/25 active:scale-95"
                        >
                            <svg className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            <span className="font-bold">Tambah Info Kontak</span>
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card-premium p-6 flex items-center gap-5">
                        <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/40 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-inner">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Record</p>
                            <h4 className="text-2xl font-black text-slate-800 dark:text-white">
                                {stats?.total ?? contactInfos?.total ?? 0}
                            </h4>
                        </div>
                    </div>
                    <div className="card-premium p-6 flex items-center gap-5">
                        <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-inner">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Status Aktif</p>
                            <h4 className="text-2xl font-black text-slate-800 dark:text-white">{stats?.active ?? 0}</h4>
                        </div>
                    </div>
                    <div className="card-premium p-6 flex items-center gap-5">
                        <div className="w-14 h-14 bg-amber-50 dark:bg-amber-900/40 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-inner">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Terakhir Update</p>
                            <h4 className="text-sm font-black text-slate-800 dark:text-white">{stats?.last_updated ?? 'N/A'}</h4>
                        </div>
                    </div>
                </div>

                <AdminSearchBar
                    endpoint="/admin/contact-infos"
                    initialSearch={filters?.search}
                    placeholder="Cari label, nilai, atau tipe kontak..."
                />

                {/* Main Table Card */}
                <div className="card-premium overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Tipe & Visual</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Label Informasi</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Detail Konten</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {rows.map((info) => (
                                    <tr
                                        key={info.id}
                                        className="group hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-all duration-200"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-inner">
                                                    {info.icon || 'ℹ️'}
                                                </div>
                                                <span
                                                    className={`inline-flex items-center px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter border ${getTypeBadgeClass(info.type)}`}
                                                >
                                                    {info.type}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-bold text-slate-700 dark:text-white capitalize">
                                                {info.label?.toLowerCase()}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className="text-xs text-slate-500 dark:text-slate-400 truncate block max-w-xs italic"
                                                title={info.value}
                                            >
                                                {info.value}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusTogglePill
                                                active={Boolean(info.is_active)}
                                                endpoint={`/admin/contact-infos/${info.id}/toggle-status`}
                                                activeLabel="Visible"
                                                inactiveLabel="Hidden"
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/admin/contact-infos/${info.id}/edit`}
                                                    className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-colors"
                                                    title="Edit Data"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => confirmDelete(info)}
                                                    className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-xl transition-colors"
                                                    title="Hapus"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {rows.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-20 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-4 ring-8 ring-slate-100 dark:ring-slate-800">
                                                    <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                </div>
                                                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Belum Ada Informasi Kontak</h3>
                                                <p className="text-slate-500 max-w-xs mx-auto mt-2 italic font-medium">
                                                    Data operasional institusi belum dikonfigurasi.
                                                </p>
                                                <Link
                                                    href="/admin/contact-infos/create"
                                                    className="mt-6 px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
                                                >
                                                    Konfigurasi Sekarang
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <AdminPagination links={contactInfos?.links} />
                </div>
            </div>

            <DeleteConfirmModal
                show={showDeleteModal}
                title="Hapus Informasi Kontak?"
                message={`Apakah Anda yakin ingin menghapus informasi '${itemToDelete?.label}'? Tindakan ini tidak dapat dibatalkan.`}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
