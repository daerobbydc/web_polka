import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';

export default function Index({ backups = [] }) {
    const [isBackingUpDb, setIsBackingUpDb] = useState(false);
    const [isBackingUpStorage, setIsBackingUpStorage] = useState(false);

    const createDbBackup = () => {
        setIsBackingUpDb(true);
        router.post(
            '/admin/backups/database',
            {},
            {
                preserveScroll: true,
                onFinish: () => {
                    setIsBackingUpDb(false);
                },
            }
        );
    };

    const createStorageBackup = () => {
        setIsBackingUpStorage(true);
        router.post(
            '/admin/backups/storage',
            {},
            {
                preserveScroll: true,
                onFinish: () => {
                    setIsBackingUpStorage(false);
                },
            }
        );
    };

    // Upload modal
    const [showUploadModal, setShowUploadModal] = useState(false);
    const uploadForm = useForm({
        backup_file: null,
    });

    const handleUpload = (e) => {
        e.preventDefault();
        uploadForm.post('/admin/backups/upload', {
            onSuccess: () => {
                setShowUploadModal(false);
                uploadForm.reset();
            },
        });
    };

    // Restore confirmation
    const [showRestoreModal, setShowRestoreModal] = useState(false);
    const [backupToRestore, setBackupToRestore] = useState(null);
    const [isRestoring, setIsRestoring] = useState(false);

    const confirmRestore = (backup) => {
        setBackupToRestore(backup);
        setShowRestoreModal(true);
    };

    const handleRestore = () => {
        if (!backupToRestore) return;
        setIsRestoring(true);
        router.post(
            `/admin/backups/restore/${backupToRestore.name}`,
            {},
            {
                onFinish: () => {
                    setIsRestoring(false);
                    setShowRestoreModal(false);
                    setBackupToRestore(null);
                },
            }
        );
    };

    // Delete confirmation
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [backupToDelete, setBackupToDelete] = useState(null);

    const confirmDelete = (backup) => {
        setBackupToDelete(backup);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        if (!backupToDelete) return;
        router.delete(`/admin/backups/${backupToDelete.name}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
                setBackupToDelete(null);
            },
        });
    };

    return (
        <AdminLayout title="Pusat Backup">
            <Head title="Pusat Backup - Politeknik Krakatau" />

            <div className="space-y-8 animate-fade-in">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Sistem</span>
                            <span className="text-slate-300 dark:text-slate-700">/</span>
                            <span className="text-slate-400">Pencadangan</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight">Pusat Backup</h2>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                            Amankan data dan berkas website Politeknik Krakatau secara berkala.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowUploadModal(true)}
                        className="px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2 self-start md:self-auto text-sm"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4-4m4 4v12"
                            />
                        </svg>
                        Unggah File Backup
                    </button>
                </div>

                {/* Action Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Database Backup */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center group">
                        <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-5 group-hover:scale-110 transition-transform">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg font-black text-slate-800 dark:text-white mb-2">Backup Database</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 max-w-sm">
                            Ekspor seluruh struktur dan data tabel (berita, pengumuman, user, pengaturan) ke dalam arsip SQL.
                        </p>
                        <button
                            type="button"
                            onClick={createDbBackup}
                            disabled={isBackingUpDb}
                            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 flex items-center gap-2 text-sm disabled:opacity-50"
                        >
                            {!isBackingUpDb ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                                </svg>
                            )}
                            <span>{isBackingUpDb ? 'Mencadangkan DB...' : 'Mulai Backup SQL'}</span>
                        </button>
                    </div>

                    {/* Files Storage Backup */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center group">
                        <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg font-black text-slate-800 dark:text-white mb-2">Backup File Storage</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 max-w-sm">
                            Kompresi seluruh berkas media upload (gambar berita, modul unduhan, banner) ke dalam file ZIP.
                        </p>
                        <button
                            type="button"
                            onClick={createStorageBackup}
                            disabled={isBackingUpStorage}
                            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/20 active:scale-95 flex items-center gap-2 text-sm disabled:opacity-50"
                        >
                            {!isBackingUpStorage ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                                </svg>
                            )}
                            <span>{isBackingUpStorage ? 'Mengompresi ZIP...' : 'Mulai Backup ZIP'}</span>
                        </button>
                    </div>
                </div>

                {/* Backup List Card */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <h3 className="font-bold text-slate-800 dark:text-white">Daftar Backup Tersedia</h3>
                        <span className="text-xs font-bold text-slate-400">{backups.length} Arsip Tersimpan</span>
                    </div>

                    {backups.length === 0 ? (
                        <div className="p-16 text-center text-slate-400">
                            <svg className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                    d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                                />
                            </svg>
                            <p className="font-bold">Belum ada file backup yang dibuat.</p>
                            <p className="text-xs text-slate-400 mt-1">Klik salah satu tombol di atas untuk membuat cadangan pertama Anda.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-400">
                                        <th className="px-6 py-4">Nama Arsip</th>
                                        <th className="px-6 py-4">Tipe</th>
                                        <th className="px-6 py-4">Ukuran</th>
                                        <th className="px-6 py-4">Tanggal Dibuat</th>
                                        <th className="px-6 py-4 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {backups.map((backup) => (
                                        <tr key={backup.name} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 font-mono text-xs">
                                                        {backup.name.endsWith('.sql') ? 'SQL' : 'ZIP'}
                                                    </div>
                                                    <div>
                                                        <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                                                            {backup.name}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                                        backup.type === 'Database'
                                                            ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                                            : 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                                    }`}
                                                >
                                                    {backup.type}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-bold text-slate-600 dark:text-slate-300">
                                                {backup.size} MB
                                            </td>
                                            <td className="px-6 py-4 text-xs text-slate-500">{backup.date}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <a
                                                        href={`/admin/backups/download/${backup.name}`}
                                                        className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-all"
                                                        title="Unduh Arsip"
                                                    >
                                                        Unduh
                                                    </a>

                                                    {backup.name.endsWith('.sql') && (
                                                        <button
                                                            type="button"
                                                            onClick={() => confirmRestore(backup)}
                                                            className="px-3 py-1.5 bg-amber-50 dark:bg-amber-900/30 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-600 dark:text-amber-400 rounded-xl text-xs font-bold transition-all"
                                                            title="Pulihkan Database"
                                                        >
                                                            Restore
                                                        </button>
                                                    )}

                                                    <button
                                                        type="button"
                                                        onClick={() => confirmDelete(backup)}
                                                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-xl transition-colors"
                                                        title="Hapus Backup"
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
                    )}
                </div>
            </div>

            {/* Upload Backup Modal */}
            {showUploadModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-slate-900 rounded-xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                            <h3 className="text-lg font-black text-slate-800 dark:text-white">Unggah Arsip Backup</h3>
                            <button
                                type="button"
                                onClick={() => setShowUploadModal(false)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleUpload} className="space-y-4">
                            <div>
                                <label className="block text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
                                    Pilih Berkas (.sql atau .zip)
                                </label>
                                <input
                                    type="file"
                                    accept=".sql,.zip"
                                    onChange={(e) => uploadForm.setData('backup_file', e.target.files[0])}
                                    required
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:uppercase file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 dark:file:bg-blue-900/30 dark:file:text-blue-400"
                                />
                                {uploadForm.errors.backup_file && (
                                    <p className="text-xs text-rose-500 mt-1 font-bold">{uploadForm.errors.backup_file}</p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setShowUploadModal(false)}
                                    className="px-5 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={uploadForm.processing || !uploadForm.data.backup_file}
                                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-md shadow-blue-500/20 disabled:opacity-50 text-sm"
                                >
                                    {uploadForm.processing ? 'Mengunggah...' : 'Unggah'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Restore Confirmation Modal */}
            {showRestoreModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white dark:bg-slate-900 rounded-xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-900/30 text-amber-600 flex items-center justify-center mx-auto">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-lg font-black text-slate-800 dark:text-white text-center">Pulihkan Database?</h3>
                        <p className="text-xs text-slate-500 text-center leading-relaxed">
                            Tindakan ini akan menimpa seluruh data tabel yang ada saat ini dengan data dari file{' '}
                            <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{backupToRestore?.name}</span>.
                            Tindakan ini tidak dapat dibatalkan.
                        </p>
                        <div className="flex gap-3 pt-3">
                            <button
                                type="button"
                                onClick={() => setShowRestoreModal(false)}
                                className="flex-1 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={handleRestore}
                                disabled={isRestoring}
                                className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-all shadow-md shadow-amber-500/20 text-sm disabled:opacity-50"
                            >
                                {isRestoring ? 'Memulihkan...' : 'Ya, Pulihkan'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <DeleteConfirmModal
                show={showDeleteModal}
                title="Hapus File Backup"
                message={`Apakah Anda yakin ingin menghapus file cadangan '${backupToDelete?.name}' secara permanen?`}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
