import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';
import BulkActionBar from '@/Components/Admin/BulkActionBar';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';

const getSubjectBadgeClass = (subject) => {
    switch (subject) {
        case 'admission':
            return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800';
        case 'academic':
            return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-800';
        case 'technical':
            return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800';
        case 'complaint':
            return 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/20 dark:border-rose-800';
        default:
            return 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-700 dark:border-slate-600';
    }
};

export default function Index({ contacts }) {
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);

    const rows = contacts?.data || [];
    const allSelected = rows.length > 0 && selectedIds.length === rows.length;

    const toggleSelectAll = () => {
        setSelectedIds(allSelected ? [] : rows.map((r) => r.id));
    };

    const toggleSelect = (id) => {
        setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    };

    const runBulkAction = (action) => {
        if (selectedIds.length === 0) return;
        if (action === 'delete' && !window.confirm(`Hapus ${selectedIds.length} pesan terpilih?`)) return;
        router.post('/admin/contacts/bulk-action', { ids: selectedIds, action }, {
            preserveScroll: true,
            onSuccess: () => setSelectedIds([]),
        });
    };

    const confirmDelete = (contact) => {
        setItemToDelete(contact);
        setIsDeleteModalOpen(true);
    };

    const handleDelete = () => {
        if (itemToDelete) {
            router.delete(`/admin/contacts/${itemToDelete.id}`, {
                onSuccess: () => {
                    setIsDeleteModalOpen(false);
                    setItemToDelete(null);
                },
            });
        }
    };

    return (
        <AdminLayout title="Inquiry & Feedback">
            <Head title="Manajemen Pesan Kontak - Politeknik Krakatau" />

            <div className="space-y-8 animate-fade-in">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Kotak Masuk Pesan</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            Kelola aspirasi, keluhan, dan informasi dari pengunjung publik
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="px-4 py-2 bg-slate-800 text-white dark:bg-white dark:text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-slate-900/10">
                            Live Feed
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-5">
                        <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/40 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-inner">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pesan Masuk</p>
                            <h4 className="text-2xl font-black text-slate-800 dark:text-white">{contacts.total}</h4>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-5">
                        <div className="w-14 h-14 bg-rose-50 dark:bg-rose-900/40 rounded-xl flex items-center justify-center text-rose-600 dark:text-rose-400 shadow-inner">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Belum Dibaca</p>
                            <h4 className="text-2xl font-black text-slate-800 dark:text-white">
                                {contacts.data.filter((c) => !c.is_read).length}
                            </h4>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-5">
                        <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-inner">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pesan Selesai</p>
                            <h4 className="text-2xl font-black text-slate-800 dark:text-white">
                                {contacts.data.filter((c) => c.is_read).length}
                            </h4>
                        </div>
                    </div>
                </div>

                <BulkActionBar
                    selectedCount={selectedIds.length}
                    onClear={() => setSelectedIds([])}
                    actions={[
                        {
                            key: 'mark_read',
                            label: 'Tandai Dibaca',
                            onClick: () => runBulkAction('mark_read'),
                            className: 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-white cursor-pointer',
                        },
                        {
                            key: 'mark_unread',
                            label: 'Tandai Belum Dibaca',
                            onClick: () => runBulkAction('mark_unread'),
                            className: 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-[#061844] cursor-pointer',
                        },
                        {
                            key: 'delete',
                            label: 'Hapus Terpilih',
                            onClick: () => runBulkAction('delete'),
                            className: 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer',
                        },
                    ]}
                />

                {/* Main Table Card */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                                    <th className="pl-6 pr-2 py-5 w-10">
                                        <input
                                            type="checkbox"
                                            checked={allSelected}
                                            onChange={toggleSelectAll}
                                            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                        />
                                    </th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Sumber Informasi</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Subjek Inquiry</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Waktu Masuk</th>
                                    <th className="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {contacts.data.map((contact) => (
                                    <tr
                                        key={contact.id}
                                        className={`group hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-all duration-200 ${
                                            !contact.is_read ? 'bg-blue-50/10 dark:bg-blue-900/5' : ''
                                        }`}
                                    >
                                        <td className="pl-6 pr-2 py-4">
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(contact.id)}
                                                onChange={() => toggleSelect(contact.id)}
                                                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-black text-slate-400 border border-slate-200 dark:border-slate-600 uppercase text-xs">
                                                    {(contact.first_name || 'U').substr(0, 1)}
                                                    {(contact.last_name || '').substr(0, 1)}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-800 dark:text-white leading-tight capitalize">
                                                        {contact.first_name} {contact.last_name}
                                                        {!contact.is_read && (
                                                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full inline-block mb-1 ml-0.5 animate-pulse" />
                                                        )}
                                                    </span>
                                                    <span className="text-[10px] text-slate-400 font-medium mt-0.5 tracking-tighter">
                                                        {contact.email}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex items-center px-2 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border ${getSubjectBadgeClass(contact.subject)}`}
                                            >
                                                {contact.subject}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {contact.is_read ? (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400 uppercase tracking-tighter ring-1 ring-slate-200 dark:ring-slate-600">
                                                    Selesai
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 uppercase tracking-tighter ring-1 ring-blue-200 dark:ring-blue-800">
                                                    Pesan Baru
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-tight block">
                                                {contact.created_at ? new Date(contact.created_at).toLocaleDateString('id-ID') : '-'}
                                            </span>
                                            <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest">
                                                {contact.created_at
                                                    ? new Date(contact.created_at).toLocaleTimeString('id-ID', {
                                                          hour: '2-digit',
                                                          minute: '2-digit',
                                                      })
                                                    : ''}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link
                                                    href={`/admin/contacts/${contact.id}`}
                                                    className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-colors"
                                                    title="Baca Pesan"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => confirmDelete(contact)}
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
                                {contacts.data.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-20 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-4 ring-8 ring-slate-100 dark:ring-slate-800">
                                                    <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Kotak Masuk Kosong</h3>
                                                <p className="text-slate-500 max-w-xs mx-auto mt-2 italic font-medium">
                                                    Belum ada pesan baru dari pengunjung website saat ini.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <AdminPagination links={contacts?.links} />
                </div>
            </div>

            <DeleteConfirmModal
                show={isDeleteModalOpen}
                title="Hapus Pesan Kontak"
                message={`Apakah Anda yakin ingin menghapus pesan dari '${itemToDelete?.first_name} ${itemToDelete?.last_name}'?`}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
