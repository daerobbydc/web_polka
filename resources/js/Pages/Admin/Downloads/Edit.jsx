import { useState, useRef } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ download }) {
    const [fileName, setFileName] = useState('');
    const fileInput = useRef(null);

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: download.title || '',
        category: download.category || '',
        description: download.description || '',
        file: null,
        is_active: Boolean(download.is_active),
    });

    const handleFileChange = (e) => {
        const f = e.target.files[0];
        if (f) {
            setData('file', f);
            setFileName(f.name);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(`/admin/downloads/${download.id}`);
    };

    return (
        <AdminLayout title="Edit File Unduhan">
            <Head title={`Edit File - ${download.title}`} />

            <div className="max-w-4xl mx-auto pb-20">
                {/* Sticky Top Header */}
                <div className="sticky-header flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Downloads</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Sunting File</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">
                            Sunting: {download.title}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/downloads"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="submit"
                            form="downloadForm"
                            disabled={processing}
                            className="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden disabled:opacity-50"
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

                <form id="downloadForm" onSubmit={submit} className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Content Column */}
                        <div className="lg:col-span-8 space-y-6">
                            {/* Basic Info Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
                                <div>
                                    <label
                                        htmlFor="title"
                                        className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2"
                                    >
                                        Judul File / Dokumen
                                    </label>
                                    <input
                                        type="text"
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white font-bold text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                    {errors.title && <p className="text-red-500 text-xs mt-2">{errors.title}</p>}
                                </div>

                                <div>
                                    <label
                                        htmlFor="description"
                                        className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2"
                                    >
                                        Deskripsi Singkat
                                    </label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows={3}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                    />
                                    {errors.description && <p className="text-red-500 text-xs mt-2">{errors.description}</p>}
                                </div>
                            </div>

                            {/* File Upload Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="flex items-center mb-6">
                                    <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3 text-blue-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                        </svg>
                                    </div>
                                    <h3 className="font-bold text-slate-800 dark:text-white text-lg">Kelola File</h3>
                                </div>

                                {/* Current File Status */}
                                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800 mb-6 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-slate-400 border border-slate-100 dark:border-slate-700">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-slate-400 uppercase font-black tracking-widest">
                                                File Aktif:
                                            </span>
                                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 break-all">
                                                {download.file_path ? download.file_path.split('/').pop() : '-'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="block text-[10px] text-slate-400 uppercase font-black tracking-widest">
                                            Ukuran:
                                        </span>
                                        <span className="text-xs font-bold text-blue-600">{download.file_size}</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <input
                                        type="file"
                                        ref={fileInput}
                                        className="hidden"
                                        onChange={handleFileChange}
                                    />

                                    <div
                                        onClick={() => fileInput.current?.click()}
                                        className="w-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-all text-center"
                                    >
                                        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-slate-400 group-hover:text-blue-500 transition-colors">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        </div>
                                        {!fileName ? (
                                            <div>
                                                <p className="text-sm font-bold text-slate-700 dark:text-white mb-1">
                                                    Ganti File Dokumen
                                                </p>
                                                <p className="text-xs text-slate-400 italic">
                                                    Biarkan kosong jika tidak ingin mengganti file
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-100 dark:border-blue-800">
                                                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-sm font-bold text-blue-700 dark:text-blue-400">{fileName}</span>
                                            </div>
                                        )}
                                    </div>
                                    {errors.file && <p className="text-red-500 text-xs mt-2 text-center">{errors.file}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Column */}
                        <div className="lg:col-span-4 space-y-6">
                            {/* Category Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                                    <svg className="w-5 h-5 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                    </svg>
                                    Kategori &amp; Label
                                </h3>

                                <div>
                                    <label
                                        htmlFor="category"
                                        className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2"
                                    >
                                        Kategori File
                                    </label>
                                    <input
                                        type="text"
                                        id="category"
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                    {errors.category && <p className="text-red-500 text-xs mt-2">{errors.category}</p>}
                                </div>
                            </div>

                            {/* Status Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                                    <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Status Publikasi
                                </h3>

                                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                                    <div>
                                        <span className="block font-semibold text-slate-700 dark:text-slate-200">Aktif</span>
                                        <span className="text-xs text-slate-500 italic">Muncul di halaman depan</span>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600" />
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
