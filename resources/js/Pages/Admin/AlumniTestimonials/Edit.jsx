import { useRef, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ testimonial }) {
    const [photoPreview, setPhotoPreview] = useState(testimonial.photo ? `/storage/${testimonial.photo}` : '');
    const photoInput = useRef(null);

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: testimonial.name || '',
        program: testimonial.program || '',
        graduation_year: testimonial.graduation_year || new Date().getFullYear(),
        message: testimonial.message || '',
        photo: null,
        is_active: Boolean(testimonial.is_active),
    });

    function handlePhotoChange(e) {
        const file = e.target.files[0];
        if (file) {
            setData('photo', file);
            const reader = new FileReader();
            reader.onload = (evt) => {
                setPhotoPreview(evt.target.result);
            };
            reader.readAsDataURL(file);
        }
    }

    function submit(e) {
        e.preventDefault();
        post(`/admin/alumni-testimonials/${testimonial.id}`);
    }

    return (
        <AdminLayout title="Edit Testimoni Alumni">
            <Head title={`Edit Testimoni - ${testimonial.name}`} />

            <div className="max-w-6xl mx-auto pb-20">
                {/* Sticky Top Header */}
                <div className="sticky-header flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Kemahasiswaan</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Sunting Testimoni</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">
                            Sunting: {testimonial.name}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/alumni-testimonials"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="submit"
                            form="testimonialForm"
                            disabled={processing}
                            className="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden disabled:opacity-50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                            <span className="relative flex items-center gap-2 text-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="3"
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                    />
                                </svg>
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </span>
                        </button>
                    </div>
                </div>

                <form id="testimonialForm" onSubmit={submit} className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Column */}
                        <div className="lg:col-span-8 space-y-6">
                            {/* Profile Info */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                            Nama Alumni
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white font-bold text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.name && <p className="text-red-500 text-xs mt-2">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="program" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                            Program Studi
                                        </label>
                                        <input
                                            type="text"
                                            id="program"
                                            value={data.program}
                                            onChange={(e) => setData('program', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.program && <p className="text-red-500 text-xs mt-2">{errors.program}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="graduation_year" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                            Tahun Lulus
                                        </label>
                                        <input
                                            type="number"
                                            id="graduation_year"
                                            value={data.graduation_year}
                                            onChange={(e) => setData('graduation_year', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-center font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.graduation_year && <p className="text-red-500 text-xs mt-2">{errors.graduation_year}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Testimonial Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V13H11.017V10C11.017 7.23858 13.2556 5 16.017 5H19.017C20.1216 5 21.017 5.89543 21.017 7V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H7.017C5.91243 8 5.017 8.89543 5.017 10V13H2.017V10C2.017 7.23858 4.25558 5 7.017 5H10.017C11.1216 5 12.017 5.89543 12.017 7V15C12.017 18.3137 9.33071 21 6.01701 21H5.017Z" />
                                    </svg>
                                </div>

                                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">
                                    Pesan Testimoni
                                </label>
                                <textarea
                                    id="message"
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    rows="8"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed relative z-10"
                                    required
                                ></textarea>
                                {errors.message && <p className="text-red-500 text-xs mt-2">{errors.message}</p>}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            {/* Photo */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-4">Foto Alumni</h3>

                                <div className="space-y-4">
                                    <input type="file" ref={photoInput} className="hidden" accept="image/*" onChange={handlePhotoChange} />

                                    <div className="relative w-full aspect-square group">
                                        {!photoPreview ? (
                                            <div
                                                onClick={() => photoInput.current?.click()}
                                                className="w-full h-full rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-all"
                                            >
                                                <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                                </svg>
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Pilih Foto</span>
                                            </div>
                                        ) : (
                                            <div className="w-full h-full rounded-xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl relative">
                                                <img src={photoPreview} className="w-full h-full object-cover" alt="Preview" />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <button
                                                        type="button"
                                                        onClick={() => photoInput.current?.click()}
                                                        className="bg-white text-slate-800 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm"
                                                    >
                                                        Ubah
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-[10px] text-slate-400 text-center italic leading-relaxed">
                                        Format: JPG, PNG • Maks 2MB
                                        <br />
                                        Gunakan rasio 1:1
                                    </p>
                                    {errors.photo && <p className="text-red-500 text-xs mt-1 text-center">{errors.photo}</p>}
                                </div>
                            </div>

                            {/* Status */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-6">Administrasi</h3>

                                <div className="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                                    <div>
                                        <span className="block font-semibold text-emerald-900 dark:text-emerald-400 text-sm">Status</span>
                                        <span className="text-xs text-emerald-600 font-black uppercase tracking-widest">
                                            {data.is_active ? 'PUBLISHED' : 'HIDDEN'}
                                        </span>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500"></div>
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
