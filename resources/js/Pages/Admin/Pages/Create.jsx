import { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import RichEditor from '@/Components/Admin/RichEditor';
import PagePreviewModal from '@/Components/Admin/PagePreviewModal';
import PagePreviewPanel from '@/Components/Admin/PagePreviewPanel';

function slugify(text) {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^\w-]+/g, '')
        .replace(/--+/g, '-');
}

export default function Create() {
    const [showManualSlug, setShowManualSlug] = useState(false);
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);
    const [isSplitView, setIsSplitView] = useState(() =>
        typeof window !== 'undefined' ? localStorage.getItem('admin_page_split_view') !== 'false' : true
    );

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('admin_page_split_view', String(isSplitView));
        }
    }, [isSplitView]);

    const { data, setData, post, processing, errors } = useForm({
        title: '',
        slug: '',
        content: '',
        excerpt: '',
        meta_title: '',
        meta_description: '',
        custom_css: '',
        status: 'published',
        is_homepage: false,
        sort_order: 0,
        featured_image: '',
    });

    const handleTitleChange = (e) => {
        const newTitle = e.target.value;
        setData((prev) => ({
            ...prev,
            title: newTitle,
            slug: !showManualSlug ? slugify(newTitle) : prev.slug,
        }));
    };

    const submit = (e) => {
        e.preventDefault();
        post('/admin/pages');
    };

    return (
        <AdminLayout title="Halaman Statis">
            <Head title="Tambah Halaman - Politeknik Krakatau" />

            <div className={`${isSplitView ? 'max-w-[1700px] px-2 sm:px-6' : 'max-w-6xl'} mx-auto pb-24 transition-all duration-300`}>
                {/* Sticky Top Header */}
                <div className="sticky-header flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Konten</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Halaman Baru</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Halaman Baru</h2>
                    </div>

                    <div className="flex items-center gap-2.5 sm:gap-3">
                        {/* Split View Toggle */}
                        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                            <button
                                type="button"
                                onClick={() => setIsSplitView(false)}
                                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 ${
                                    !isSplitView
                                        ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm font-bold'
                                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-medium'
                                }`}
                                title="Mode Formulir Standar"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
                                </svg>
                                <span className="hidden sm:inline">Standar</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsSplitView(true)}
                                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 ${
                                    isSplitView
                                        ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm font-bold'
                                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-medium'
                                }`}
                                title="Tampilkan editor dan pratinjau langsung berdampingan secara real-time"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                                    />
                                </svg>
                                <span>Split Live</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            </button>
                        </div>

                        {/* Fullscreen Modal Preview Button */}
                        <button
                            type="button"
                            onClick={() => setIsPreviewOpen(true)}
                            className="px-3 sm:px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm rounded-xl transition-all flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 active:scale-95 shadow-sm cursor-pointer"
                            title="Lihat Pratinjau Layar Penuh"
                        >
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                />
                            </svg>
                            <span className="hidden sm:inline">Layar Penuh</span>
                        </button>

                        <Link
                            href="/admin/pages"
                            className="px-4 py-2 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="submit"
                            form="pageForm"
                            disabled={processing}
                            className="relative px-6 sm:px-8 py-2.5 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden disabled:opacity-50 cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                            <span className="relative flex items-center gap-2 text-xs sm:text-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="3"
                                        d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                                    />
                                </svg>
                                {processing ? 'Menyimpan...' : 'Simpan Halaman'}
                            </span>
                        </button>
                    </div>
                </div>

                <form id="pageForm" onSubmit={submit} className="animate-fade-in">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Form Column */}
                        <div className={isSplitView ? 'lg:col-span-6 space-y-6' : 'lg:col-span-8 space-y-8'}>
                            {/* Editor Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                        Judul Halaman Utama
                                    </label>
                                    <input
                                        type="text"
                                        id="title"
                                        value={data.title}
                                        onChange={handleTitleChange}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white font-bold text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Contoh: Tentang Kami / Profil Kampus"
                                        required
                                    />
                                    {errors.title && <p className="text-rose-500 text-xs mt-2">{errors.title}</p>}
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <label htmlFor="slug" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            URL Permalink
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setShowManualSlug((prev) => !prev)}
                                            className="text-[10px] text-blue-600 font-bold hover:underline"
                                        >
                                            {showManualSlug ? 'Kunci Otomatis' : 'Ubah Manual'}
                                        </button>
                                    </div>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <span className="text-slate-400 text-xs font-medium">poltekkrakatau.ac.id/</span>
                                        </div>
                                        <input
                                            type="text"
                                            id="slug"
                                            value={data.slug}
                                            onChange={(e) => setData('slug', e.target.value)}
                                            readOnly={!showManualSlug}
                                            className={`w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 pl-[140px] text-slate-800 dark:text-white text-xs font-semibold tracking-tight focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                                                !showManualSlug ? 'bg-slate-50 dark:bg-slate-900/50 cursor-not-allowed border-dashed' : ''
                                            }`}
                                        />
                                    </div>
                                    {errors.slug && <p className="text-rose-500 text-xs mt-2">{errors.slug}</p>}
                                </div>

                                <div>
                                    <label htmlFor="excerpt" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                        Ringkasan / Kutipan (Excerpt)
                                    </label>
                                    <textarea
                                        id="excerpt"
                                        value={data.excerpt}
                                        onChange={(e) => setData('excerpt', e.target.value)}
                                        rows="2"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Ringkasan singkat yang menarik tentang halaman ini..."
                                    />
                                </div>

                                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Konten Halaman</label>
                                    <RichEditor
                                        value={data.content}
                                        onChange={(val) => setData('content', val)}
                                        placeholder="Mulai tulis konten halaman secara lengkap di sini..."
                                        enableBlocks={true}
                                    />
                                    {errors.content && <p className="text-rose-500 text-xs mt-2">{errors.content}</p>}
                                </div>
                            </div>

                            {/* Sidebar Settings (embedded in left column when in Split View) */}
                            {isSplitView && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                        <h3 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center text-sm">
                                            <svg className="w-4 h-4 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Publikasi
                                        </h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label htmlFor="status-split" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                                                    Status
                                                </label>
                                                <select
                                                    id="status-split"
                                                    value={data.status}
                                                    onChange={(e) => setData('status', e.target.value)}
                                                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                >
                                                    <option value="draft">Draf (Private)</option>
                                                    <option value="published">Publikasi (Live)</option>
                                                </select>
                                            </div>
                                            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
                                                <span className="font-bold text-slate-700 dark:text-slate-200 text-xs">Jadikan Beranda</span>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={data.is_homepage}
                                                        onChange={(e) => setData('is_homepage', e.target.checked)}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600" />
                                                </label>
                                            </div>
                                            <div>
                                                <label htmlFor="sort_order-split" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                                                    Urutan
                                                </label>
                                                <input
                                                    type="number"
                                                    id="sort_order-split"
                                                    value={data.sort_order}
                                                    onChange={(e) => setData('sort_order', e.target.value)}
                                                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-xs font-bold text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                        <h3 className="font-bold text-slate-800 dark:text-white mb-4 text-sm">Elemen Visual</h3>
                                        <div className="space-y-3">
                                            <div>
                                                <label htmlFor="featured_image-split" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                                                    URL Gambar Unggulan
                                                </label>
                                                <input
                                                    type="text"
                                                    id="featured_image-split"
                                                    value={data.featured_image}
                                                    onChange={(e) => setData('featured_image', e.target.value)}
                                                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-xs italic focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    placeholder="https://path-ke-gambar.jpg"
                                                />
                                            </div>
                                            <div className="p-3 bg-blue-50/50 dark:bg-blue-900/10 rounded-xl border border-blue-100/50 dark:border-blue-800/30">
                                                <p className="text-[10px] text-blue-600 dark:text-blue-400 leading-relaxed italic">
                                                    Gambar akan langsung muncul di banner pratinjau di sebelah kanan secara instan.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Custom CSS */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
                                <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-700/60">
                                    <div className="w-8 h-8 rounded-xl bg-pink-50 dark:bg-pink-900/40 flex items-center justify-center text-pink-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800 dark:text-white text-sm">Gaya Kustom Halaman (CSS Khusus)</h3>
                                        <p className="text-xs text-slate-400">Gaya CSS ini akan langsung dieksekusi di live preview sebelah kanan.</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="custom_css" className="block text-xs font-bold text-slate-400 uppercase tracking-widest">
                                        CSS Rules (Tanpa tag &lt;style&gt;)
                                    </label>
                                    <textarea
                                        id="custom_css"
                                        value={data.custom_css}
                                        onChange={(e) => setData('custom_css', e.target.value)}
                                        rows="4"
                                        className="w-full px-4 py-3 rounded-xl font-mono text-xs leading-relaxed bg-slate-900 text-emerald-400 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder=".my-custom-class { color: #2563eb; }"
                                    />
                                </div>
                            </div>

                            {/* SEO Settings */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
                                <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-700/60">
                                    <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center text-blue-600">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-800 dark:text-white text-sm">Optimasi Mesin Pencari (SEO)</h3>
                                        <p className="text-xs text-slate-400">Konfigurasikan judul dan deskripsi untuk pencarian Google.</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="meta_title" className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                                            Meta Title
                                        </label>
                                        <input
                                            type="text"
                                            id="meta_title"
                                            value={data.meta_title}
                                            onChange={(e) => setData('meta_title', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Judul saat muncul di Google Search"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="meta_description" className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                                            Meta Description
                                        </label>
                                        <textarea
                                            id="meta_description"
                                            value={data.meta_description}
                                            onChange={(e) => setData('meta_description', e.target.value)}
                                            rows="3"
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Deskripsi ringkas yang muncul di bawah judul di hasil pencarian Google..."
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN */}
                        {isSplitView ? (
                            <div className="lg:col-span-6">
                                <div className="sticky top-20">
                                    <PagePreviewPanel page={data} onExpand={() => setIsPreviewOpen(true)} />
                                </div>
                            </div>
                        ) : (
                            <div className="lg:col-span-4 space-y-8">
                                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                    <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                                        <svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Publikasi
                                    </h3>

                                    <div className="space-y-6">
                                        <div>
                                            <label htmlFor="status" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 text-center">
                                                Status Halaman
                                            </label>
                                            <select
                                                id="status"
                                                value={data.status}
                                                onChange={(e) => setData('status', e.target.value)}
                                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-center font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="draft">Draf (Private)</option>
                                                <option value="published">Publikasi (Live)</option>
                                            </select>
                                        </div>

                                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center text-blue-600">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                                        />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <span className="block font-bold text-slate-700 dark:text-slate-200 text-xs">Jadikan Beranda</span>
                                                </div>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={data.is_homepage}
                                                    onChange={(e) => setData('is_homepage', e.target.checked)}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-10 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 shadow-inner" />
                                            </label>
                                        </div>

                                        <div>
                                            <label htmlFor="sort_order" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 text-center">
                                                Urutan Tampilan
                                            </label>
                                            <input
                                                type="number"
                                                id="sort_order"
                                                value={data.sort_order}
                                                onChange={(e) => setData('sort_order', e.target.value)}
                                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-center font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                    <h3 className="font-bold text-slate-800 dark:text-white mb-6">Elemen Visual</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <label htmlFor="featured_image" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                                                URL Gambar / Icon
                                            </label>
                                            <input
                                                type="text"
                                                id="featured_image"
                                                value={data.featured_image}
                                                onChange={(e) => setData('featured_image', e.target.value)}
                                                className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-xs italic focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="https://path-ke-gambar.jpg"
                                            />
                                        </div>
                                        <div className="p-4 bg-blue-50/50 dark:bg-blue-900/10 rounded-xl border border-blue-100/50 dark:border-blue-800/30">
                                            <p className="text-[10px] text-blue-600 dark:text-blue-400 leading-relaxed italic font-medium">
                                                &ldquo;Gunakan gambar dengan resolusi minimal 1200x630px untuk hasil terbaik saat dibagikan ke media sosial.&rdquo;
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </form>
            </div>

            <PagePreviewModal show={isPreviewOpen} page={data} onClose={() => setIsPreviewOpen(false)} />
        </AdminLayout>
    );
}
