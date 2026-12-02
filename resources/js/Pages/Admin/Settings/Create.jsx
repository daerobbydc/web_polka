import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Create({ groups = [], types = [] }) {
    const { data, setData, post, processing, errors, transform } = useForm({
        key: '',
        label: '',
        type: 'text',
        group: groups?.[0] || 'general',
        custom_group: '',
        value: '',
        boolean_value: '0',
        description: '',
        sort_order: 0,
    });

    const [isCustomGroup, setIsCustomGroup] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        transform((formData) => ({
            ...formData,
            group: isCustomGroup && formData.custom_group ? formData.custom_group : formData.group,
        }));
        post('/admin/settings');
    };

    return (
        <AdminLayout title="Tambah Pengaturan">
            <Head title="Tambah Pengaturan - Politeknik Krakatau" />

            <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Pengaturan</span>
                            <span className="text-slate-300 dark:text-slate-700">/</span>
                            <span className="text-slate-400">Tambah Key</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Tambah Pengaturan Baru</h2>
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
                            {/* Key */}
                            <div>
                                <label htmlFor="key" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                    Key Konfigurasi <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    id="key"
                                    type="text"
                                    value={data.key}
                                    onChange={(e) => setData('key', e.target.value)}
                                    placeholder="e.g. site_tagline"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                    required
                                />
                                <p className="text-[10px] text-slate-400 mt-1">Gunakan format snake_case (huruf kecil dan garis bawah)</p>
                                {errors.key && <p className="text-xs text-rose-500 mt-1 font-bold">{errors.key}</p>}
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
                                    placeholder="e.g. Tagline Situs"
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
                                <div className="flex items-center justify-between mb-2">
                                    <label htmlFor="group" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Grup <span className="text-rose-500">*</span>
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setIsCustomGroup(!isCustomGroup)}
                                        className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                                    >
                                        {isCustomGroup ? 'Pilih Grup Ada' : '+ Grup Baru'}
                                    </button>
                                </div>

                                {isCustomGroup ? (
                                    <input
                                        type="text"
                                        value={data.custom_group}
                                        onChange={(e) => setData('custom_group', e.target.value)}
                                        placeholder="e.g. academic / payment"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                    />
                                ) : (
                                    <select
                                        id="group"
                                        value={data.group}
                                        onChange={(e) => setData('group', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                    >
                                        {groups.map((g) => (
                                            <option key={g} value={g}>
                                                {g.toUpperCase()}
                                            </option>
                                        ))}
                                    </select>
                                )}
                                {errors.group && <p className="text-xs text-rose-500 mt-1 font-bold">{errors.group}</p>}
                            </div>
                        </div>

                        {/* Value (Conditional by Type) */}
                        <div>
                            <label className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Nilai Awal</label>

                            {data.type === 'text' && (
                                <input
                                    type="text"
                                    value={data.value}
                                    onChange={(e) => setData('value', e.target.value)}
                                    placeholder="Nilai teks..."
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            )}

                            {data.type === 'textarea' && (
                                <textarea
                                    rows={4}
                                    value={data.value}
                                    onChange={(e) => setData('value', e.target.value)}
                                    placeholder="Nilai teks panjang..."
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            )}

                            {data.type === 'number' && (
                                <input
                                    type="number"
                                    step="any"
                                    value={data.value}
                                    onChange={(e) => setData('value', e.target.value)}
                                    placeholder="0"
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
                                <div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setData('value', e.target.files[0])}
                                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:uppercase file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 dark:file:bg-blue-900/30 dark:file:text-blue-400"
                                    />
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
                                placeholder="Deskripsikan fungsi pengaturan ini untuk memudahkan admin lain..."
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
                                {processing ? 'Menyimpan...' : 'Simpan Pengaturan'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
