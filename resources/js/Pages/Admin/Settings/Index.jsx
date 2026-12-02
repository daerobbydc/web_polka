import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';

function buildInitialState(settings) {
    const initialFormValues = {};
    const initialPreviews = {};
    const initialRemoveImages = {};

    (settings || []).forEach((setting) => {
        if (setting.type === 'boolean') {
            initialFormValues[setting.key] =
                setting.value === '1' || setting.value === 'true' || setting.value === 'yes';
        } else if (setting.type === 'image') {
            initialFormValues[setting.key] = '';
            initialPreviews[setting.key] =
                setting.image_url ||
                (setting.value
                    ? setting.value.startsWith('http')
                        ? setting.value
                        : `/storage/${setting.value}`
                    : '');
            initialRemoveImages[setting.key] = false;
        } else {
            initialFormValues[setting.key] = setting.value || '';
        }
    });

    return { initialFormValues, initialPreviews, initialRemoveImages };
}

export default function Index({ settings = [], currentGroup, groups = {} }) {
    const init = buildInitialState(settings);
    const [formValues, setFormValues] = useState(init.initialFormValues);
    const [imagePreviews, setImagePreviews] = useState(init.initialPreviews);
    const [imageFiles, setImageFiles] = useState({});
    const [removeImages, setRemoveImages] = useState(init.initialRemoveImages);
    const [isSaving, setIsSaving] = useState(false);
    const [isClearingCache, setIsClearingCache] = useState(false);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [settingToDelete, setSettingToDelete] = useState(null);

    useEffect(() => {
        const next = buildInitialState(settings);
        setFormValues(next.initialFormValues);
        setImagePreviews(next.initialPreviews);
        setImageFiles({});
        setRemoveImages(next.initialRemoveImages);
    }, [currentGroup, settings]);

    const handleFileChange = (e, key) => {
        const file = e.target.files[0];
        if (file) {
            setImageFiles((prev) => ({ ...prev, [key]: file }));
            const reader = new FileReader();
            reader.onload = (ev) => {
                setImagePreviews((prev) => ({ ...prev, [key]: ev.target.result }));
            };
            reader.readAsDataURL(file);
            setRemoveImages((prev) => ({ ...prev, [key]: false }));
        }
    };

    const submitAll = () => {
        setIsSaving(true);
        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('group', currentGroup);

        settings.forEach((setting) => {
            const key = setting.key;
            if (setting.type === 'boolean') {
                if (formValues[key]) {
                    formData.append(key, '1');
                }
            } else if (setting.type === 'image') {
                if (imageFiles[key]) {
                    formData.append(key, imageFiles[key]);
                }
                if (removeImages[key]) {
                    formData.append(`remove_image[${key}]`, '1');
                }
            } else {
                formData.append(
                    key,
                    formValues[key] !== null && formValues[key] !== undefined ? formValues[key] : ''
                );
            }
        });

        router.post('/admin/settings/update-all', formData, {
            forceFormData: true,
            onFinish: () => {
                setIsSaving(false);
            },
        });
    };

    const clearSystemCache = () => {
        setIsClearingCache(true);
        router.post('/admin/settings/clear-cache', {}, {
            preserveScroll: true,
            onFinish: () => setIsClearingCache(false),
        });
    };

    const confirmDelete = (setting) => {
        setSettingToDelete(setting);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        if (!settingToDelete) return;
        router.delete(`/admin/settings/${settingToDelete.id}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
                setSettingToDelete(null);
            },
        });
    };

    return (
        <AdminLayout title="Konfigurasi Sistem">
            <Head title="Konfigurasi Sistem - Politeknik Krakatau" />

            <div className="space-y-8 animate-fade-in">
                {/* Sticky Top Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Sistem</span>
                            <span className="text-slate-300 dark:text-slate-700">/</span>
                            <span className="text-slate-400">Konfigurasi</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight">
                            Pengaturan {groups[currentGroup] ?? 'Sistem'}
                        </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={clearSystemCache}
                            disabled={isClearingCache}
                            className="px-4 py-2.5 text-sm font-bold text-amber-700 dark:text-amber-300 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800/60 rounded-xl transition-all disabled:opacity-50 cursor-pointer"
                            title="Bersihkan cache aplikasi, config, route, dan view"
                        >
                            {isClearingCache ? 'Membersihkan...' : 'Bersihkan Cache'}
                        </button>

                        <Link
                            href="/admin/settings/create"
                            className="px-5 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            + Tambah Key
                        </Link>

                        <button
                            type="button"
                            onClick={submitAll}
                            disabled={isSaving}
                            className="relative px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden disabled:opacity-50 flex items-center gap-2"
                        >
                            {!isSaving ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                </svg>
                            )}
                            <span>{isSaving ? 'Menyimpan...' : 'Simpan Semua'}</span>
                        </button>
                    </div>
                </div>

                {/* Group Tabs Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                    {Object.entries(groups).map(([key, label]) => (
                        <Link
                            key={key}
                            href={`/admin/settings?group=${key}`}
                            className={`p-4 rounded-xl transition-all border-2 flex flex-col justify-center text-center ${
                                currentGroup === key
                                    ? 'bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/20 text-white'
                                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-300 dark:hover:border-blue-700'
                            }`}
                        >
                            <span className="block text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">{key}</span>
                            <span className="text-xs font-black uppercase tracking-wider leading-none">{label}</span>
                        </Link>
                    ))}
                </div>

                {/* Settings List Card */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    {settings.length === 0 ? (
                        <div className="p-20 text-center">
                            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight mb-2">Belum ada pengaturan</h4>
                            <p className="text-slate-400 text-sm max-w-sm mx-auto mb-6">
                                Grup "{groups[currentGroup]}" belum dikonfigurasi. Tambahkan key baru untuk memulai.
                            </p>
                            <Link
                                href="/admin/settings/create"
                                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all text-sm"
                            >
                                Tambah Key Baru
                            </Link>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                            {settings.map((setting) => (
                                <div
                                    key={setting.id}
                                    className="group p-6 md:p-8 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all"
                                >
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                        {/* Info Column */}
                                        <div className="lg:col-span-4">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[9px] font-black text-slate-500 uppercase tracking-wider">
                                                    {setting.type}
                                                </span>
                                                <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/40 rounded text-[9px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                                                    {setting.key}
                                                </span>
                                            </div>
                                            <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-[0.2em] mb-2 leading-relaxed">
                                                {setting.label}
                                            </h4>
                                            {setting.description && (
                                                <p className="text-xs text-slate-400 leading-relaxed italic pr-4">{setting.description}</p>
                                            )}

                                            <div className="mt-6 flex items-center gap-4 opacity-70 group-hover:opacity-100 transition-opacity">
                                                <Link
                                                    href={`/admin/settings/${setting.id}/edit`}
                                                    className="flex items-center text-[10px] font-black text-blue-500 hover:text-blue-600 uppercase tracking-widest"
                                                >
                                                    <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                    Edit Struktur
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => confirmDelete(setting)}
                                                    className="flex items-center text-[10px] font-black text-rose-500 hover:text-rose-600 uppercase tracking-widest"
                                                >
                                                    <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                    Hapus
                                                </button>
                                            </div>
                                        </div>

                                        {/* Input Area Column */}
                                        <div className="lg:col-span-8 flex flex-col justify-center">
                                            {setting.type === 'text' && (
                                                <input
                                                    type="text"
                                                    value={formValues[setting.key] ?? ''}
                                                    onChange={(e) =>
                                                        setFormValues((prev) => ({ ...prev, [setting.key]: e.target.value }))
                                                    }
                                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                                                />
                                            )}

                                            {setting.type === 'textarea' && (
                                                <textarea
                                                    rows={4}
                                                    value={formValues[setting.key] ?? ''}
                                                    onChange={(e) =>
                                                        setFormValues((prev) => ({ ...prev, [setting.key]: e.target.value }))
                                                    }
                                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                                                />
                                            )}

                                            {setting.type === 'number' && (
                                                <input
                                                    type="number"
                                                    step="any"
                                                    value={formValues[setting.key] ?? ''}
                                                    onChange={(e) =>
                                                        setFormValues((prev) => ({ ...prev, [setting.key]: e.target.value }))
                                                    }
                                                    className="w-48 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-center"
                                                />
                                            )}

                                            {setting.type === 'boolean' && (
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={Boolean(formValues[setting.key])}
                                                        onChange={(e) =>
                                                            setFormValues((prev) => ({
                                                                ...prev,
                                                                [setting.key]: e.target.checked,
                                                            }))
                                                        }
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-14 h-7 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600 shadow-inner" />
                                                    <span className="ml-4 text-[10px] font-black uppercase tracking-widest text-slate-400 peer-checked:text-blue-600 dark:peer-checked:text-blue-400 transition-colors">
                                                        {formValues[setting.key] ? 'Aktif' : 'Nonaktif'}
                                                    </span>
                                                </label>
                                            )}

                                            {setting.type === 'image' && (
                                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                                                    <div className="shrink-0 w-28 h-28 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden relative group/img">
                                                        {imagePreviews[setting.key] && !removeImages[setting.key] ? (
                                                            <img
                                                                src={imagePreviews[setting.key]}
                                                                className="w-full h-full object-contain p-2"
                                                            />
                                                        ) : (
                                                            <svg className="w-8 h-8 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                            </svg>
                                                        )}
                                                    </div>

                                                    <div className="space-y-3">
                                                        <input
                                                            id={`file-${setting.key}`}
                                                            type="file"
                                                            accept="image/*"
                                                            className="hidden"
                                                            onChange={(e) => handleFileChange(e, setting.key)}
                                                        />
                                                        <div className="flex items-center gap-3">
                                                            <label
                                                                htmlFor={`file-${setting.key}`}
                                                                className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
                                                            >
                                                                Pilih Gambar
                                                            </label>
                                                            {imagePreviews[setting.key] && (
                                                                <label className="flex items-center gap-2 cursor-pointer text-rose-500 hover:text-rose-600">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={Boolean(removeImages[setting.key])}
                                                                        onChange={(e) =>
                                                                            setRemoveImages((prev) => ({
                                                                                ...prev,
                                                                                [setting.key]: e.target.checked,
                                                                            }))
                                                                        }
                                                                        className="rounded border-slate-300 dark:border-slate-700 text-rose-500 focus:ring-rose-500"
                                                                    />
                                                                    <span className="text-[10px] font-black uppercase tracking-widest">Hapus</span>
                                                                </label>
                                                            )}
                                                        </div>
                                                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                                            Format: PNG, JPG, SVG • Maks. 2MB
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            <DeleteConfirmModal
                show={showDeleteModal}
                title="Hapus Key Konfigurasi"
                message={`Apakah Anda yakin ingin menghapus key '${settingToDelete?.key}'? Variabel ini tidak akan tersedia lagi untuk sistem.`}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
