import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import RichEditor from '@/Components/Admin/RichEditor';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        excerpt: '',
        content: '',
        image: null,
        is_published: true,
        published_at: new Date().toISOString().slice(0, 10),
    });

    const [imagePreview, setImagePreview] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const clearImage = () => {
        setData('image', null);
        setImagePreview(null);
    };

    const submit = (e) => {
        if (e) e.preventDefault();
        post('/admin/news');
    };

    return (
        <AdminLayout title="Tambah Berita Baru" subtitle="Publikasikan informasi dan kegiatan terbaru kampus">
            <Head title="Tambah Berita - Politeknik Krakatau" />

            <div className="max-w-7xl mx-auto space-y-5 pb-10">
                {/* Compact Royal Navy Action Bar */}
                <div className="rounded-xl bg-gradient-to-r from-[#061844] to-[#0a2563] px-5 py-3.5 text-white shadow-md border border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <Link
                            href="/admin/news"
                            className="px-2.5 py-1 bg-amber-400 text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-amber-300 transition-colors shrink-0"
                        >
                            ← Berita
                        </Link>
                        <h2 className="text-base sm:text-lg font-black text-white truncate">Buat Berita Baru</h2>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Link
                            href="/admin/news"
                            className="px-3.5 py-2 text-xs font-bold text-blue-100 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
                        >
                            Batalkan
                        </Link>
                        <button
                            type="button"
                            onClick={submit}
                            disabled={processing}
                            className="px-5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-75 inline-flex items-center gap-1.5 text-xs cursor-pointer"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                            </svg>
                            <span>{processing ? 'Menyimpan...' : 'Publikasikan'}</span>
                        </button>
                    </div>
                </div>

                <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Left Column (8 cols): Title + Excerpt + Editor in 1 unified card */}
                    <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-xl p-5 sm:p-6 shadow-xs border border-slate-200/80 dark:border-slate-800 space-y-5">
                        <div>
                            <label htmlFor="title" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                                Judul Artikel Berita *
                            </label>
                            <input
                                id="title"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                type="text"
                                required
                                placeholder="Contoh: Mahasiswa Teknik Informatika Meraih Juara 1..."
                                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-base font-bold text-slate-900 dark:text-white placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                            />
                            {errors.title && <p className="text-rose-500 text-xs mt-1 font-semibold">{errors.title}</p>}
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    Ringkasan Singkat (Snippet) *
                                </label>
                                <span className="text-[11px] font-semibold text-slate-400">{data.excerpt.length} / 500</span>
                            </div>
                            <textarea
                                value={data.excerpt}
                                onChange={(e) => setData('excerpt', e.target.value)}
                                rows="2"
                                maxLength="500"
                                required
                                placeholder="Ringkasan 1-2 kalimat untuk tampilan kartu berita..."
                                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                            />
                            {errors.excerpt && <p className="text-rose-500 text-xs mt-1 font-semibold">{errors.excerpt}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                                Isi Berita Lengkap *
                            </label>
                            <RichEditor
                                value={data.content}
                                onChange={(val) => setData('content', val)}
                                placeholder="Ketik isi berita lengkap di sini..."
                            />
                            {errors.content && <p className="text-rose-500 text-xs mt-1 font-semibold">{errors.content}</p>}
                        </div>
                    </div>

                    {/* Right Sticky Sidebar (4 cols) */}
                    <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-5">
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-xs border border-slate-200/80 dark:border-slate-800 space-y-4">
                            <h3 className="text-xs font-black uppercase tracking-wider text-[#061844] dark:text-amber-400">
                                Pengaturan Publikasi
                            </h3>

                            <label className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 rounded-xl cursor-pointer">
                                <div>
                                    <span className="block font-bold text-xs text-slate-800 dark:text-white">Terbitkan Sekarang</span>
                                    <span className="text-[11px] text-slate-400">Tampilkan langsung ke publik</span>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={data.is_published}
                                    onChange={(e) => setData('is_published', e.target.checked)}
                                    className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                                />
                            </label>

                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                                    Tanggal Terbit
                                </label>
                                <input
                                    type="date"
                                    value={data.published_at}
                                    onChange={(e) => setData('published_at', e.target.value)}
                                    className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-blue-600"
                                />
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 rounded-xl p-5 shadow-xs border border-slate-200/80 dark:border-slate-800 space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xs font-black uppercase tracking-wider text-[#061844] dark:text-amber-400">
                                    Foto Sampul
                                </h3>
                                {imagePreview && (
                                    <button
                                        type="button"
                                        onClick={clearImage}
                                        className="text-[11px] font-bold text-rose-500 hover:underline cursor-pointer"
                                    >
                                        Hapus
                                    </button>
                                )}
                            </div>

                            <div className="relative w-full h-44 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-3 hover:border-blue-500 transition-colors">
                                {imagePreview ? (
                                    <img src={imagePreview} className="w-full h-full object-cover rounded-xl" alt="Preview" />
                                ) : (
                                    <div className="text-center">
                                        <svg className="w-8 h-8 text-slate-300 mx-auto mb-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                        </svg>
                                        <p className="text-xs font-bold text-slate-500">Pilih gambar sampul</p>
                                        <p className="text-[10px] text-slate-400 mt-0.5">JPG, PNG, WEBP (Maks 2MB)</p>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                            </div>
                            {errors.image && <p className="text-rose-500 text-xs font-semibold">{errors.image}</p>}
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
