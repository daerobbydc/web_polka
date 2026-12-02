import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Create({ menus = [], pages = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        url: '',
        page_id: '',
        parent_id: '',
        order: 0,
    });

    const onPageSelected = (e) => {
        const pageId = e.target.value;
        const found = pages.find((p) => String(p.id) === String(pageId));
        setData((prev) => ({
            ...prev,
            page_id: pageId,
            url: found ? `/${found.slug}` : prev.url,
        }));
    };

    const submit = (e) => {
        e.preventDefault();
        post('/admin/menus');
    };

    return (
        <AdminLayout title="Tambah Menu Baru">
            <Head title="Tambah Menu - Politeknik Krakatau" />

            <div className="max-w-6xl mx-auto pb-20">
                {/* Sticky Top Header */}
                <div className="sticky-header flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Navigasi</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Baru</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Tambah Menu Utama</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/menus"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="submit"
                            form="menuForm"
                            disabled={processing}
                            className="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden disabled:opacity-50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                            <span className="relative flex items-center gap-2 text-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="3"
                                        d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                                    />
                                </svg>
                                {processing ? 'Menyimpan...' : 'Simpan Menu'}
                            </span>
                        </button>
                    </div>
                </div>

                <form id="menuForm" onSubmit={submit} className="space-y-8 animate-fade-in">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Column */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                                    <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Identitas Menu
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                            Nama Menu
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white font-bold text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Contoh: Tentang Kami / Profil"
                                            required
                                        />
                                        {errors.name && <p className="text-rose-500 text-xs mt-2">{errors.name}</p>}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                                        <div>
                                            <label htmlFor="page_id" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                                Relasi Halaman (Opsional)
                                            </label>
                                            <select
                                                id="page_id"
                                                value={data.page_id}
                                                onChange={onPageSelected}
                                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            >
                                                <option value="">-- Pilih Halaman --</option>
                                                {pages.map((page) => (
                                                    <option key={page.id} value={page.id}>
                                                        {page.title}
                                                    </option>
                                                ))}
                                            </select>
                                            <p className="text-[10px] text-slate-400 mt-2 italic">*Pilih ini untuk otomatis mengisi URL</p>
                                        </div>

                                        <div>
                                            <label htmlFor="url" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                                URL / Link Tujuan
                                            </label>
                                            <input
                                                type="text"
                                                id="url"
                                                value={data.url}
                                                onChange={(e) => setData('url', e.target.value)}
                                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                placeholder="Contoh: /profil atau https://..."
                                                required
                                            />
                                            {errors.url && <p className="text-rose-500 text-xs mt-2">{errors.url}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Column */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                                    <svg className="w-5 h-5 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                    </svg>
                                    Struktur &amp; Urutan
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="parent_id" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                            Menu Induk
                                        </label>
                                        <select
                                            id="parent_id"
                                            value={data.parent_id}
                                            onChange={(e) => setData('parent_id', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">-- Menu Utama --</option>
                                            {menus.map((menu) => (
                                                <option key={menu.id} value={menu.id}>
                                                    {menu.name}
                                                </option>
                                            ))}
                                        </select>
                                        <p className="text-[10px] text-slate-400 mt-2 italic">*Jadikan sub-menu dari menu di atas</p>
                                    </div>

                                    <div>
                                        <label htmlFor="order" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                            Urutan Tampilan
                                        </label>
                                        <input
                                            type="number"
                                            id="order"
                                            value={data.order}
                                            onChange={(e) => setData('order', e.target.value)}
                                            min="0"
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                            required
                                        />
                                        <p className="text-[10px] text-slate-400 mt-2 italic">*0 paling pertama</p>
                                        {errors.order && <p className="text-rose-500 text-xs mt-1">{errors.order}</p>}
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 bg-slate-900 rounded-xl text-white shadow-xl">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <span className="font-bold tracking-tight">Tips Navigasi</span>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed italic">
                                    &ldquo;Gunakan nama menu yang singkat dan padat untuk pengalaman pengguna yang lebih baik.&rdquo;
                                </p>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
