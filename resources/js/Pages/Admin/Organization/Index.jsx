import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminSearchBar from '@/Components/Admin/AdminSearchBar';
import QuickFilterTabs from '@/Components/Admin/QuickFilterTabs';
import StatusTogglePill from '@/Components/Admin/StatusTogglePill';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';

const LEVEL_OPTIONS = [
    { value: 1, label: 'Level 1 — Pimpinan Utama (Direktur)' },
    { value: 2, label: 'Level 2 — Wakil Direktur / Senat' },
    { value: 3, label: 'Level 3 — Kepala Bagian / Kaprodi' },
    { value: 4, label: 'Level 4 — Koordinator / Staf' },
];

const LEVEL_BADGE = {
    1: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    2: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
    3: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    4: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30',
};

export default function Index({ members = [], filters = {} }) {
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [photoPreview, setPhotoPreview] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        name: '',
        position: '',
        unit: '',
        level: 1,
        line_type: 'command',
        photo: null,
        bio: '',
        sort_order: 0,
        is_active: true,
        _method: 'POST',
    });

    const openCreateModal = () => {
        setEditingItem(null);
        reset();
        setData({
            name: '',
            position: '',
            unit: '',
            level: 1,
            line_type: 'command',
            photo: null,
            bio: '',
            sort_order: 0,
            is_active: true,
            _method: 'POST',
        });
        setPhotoPreview(null);
        setShowFormModal(true);
    };

    const openEditModal = (item) => {
        setEditingItem(item);
        setData({
            name: item.name || '',
            position: item.position || '',
            unit: item.unit || '',
            level: item.level || 1,
            line_type: item.line_type || 'command',
            photo: null,
            bio: item.bio || '',
            sort_order: item.sort_order ?? 0,
            is_active: Boolean(item.is_active),
            _method: 'PUT',
        });
        setPhotoPreview(item.photo ? `/storage/${item.photo}` : null);
        setShowFormModal(true);
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('photo', file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingItem ? `/admin/struktur-organisasi/${editingItem.id}` : '/admin/struktur-organisasi';
        post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setShowFormModal(false);
                reset();
            },
        });
    };

    const confirmDelete = (item) => {
        setDeleteTarget(item);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/admin/struktur-organisasi/${deleteTarget.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setShowDeleteModal(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Struktur Organisasi" subtitle="Kelola bagan jabatan, pimpinan, dan unit kerja kampus">
            <Head title="Kelola Struktur Organisasi - Politeknik Krakatau" />

            <div className="space-y-6">
                {/* Royal Navy Hero Header */}
                <div className="bg-gradient-to-r from-[#061844] via-[#0a2563] to-[#1e3a8a] rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-xl bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-400/30 mb-2">
                            Tata Pamong &amp; Organisasi
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Struktur Organisasi</h2>
                        <p className="text-sm text-blue-100/80 mt-1">
                            Atur susunan jabatan mulai dari Direktur, Wakil Direktur, Kepala Bagian/Kaprodi, hingga Koordinator.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-[#061844] font-bold text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all active:scale-95 self-start md:self-auto cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                        </svg>
                        <span>Tambah Pejabat / Anggota</span>
                    </button>
                </div>

                {/* Filter & Live Search Toolbar */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/5 rounded-xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <QuickFilterTabs
                        endpoint="/admin/struktur-organisasi"
                        paramName="level"
                        activeValue={filters?.level}
                        extraParams={filters?.search ? { search: filters.search } : {}}
                        options={[
                            { value: '', label: 'Semua Level' },
                            { value: '1', label: 'Level 1 (Pimpinan)' },
                            { value: '2', label: 'Level 2 (Wadir)' },
                            { value: '3', label: 'Level 3 (Kabag/Kaprodi)' },
                            { value: '4', label: 'Level 4 (Staf)' },
                        ]}
                    />
                    <AdminSearchBar
                        endpoint="/admin/struktur-organisasi"
                        initialSearch={filters?.search}
                        extraParams={filters?.level ? { level: filters.level } : {}}
                        placeholder="Cari nama, jabatan, atau unit..."
                    />
                </div>

                {/* Members Table */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-white/5 rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Pejabat &amp; Foto</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Jabatan &amp; Unit</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Level Bagan</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-center">Urutan</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {members.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-slate-400 text-sm">
                                            Belum ada data struktur organisasi. Klik &quot;Tambah Pejabat / Anggota&quot; untuk mulai mengisi bagan.
                                        </td>
                                    </tr>
                                ) : (
                                    members.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3.5">
                                                    <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0 flex items-center justify-center">
                                                        {item.photo ? (
                                                            <img src={`/storage/${item.photo}`} alt={item.name} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <span className="text-lg">👤</span>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <div className="font-bold text-slate-900 dark:text-white">{item.name}</div>
                                                        {item.bio && (
                                                            <div className="text-xs text-slate-400 line-clamp-1 max-w-xs">{item.bio}</div>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-bold text-slate-800 dark:text-slate-200">{item.position}</div>
                                                {item.unit && <div className="text-xs text-slate-500 dark:text-slate-400">{item.unit}</div>}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1">
                                                    <span className={`inline-block w-max px-2.5 py-0.5 rounded-xl border text-xs font-bold ${LEVEL_BADGE[item.level] || LEVEL_BADGE[4]}`}>
                                                        Level {item.level}
                                                    </span>
                                                    <span className={`text-[10px] font-bold ${item.line_type === 'coordination' ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500 dark:text-slate-400'}`}>
                                                        {item.line_type === 'coordination' ? '- - - Garis Koordinasi' : '━━ Garis Komando'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center text-xs font-bold text-slate-500">#{item.sort_order ?? 0}</td>
                                            <td className="px-6 py-4">
                                                <StatusTogglePill
                                                    active={Boolean(item.is_active)}
                                                    endpoint={`/admin/struktur-organisasi/${item.id}/toggle-status`}
                                                    activeLabel="Aktif"
                                                    inactiveLabel="Nonaktif"
                                                />
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEditModal(item)}
                                                        className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-blue-50 dark:bg-slate-800 dark:hover:bg-blue-900/40 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors cursor-pointer"
                                                        title="Edit"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => confirmDelete(item)}
                                                        className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-rose-50 dark:bg-slate-800 dark:hover:bg-rose-900/40 text-slate-600 dark:text-slate-300 hover:text-rose-600 transition-colors cursor-pointer"
                                                        title="Hapus"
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
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showFormModal && (
                <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4" onClick={() => setShowFormModal(false)}>
                    <div
                        className="w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 bg-gradient-to-r from-[#061844] to-[#0a2563] text-white flex items-center justify-between">
                            <h3 className="text-base font-black">
                                {editingItem ? 'Edit Anggota Struktur Organisasi' : 'Tambah Anggota Struktur Organisasi'}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowFormModal(false)}
                                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                            <div className="flex items-center gap-4">
                                <div className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 overflow-hidden flex items-center justify-center shrink-0">
                                    {photoPreview ? (
                                        <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-2xl opacity-40">👤</span>
                                    )}
                                </div>
                                <div>
                                    <label className="inline-block px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer transition-colors">
                                        {photoPreview ? 'Ganti Foto' : 'Upload Foto'}
                                        <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                                    </label>
                                    <p className="text-[11px] text-slate-400 mt-1">Format JPG/PNG/WebP maks. 2MB.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Nama Lengkap &amp; Gelar *</label>
                                    <input
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Dr. Budi Santoso, M.T."
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white outline-none focus:border-blue-600"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Jabatan *</label>
                                    <input
                                        type="text"
                                        required
                                        value={data.position}
                                        onChange={(e) => setData('position', e.target.value)}
                                        placeholder="Direktur / Wakil Direktur I"
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white outline-none focus:border-blue-600"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Level Hierarki Bagan *</label>
                                    <select
                                        value={data.level}
                                        onChange={(e) => setData('level', Number(e.target.value))}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white outline-none focus:border-blue-600"
                                    >
                                        {LEVEL_OPTIONS.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Urutan</label>
                                    <input
                                        type="number"
                                        min={0}
                                        value={data.sort_order}
                                        onChange={(e) => setData('sort_order', Number(e.target.value))}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white outline-none focus:border-blue-600"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Unit / Divisi (Opsional)</label>
                                    <input
                                        type="text"
                                        value={data.unit}
                                        onChange={(e) => setData('unit', e.target.value)}
                                        placeholder="Contoh: Bidang Akademik / Prodi TI"
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white outline-none focus:border-blue-600"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Tipe Garis Hubungan</label>
                                    <select
                                        value={data.line_type || 'command'}
                                        onChange={(e) => setData('line_type', e.target.value)}
                                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white outline-none focus:border-blue-600"
                                    >
                                        <option value="command">━━ Garis Komando (Struktural)</option>
                                        <option value="coordination">- - - Garis Koordinasi (Fungsional)</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Keterangan / Tugas Singkat</label>
                                <textarea
                                    rows={3}
                                    value={data.bio}
                                    onChange={(e) => setData('bio', e.target.value)}
                                    placeholder="Deskripsi singkat tanggung jawab atau profil..."
                                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white outline-none focus:border-blue-600"
                                />
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_active}
                                        onChange={(e) => setData('is_active', e.target.checked)}
                                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span>Tampilkan di Halaman Publik</span>
                                </label>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setShowFormModal(false)}
                                        className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-[#061844] text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer disabled:opacity-50"
                                    >
                                        {processing ? 'Menyimpan...' : editingItem ? 'Simpan Perubahan' : 'Simpan Anggota'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <DeleteConfirmModal
                show={showDeleteModal}
                title="Hapus Anggota Struktur?"
                message={`Apakah Anda yakin ingin menghapus '${deleteTarget?.name}' dari struktur organisasi?`}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
