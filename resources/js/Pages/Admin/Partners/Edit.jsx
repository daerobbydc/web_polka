import { useState, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ partner }) {
    const [logoPreview, setLogoPreview] = useState(partner.logo ? `/storage/${partner.logo}` : '');
    const fileInput = useRef(null);

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: partner.name || '',
        website: partner.website || '',
        description: partner.description || '',
        logo: null,
        sort_order: partner.sort_order ?? 0,
        is_active: Boolean(partner.is_active),
    });

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('logo', file);
            const reader = new FileReader();
            reader.onload = (evt) => {
                setLogoPreview(evt.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(`/admin/partners/${partner.id}`);
    };

    return (
        <AdminLayout title="Edit Partner">
            <Head title={`Edit Partner - ${partner.name}`} />

            <div className="max-w-6xl mx-auto pb-20">
                {/* Sticky Top Header */}
                <div className="sticky-header flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Relasi</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Sunting Partner</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Sunting: {partner.name}</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/partners"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="submit"
                            form="partnerForm"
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

                <form id="partnerForm" onSubmit={submit} className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Column */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="mb-6">
                                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                        Nama Partner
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

                                <div className="mb-6">
                                    <label htmlFor="website" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                        Alamat Website
                                    </label>
                                    <input
                                        type="url"
                                        id="website"
                                        value={data.website}
                                        onChange={(e) => setData('website', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="https://..."
                                    />
                                    {errors.website && <p className="text-red-500 text-xs mt-2">{errors.website}</p>}
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                        Deskripsi
                                    </label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows="4"
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    {errors.description && <p className="text-red-500 text-xs mt-2">{errors.description}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-4">Logo Partner</h3>

                                <div className="space-y-4">
                                    <input type="file" ref={fileInput} className="hidden" accept="image/*" onChange={handleLogoChange} />

                                    <div className="relative w-full aspect-video group">
                                        <div className="w-full h-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 relative flex items-center justify-center">
                                            {logoPreview ? (
                                                <img src={logoPreview} className="w-full h-full object-contain" alt={partner.name} />
                                            ) : (
                                                <span className="text-xs text-slate-400 font-bold">Tidak Ada Logo</span>
                                            )}

                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => fileInput.current?.click()}
                                                    className="bg-white text-slate-800 px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-black/20 transform hover:scale-105 transition-all"
                                                >
                                                    Ubah Logo
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-slate-400 text-center italic leading-relaxed font-medium">
                                        Klik &ldquo;Ubah Logo&rdquo; untuk mengganti gambar.
                                    </p>
                                    {errors.logo && <p className="text-red-500 text-xs text-center mt-1">{errors.logo}</p>}
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="sort_order" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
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

                                    <div className="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                                        <div>
                                            <span className="block font-semibold text-emerald-900 dark:text-emerald-400 text-sm">Status</span>
                                            <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">
                                                {data.is_active ? 'AKTIF' : 'NON-AKTIF'}
                                            </span>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={data.is_active}
                                                onChange={(e) => setData('is_active', e.target.checked)}
                                                className="sr-only peer"
                                            />
                                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500" />
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
