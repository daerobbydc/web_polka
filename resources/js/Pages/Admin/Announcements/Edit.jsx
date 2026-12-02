import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import RichEditor from '@/Components/Admin/RichEditor';

export default function Edit({ announcement }) {
    const { data, setData, post, processing, errors } = useForm({
        title: announcement.title || '',
        content: announcement.content || '',
        is_published: !!announcement.is_published,
        published_at: announcement.published_at ? announcement.published_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
        _method: 'PUT',
    });

    const submit = (e) => {
        if (e) e.preventDefault();
        post(`/admin/announcements/${announcement.id}`);
    };

    return (
        <AdminLayout title="Edit Pengumuman" subtitle="Perbarui rincian pengumuman kampus">
            <Head title={`Edit Pengumuman - ${announcement.title}`} />

            <div className="max-w-5xl mx-auto space-y-8 pb-20">
                <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <Link href="/admin/announcements" className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/40 rounded hover:underline">
                                Pengumuman
                            </Link>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Edit #{announcement.id}</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight line-clamp-1">
                            Edit: {announcement.title}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/announcements"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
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
                            {processing ? 'Menyimpan...' : 'Perbarui Pengumuman'}
                        </button>
                    </div>
                </div>

                <form
                    onSubmit={submit}
                    className="bg-white dark:bg-slate-900 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-white/5 space-y-6"
                >
                    <div>
                        <label htmlFor="title" className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                            Judul Pengumuman
                        </label>
                        <input
                            id="title"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            type="text"
                            required
                            className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                        />
                        {errors.title && <p className="text-rose-500 text-xs mt-1.5 font-semibold">{errors.title}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tanggal Terbit</label>
                            <input
                                type="date"
                                value={data.published_at}
                                onChange={(e) => setData('published_at', e.target.value)}
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                            <div>
                                <span className="block font-bold text-sm text-slate-800 dark:text-white">Status Publikasi</span>
                                <span className="text-xs text-slate-400">Tampilkan ke mahasiswa</span>
                            </div>
                            <input
                                type="checkbox"
                                checked={data.is_published}
                                onChange={(e) => setData('is_published', e.target.checked)}
                                className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Isi Pengumuman Lengkap</label>
                        <RichEditor
                            value={data.content}
                            onChange={(val) => setData('content', val)}
                            placeholder="Tulis rincian pengumuman di sini..."
                        />
                        {errors.content && <p className="text-rose-500 text-xs mt-1.5 font-semibold">{errors.content}</p>}
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
