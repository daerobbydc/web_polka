import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ menu, menus = [], pages = [] }) {
    const { data, setData, put, processing, errors } = useForm({
        name: menu.name || '',
        url: menu.url || '',
        page_id: menu.page_id || '',
        parent_id: menu.parent_id || '',
        order: menu.order ?? 0,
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
        put(`/admin/menus/${menu.id}`);
    };

    return (
        <AdminLayout title="Perbarui Menu">
            <Head title={`Edit Menu - ${menu.name}`} />

            <div className="max-w-6xl mx-auto pb-20">
                {/* Sticky Top Header */}
                <div className="sticky-header flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Navigasi</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Sunting Menu</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">
                            Sunting: {menu.name}
                        </h2>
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
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                    />
                                </svg>
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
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
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    Identitas &amp; Navigasi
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
                                            {menus
                                                .filter((m) => m.id !== menu.id)
                                                .map((menuOption) => (
                                                    <option key={menuOption.id} value={menuOption.id}>
                                                        {menuOption.name}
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

                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Status Menu</span>
                                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 rounded text-[10px] font-black uppercase">
                                        Aktif
                                    </span>
                                </div>
                                <div className="text-xs text-slate-500 leading-relaxed italic">
                                    Menu ini akan langsung terlihat di navigasi website utama setelah disimpan.
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
