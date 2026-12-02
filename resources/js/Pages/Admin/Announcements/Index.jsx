import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';
import AdminSearchBar from '@/Components/Admin/AdminSearchBar';
import BulkActionBar from '@/Components/Admin/BulkActionBar';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';
import QuickFilterTabs from '@/Components/Admin/QuickFilterTabs';
import QuickViewDrawer from '@/Components/Admin/QuickViewDrawer';
import StatusTogglePill from '@/Components/Admin/StatusTogglePill';

export default function Index({ announcements = { data: [] }, filters = {} }) {
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [previewItem, setPreviewItem] = useState(null);
    const [selectedIds, setSelectedIds] = useState([]);

    const rows = announcements.data || [];
    const allSelected = rows.length > 0 && selectedIds.length === rows.length;

    const toggleSelectAll = () => {
        setSelectedIds(allSelected ? [] : rows.map((r) => r.id));
    };

    const toggleSelect = (id) => {
        setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    };

    const runBulkAction = (action) => {
        if (selectedIds.length === 0) return;
        if (action === 'delete' && !window.confirm(`Hapus ${selectedIds.length} pengumuman terpilih?`)) return;
        router.post('/admin/announcements/bulk-action', { ids: selectedIds, action }, {
            preserveScroll: true,
            onSuccess: () => setSelectedIds([]),
        });
    };

    const confirmDelete = (item) => {
        setDeleteTarget(item);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/admin/announcements/${deleteTarget.id}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
                setDeleteTarget(null);
            },
        });
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    return (
        <AdminLayout title="Pengumuman Kampus" subtitle="Kelola surat edaran, warta akademik, dan info penting">
            <Head title="Manajemen Pengumuman - Politeknik Krakatau" />

            <div className="space-y-6">
                {/* Royal Navy Hero Header */}
                <div className="bg-gradient-to-r from-[#061844] via-[#0a2563] to-[#1e3a8a] rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-xl bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-400/30 mb-2">
                            Informasi Resmi
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Pengumuman Kampus</h2>
                        <p className="text-sm text-blue-100/80 mt-1">
                            Daftar edaran resmi dan pengumuman untuk civitas akademika.
                        </p>
                    </div>
                    <Link
                        href="/admin/announcements/create"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-[#061844] font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all active:scale-95 self-start md:self-auto"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                        </svg>
                        Tambah Pengumuman
                    </Link>
                </div>

                {/* Interactive Filter & Live Search Toolbar */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/5 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <QuickFilterTabs
                        endpoint="/admin/announcements"
                        activeValue={filters?.status}
                        extraParams={filters?.search ? { search: filters.search } : {}}
                        options={[
                            { value: '', label: 'Semua' },
                            { value: 'published', label: 'Published' },
                            { value: 'draft', label: 'Draft' },
                        ]}
                    />
                    <AdminSearchBar
                        endpoint="/admin/announcements"
                        initialSearch={filters?.search}
                        extraParams={filters?.status ? { status: filters.status } : {}}
                        placeholder="Ketik judul atau isi pengumuman..."
                    />
                </div>

                <BulkActionBar
                    selectedCount={selectedIds.length}
                    onClear={() => setSelectedIds([])}
                    actions={[
                        {
                            key: 'publish',
                            label: 'Publikasikan',
                            onClick: () => runBulkAction('publish'),
                            className: 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-white cursor-pointer',
                        },
                        {
                            key: 'draft',
                            label: 'Jadikan Draft',
                            onClick: () => runBulkAction('draft'),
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

                {/* Table Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/5 rounded-xl shadow-sm overflow-hidden">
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
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Judul Pengumuman</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Author</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Tanggal</th>
                                    <th className="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {(!announcements.data || announcements.data.length === 0) && (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-12 text-center text-slate-400 text-sm">
                                            Belum ada pengumuman yang dibuat.
                                        </td>
                                    </tr>
                                )}
                                {announcements.data?.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="pl-6 pr-2 py-4">
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(item.id)}
                                                onChange={() => toggleSelect(item.id)}
                                                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 shrink-0">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                                                        />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <span className="font-bold text-slate-900 dark:text-white line-clamp-1">{item.title}</span>
                                                    <span className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                                                        {item.content ? item.content.replace(/<[^>]*>?/gm, '').substring(0, 80) : ''}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusTogglePill
                                                active={Boolean(item.is_published)}
                                                endpoint={`/admin/announcements/${item.id}/toggle-status`}
                                                activeLabel="Published"
                                                inactiveLabel="Draft"
                                            />
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                                            {item.user ? item.user.name : 'Admin'}
                                        </td>
                                        <td className="px-6 py-4 text-xs font-semibold text-slate-400">
                                            {formatDate(item.published_at || item.created_at)}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setPreviewItem(item)}
                                                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-amber-50 dark:bg-slate-800 dark:hover:bg-amber-900/30 text-slate-600 dark:text-slate-300 hover:text-amber-600 transition-colors cursor-pointer"
                                                    title="Pratinjau Cepat"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                </button>
                                                <Link
                                                    href={`/admin/announcements/${item.id}/edit`}
                                                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-900/40 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors"
                                                    title="Edit Pengumuman"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                                                        />
                                                    </svg>
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => confirmDelete(item)}
                                                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-rose-50 dark:bg-slate-800 dark:hover:bg-rose-900/40 text-slate-600 dark:text-slate-300 hover:text-rose-600 transition-colors"
                                                    title="Hapus Pengumuman"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                        />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {announcements.links && (
                        <div className="p-4 border-t border-slate-100 dark:border-white/5">
                            <AdminPagination links={announcements.links} />
                        </div>
                    )}
                </div>
            </div>

            <QuickViewDrawer
                open={Boolean(previewItem)}
                onClose={() => setPreviewItem(null)}
                title={previewItem?.title}
                subtitle={`Oleh ${previewItem?.user?.name || 'Admin'} • ${formatDate(previewItem?.published_at || previewItem?.created_at)}`}
                badge={previewItem?.is_published ? 'Published' : 'Draft'}
                contentHtml={previewItem?.content}
                editHref={previewItem ? `/admin/announcements/${previewItem.id}/edit` : null}
            />

            <DeleteConfirmModal
                show={showDeleteModal}
                title="Hapus Pengumuman?"
                message={`Apakah Anda yakin ingin menghapus pengumuman '${deleteTarget?.title}'? Data yang dihapus tidak dapat dipulihkan.`}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
