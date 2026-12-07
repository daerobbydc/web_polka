import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import RichEditor from '@/Components/Admin/RichEditor';

export default function Edit({ scholarship }) {
    const { data, setData, post, processing, errors } = useForm({
        title: scholarship.title || '',
        content: scholarship.content || '',
        priority: ['low', 'medium', 'high', 'urgent'].includes(scholarship.priority) ? scholarship.priority : 'medium',
        is_published: scholarship.is_published ? 1 : 0,
        published_at: scholarship.published_at ? scholarship.published_at.slice(0, 16) : '',
        expires_at: scholarship.expires_at ? scholarship.expires_at.slice(0, 16) : '',
        _method: 'PUT',
    });

    const submit = (e) => {
        e.preventDefault();
        post(`/admin/scholarships/${scholarship.id}`);
    };

    return (
        <AdminLayout title="Peluang Beasiswa">
            <Head title={`Edit Program Beasiswa - ${scholarship.title}`} />

            <div className="max-w-6xl mx-auto pb-24">
                {/* Sticky Top Header */}
                <div className="sticky-header flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/40 rounded">Akademik</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Sunting Beasiswa</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Sunting: {scholarship.title}</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/scholarships"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="submit"
                            form="scholarshipForm"
                            disabled={processing}
                            className="relative px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 group overflow-hidden disabled:opacity-50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                            <span className="relative flex items-center gap-2 text-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </span>
                        </button>
                    </div>
                </div>

                <form id="scholarshipForm" onSubmit={submit} className="space-y-8 animate-fade-in">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Column */}
                        <div className="lg:col-span-8 space-y-8">
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Program Beasiswa</label>
                                    <input
                                        type="text"
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white font-bold text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        required
                                    />
                                    {errors.title && <p className="text-rose-500 text-xs mt-2">{errors.title}</p>}
                                </div>

                                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Persyaratan & Detail Program</label>
                                    <RichEditor
                                        value={data.content}
                                        onChange={(val) => setData('content', val)}
                                        placeholder="Tuliskan persyaratan lengkap, alur pendaftaran, dan benefit beasiswa..."
                                    />
                                    {errors.content && <p className="text-rose-500 text-xs mt-2">{errors.content}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-8">
                            {/* Publication Settings */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                                    <svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Pengaturan
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 text-center">Status Publikasi</label>
                                        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                            <button
                                                type="button"
                                                onClick={() => setData('is_published', 1)}
                                                className={`py-2 text-center rounded-xl transition-all text-xs leading-relaxed uppercase tracking-widest ${
                                                    data.is_published == 1
                                                        ? 'bg-white dark:bg-slate-800 text-emerald-600 shadow-sm font-black'
                                                        : 'text-slate-400 font-bold'
                                                }`}
                                            >
                                                Live
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setData('is_published', 0)}
                                                className={`py-2 text-center rounded-xl transition-all text-xs leading-relaxed uppercase tracking-widest ${
                                                    data.is_published == 0
                                                        ? 'bg-white dark:bg-slate-800 text-amber-600 shadow-sm font-black'
                                                        : 'text-slate-400 font-bold'
                                                }`}
                                            >
                                                Draf
                                            </button>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="priority" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 text-center">Prioritas Tampilan</label>
                                        <select
                                            id="priority"
                                            value={data.priority}
                                            onChange={(e) => setData('priority', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-center font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                        >
                                            <option value="low">Rendah (Low)</option>
                                            <option value="medium">Sedang (Medium)</option>
                                            <option value="high">Tinggi (High)</option>
                                            <option value="urgent">Mendesak (Urgent)</option>
                                        </select>
                                        {errors.priority && <p className="text-rose-500 text-xs mt-2 text-center">{errors.priority}</p>}
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                                        <div>
                                            <label htmlFor="published_at" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Mulai Publikasi</label>
                                            <input
                                                type="datetime-local"
                                                id="published_at"
                                                value={data.published_at}
                                                onChange={(e) => setData('published_at', e.target.value)}
                                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                            {errors.published_at && <p className="text-rose-500 text-xs mt-1.5">{errors.published_at}</p>}
                                        </div>
                                        <div>
                                            <label htmlFor="expires_at" className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Berakhir Pada</label>
                                            <input
                                                type="datetime-local"
                                                id="expires_at"
                                                value={data.expires_at}
                                                onChange={(e) => setData('expires_at', e.target.value)}
                                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-xs font-semibold text-rose-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                            />
                                            {errors.expires_at && <p className="text-rose-500 text-xs mt-1.5">{errors.expires_at}</p>}
                                        </div>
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
