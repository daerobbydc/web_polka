import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Create() {
    const [imagePreview, setImagePreview] = useState('');

    const { data, setData, post, processing, errors } = useForm({
        title: '',
        href: '',
        description: '',
        image: null,
        sort_order: 0,
        is_active: true,
    });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            const reader = new FileReader();
            reader.onload = (evt) => {
                setImagePreview(evt.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post('/admin/services');
    };

    return (
        <AdminLayout title="Tambah Layanan Baru">
            <Head title="Tambah Layanan - Politeknik Krakatau" />

            <div className="max-w-6xl mx-auto pb-20">
                {/* Sticky Top Header */}
                <div className="sticky-header flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Layanan</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Tambah Baru</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Tambah Layanan Kampus</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/services"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="submit"
                            form="serviceForm"
                            disabled={processing}
                            className="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden disabled:opacity-50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                            <span className="relative flex items-center gap-2 text-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                {processing ? 'Menyimpan...' : 'Simpan Layanan'}
                            </span>
                        </button>
                    </div>
                </div>

                <form id="serviceForm" onSubmit={submit} className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Column */}
                        <div className="lg:col-span-8 space-y-6">
                            {/* Detail Layanan */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="mb-6">
                                    <label htmlFor="title" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Layanan</label>
                                    <input
                                        type="text"
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white font-bold text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Contoh: Sistem Informasi Akademik"
                                        required
                                    />
                                    {errors.title && <p className="text-red-500 text-xs mt-2">{errors.title}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label htmlFor="href" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">URL / Link Tujuan</label>
                                        <input
                                            type="url"
                                            id="href"
                                            value={data.href}
                                            onChange={(e) => setData('href', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="https://sia.poltekkrakatau.ac.id"
                                        />
                                        {errors.href && <p className="text-red-500 text-xs mt-2">{errors.href}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="image" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Gambar Layanan</label>
                                        <input
                                            type="file"
                                            id="image"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-xs file:mr-4 file:py-1 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 dark:file:bg-blue-900/30 dark:file:text-blue-400"
                                            required
                                        />
                                        {errors.image && <p className="text-red-500 text-xs mt-2">{errors.image}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Keterangan Singkat</label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows={3}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Jelaskan kegunaan layanan ini..."
                                    />
                                    {errors.description && <p className="text-red-500 text-xs mt-2">{errors.description}</p>}
                                </div>
                            </div>

                            {/* Mockup Preview */}
                            <div className="bg-slate-100 dark:bg-slate-900/40 rounded-xl p-10 border border-slate-200 border-dashed dark:border-slate-700 flex flex-col items-center">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Preview Kartu Layanan</span>

                                <div className="w-64 p-6 rounded-xl shadow-xl transition-all duration-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 shadow-sm overflow-hidden bg-slate-100 dark:bg-slate-900">
                                        {imagePreview ? (
                                            <img src={imagePreview} className="w-full h-full object-cover" />
                                        ) : (
                                            <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        )}
                                    </div>
                                    <h4 className="font-bold text-slate-800 dark:text-white mb-1">{data.title || 'Judul Layanan'}</h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                                        {data.description || 'Deskripsi layanan akan muncul di sini untuk memberikan informasi ringkas.'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            {/* Status Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 text-center">
                                <label htmlFor="sort_order" className="block text-xs font-bold text-slate-400 uppercase mb-2">Urutan Tampil</label>
                                <input
                                    type="number"
                                    id="sort_order"
                                    value={data.sort_order}
                                    onChange={(e) => setData('sort_order', e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-center font-bold mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />

                                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Status Aktif</span>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600" />
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
