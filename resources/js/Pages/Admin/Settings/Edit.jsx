import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ setting, groups = [], types = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        label: setting.label,
        type: setting.type,
        group: setting.group,
        value: setting.type === 'image' ? null : setting.value,
        boolean_value: setting.value === '1' || setting.value === 'true' ? '1' : '0',
        description: setting.description || '',
        sort_order: setting.sort_order || 0,
        remove_image: false,
    });

    const [photoPreview, setPhotoPreview] = useState(
        setting.type === 'image' && setting.value
            ? setting.value.startsWith('http')
                ? setting.value
                : `/storage/${setting.value}`
            : null
    );

    const handleFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData((prev) => ({ ...prev, value: file, remove_image: false }));
            const reader = new FileReader();
            reader.onload = (ev) => {
                setPhotoPreview(ev.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(`/admin/settings/${setting.id}`, {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout title="Edit Pengaturan">
            <Head title="Edit Pengaturan - Politeknik Krakatau" />

            <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Pengaturan</span>
                            <span className="text-slate-300 dark:text-slate-700">/</span>
                            <span className="text-slate-400">Edit Struktur</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Edit Struktur Pengaturan</h2>
                    </div>

                    <Link
                        href="/admin/settings"
                        className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                    >
                        Kembali
                    </Link>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Key (Read Only) */}
                            <div>
                                <label className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                    Key Konfigurasi (Tetap)
                                </label>
                                <input
                                    type="text"
                                    value={setting.key}
                                    disabled
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm font-mono cursor-not-allowed"
                                />
                                <p className="text-[10px] text-slate-400 mt-1">Key sistem tidak dapat diubah setelah dibuat.</p>
                            </div>

                            {/* Label */}
                            <div>
                                <label htmlFor="label" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                    Label Tampilan <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    id="label"
                                    type="text"
                                    value={data.label}
                                    onChange={(e) => setData('label', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                    required
                                />
                                {errors.label && <p className="text-xs text-rose-500 mt-1 font-bold">{errors.label}</p>}
                            </div>

                            {/* Type */}
                            <div>
                                <label htmlFor="type" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                    Tipe Data <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    id="type"
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                    required
                                >
                                    {types.map((t) => (
                                        <option key={t} value={t}>
                                            {t.toUpperCase()}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Group */}
                            <div>
                                <label htmlFor="group" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                    Grup <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    id="group"
                                    value={data.group}
                                    onChange={(e) => setData('group', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                    required
                                >
                                    {groups.map((g) => (
                                        <option key={g} value={g}>
                                            {g.toUpperCase()}
                                        </option>
                                    ))}
                                </select>
                                {errors.group && <p className="text-xs text-rose-500 mt-1 font-bold">{errors.group}</p>}
                            </div>
                        </div>

                        {/* Value Field based on Type */}
                        <div>
                            <label className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Nilai</label>

                            {data.type === 'text' && (
                                <input
                                    type="text"
                                    value={data.value || ''}
                                    onChange={(e) => setData('value', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            )}

                            {data.type === 'textarea' && (
                                <textarea
                                    rows={4}
                                    value={data.value || ''}
                                    onChange={(e) => setData('value', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            )}

                            {data.type === 'number' && (
                                <input
                                    type="number"
                                    step="any"
                                    value={data.value || ''}
                                    onChange={(e) => setData('value', e.target.value)}
                                    className="w-48 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                />
                            )}

                            {data.type === 'boolean' && (
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.boolean_value === '1'}
                                        onChange={(e) => setData('boolean_value', e.target.checked ? '1' : '0')}
                                        className="sr-only peer"
                                    />
                                    <div className="w-14 h-7 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600 shadow-inner" />
                                    <span className="ml-4 text-xs font-black uppercase text-slate-500">
                                        {data.boolean_value === '1' ? 'Enabled' : 'Disabled'}
                                    </span>
                                </label>
                            )}

                            {data.type === 'image' && (
                                <div className="flex items-center gap-6">
                                    <div className="shrink-0 w-24 h-24 rounded-xl bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden">
                                        {photoPreview && !data.remove_image ? (
                                            <img src={photoPreview} className="w-full h-full object-contain p-2" />
                                        ) : (
                                            <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        )}
                                    </div>
                                    <div className="space-y-3">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFile}
                                            className="text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:uppercase file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 dark:file:bg-blue-900/30 dark:file:text-blue-400"
                                        />
                                        {photoPreview && (
                                            <label className="flex items-center gap-2 cursor-pointer text-rose-500">
                                                <input
                                                    type="checkbox"
                                                    checked={data.remove_image}
                                                    onChange={(e) => setData('remove_image', e.target.checked)}
                                                    className="rounded border-slate-300"
                                                />
                                                <span className="text-xs font-bold">Hapus gambar saat disimpan</span>
                                            </label>
                                        )}
                                    </div>
                                </div>
                            )}
                            {errors.value && <p className="text-xs text-rose-500 mt-1 font-bold">{errors.value}</p>}
                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Deskripsi / Petunjuk</label>
                            <textarea
                                id="description"
                                rows={3}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Sort Order */}
                        <div>
                            <label htmlFor="sort_order" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Urutan Tampilan</label>
                            <input
                                id="sort_order"
                                type="number"
                                value={data.sort_order}
                                onChange={(e) => setData('sort_order', e.target.value)}
                                className="w-32 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                            />
                        </div>

                        {/* Actions */}
                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-4">
                            <Link
                                href="/admin/settings"
                                className="px-6 py-3 text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                            >
                                Batalkan
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-50"
                            >
                                {processing ? 'Menyimpan...' : 'Perbarui Pengaturan'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
