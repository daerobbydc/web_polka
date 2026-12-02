import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ facility }) {
    const { data, setData, post, processing } = useForm({
        title: facility.title || '',
        description: facility.description || '',
        location_name: facility.location_name || '',
        latitude: facility.latitude || '',
        longitude: facility.longitude || '',
        sort_order: facility.sort_order || 0,
        features: Array.isArray(facility.features) ? facility.features.join(', ') : '',
        icon: facility.icon || 'fas fa-building',
        color: facility.color || '#3b82f6',
        bg_color: facility.bg_color || '#eff6ff',
        image: null,
        is_active: !!facility.is_active,
        _method: 'PUT',
    });

    const [imagePreview, setImagePreview] = useState(facility.image ? `/storage/${facility.image}` : null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e?.preventDefault();
        post(`/admin/facilities/${facility.id}`);
    };

    return (
        <AdminLayout title="Edit Fasilitas" subtitle="Perbarui data sarana & titik peta kampus">
            <Head title={`Edit Fasilitas - ${facility.title}`} />

            <div className="max-w-5xl mx-auto space-y-8 pb-20">
                <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <Link href="/admin/facilities" className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/40 rounded hover:underline">
                                Fasilitas
                            </Link>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Edit #{facility.id}</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight line-clamp-1">
                            Edit: {facility.title}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/facilities"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
                        >
                            Batalkan
                        </Link>
                        <button
                            type="button"
                            onClick={submit}
                            disabled={processing}
                            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-600/30 hover:scale-105 active:scale-95 disabled:opacity-75 flex items-center gap-2 text-sm"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                            {processing ? 'Menyimpan...' : 'Perbarui Fasilitas'}
                        </button>
                    </div>
                </div>

                <form
                    onSubmit={submit}
                    className="bg-white dark:bg-slate-900 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-white/5 space-y-6"
                >
                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                            Nama Gedung / Fasilitas
                        </label>
                        <input
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            type="text"
                            required
                            className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                            Deskripsi Fasilitas
                        </label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            rows={3}
                            required
                            className="w-full p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Nama Lokasi Area
                            </label>
                            <input
                                value={data.location_name}
                                onChange={(e) => setData('location_name', e.target.value)}
                                type="text"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Latitude Peta
                            </label>
                            <input
                                value={data.latitude}
                                onChange={(e) => setData('latitude', e.target.value)}
                                type="number"
                                step="any"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Longitude Peta
                            </label>
                            <input
                                value={data.longitude}
                                onChange={(e) => setData('longitude', e.target.value)}
                                type="number"
                                step="any"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Urutan Tampil
                            </label>
                            <input
                                value={data.sort_order}
                                onChange={(e) => setData('sort_order', e.target.value)}
                                type="number"
                                min="0"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Warna Marker
                            </label>
                            <input
                                value={data.color}
                                onChange={(e) => setData('color', e.target.value)}
                                type="color"
                                className="w-full h-11 p-1 bg-slate-50 rounded-xl cursor-pointer"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Warna Background Tag
                            </label>
                            <input
                                value={data.bg_color}
                                onChange={(e) => setData('bg_color', e.target.value)}
                                type="color"
                                className="w-full h-11 p-1 bg-slate-50 rounded-xl cursor-pointer"
                            />
                        </div>
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Foto Fasilitas</label>
                        <div className="w-full h-44 rounded-xl border-2 border-dashed border-slate-200 dark:border-white/10 flex flex-col items-center justify-center relative bg-slate-50 dark:bg-slate-800/30 overflow-hidden">
                            {imagePreview ? (
                                <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                            ) : (
                                <div className="text-center p-4">
                                    <svg className="w-8 h-8 text-slate-300 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                    </svg>
                                    <p className="text-xs font-bold text-slate-500">Pilih gambar fasilitas</p>
                                </div>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                        <div>
                            <span className="block font-bold text-sm text-slate-800 dark:text-white">Status Aktif</span>
                            <span className="text-xs text-slate-400">Tampilkan pada halaman dan peta kampus</span>
                        </div>
                        <input
                            type="checkbox"
                            checked={data.is_active}
                            onChange={(e) => setData('is_active', e.target.checked)}
                            className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                        />
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
