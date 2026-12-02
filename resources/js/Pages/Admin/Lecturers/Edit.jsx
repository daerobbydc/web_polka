import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ lecturer, programs = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        name: lecturer.name || '',
        nip: lecturer.nip || '',
        email: lecturer.email || '',
        phone: lecturer.phone || '',
        program_id: lecturer.program_id || '',
        position: lecturer.position || '',
        department: lecturer.department || '',
        education: lecturer.education || '',
        bio: lecturer.bio || '',
        address: lecturer.address || '',
        sinta_url: lecturer.sinta_url || '',
        scholar_url: lecturer.scholar_url || '',
        scopus_url: lecturer.scopus_url || '',
        linkedin_url: lecturer.linkedin_url || '',
        industry_exp: lecturer.industry_exp || '',
        photo: null,
        is_active: !!lecturer.is_active,
        _method: 'PUT',
    });

    const [photoPreview, setPhotoPreview] = useState(lecturer.photo ? `/storage/${lecturer.photo}` : null);

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('photo', file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e?.preventDefault();
        post(`/admin/lecturers/${lecturer.id}`);
    };

    return (
        <AdminLayout title="Edit Profil Dosen" subtitle="Perbarui biodata dan rekam jejak akademik dosen">
            <Head title={`Edit Dosen - ${lecturer.name}`} />

            <div className="max-w-5xl mx-auto space-y-8 pb-20">
                <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <Link href="/admin/lecturers" className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/40 rounded hover:underline">
                                Dosen
                            </Link>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Edit #{lecturer.id}</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight line-clamp-1">
                            Edit: {lecturer.name}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/lecturers"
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
                            {processing ? 'Menyimpan...' : 'Perbarui Dosen'}
                        </button>
                    </div>
                </div>

                <form
                    onSubmit={submit}
                    className="bg-white dark:bg-slate-900 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-white/5 space-y-6"
                >
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Nama Lengkap (dengan Gelar)
                            </label>
                            <input
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                type="text"
                                required
                                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                            {errors.name && <p className="text-rose-500 text-xs mt-1.5 font-semibold">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Nomor Induk Pegawai (NIP)
                            </label>
                            <input
                                value={data.nip}
                                onChange={(e) => setData('nip', e.target.value)}
                                type="text"
                                required
                                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                            {errors.nip && <p className="text-rose-500 text-xs mt-1.5 font-semibold">{errors.nip}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Alamat Email</label>
                            <input
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                type="email"
                                required
                                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                            {errors.email && <p className="text-rose-500 text-xs mt-1.5 font-semibold">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Program Studi</label>
                            <select
                                value={data.program_id}
                                onChange={(e) => setData('program_id', e.target.value)}
                                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="">Pilih Program Studi</option>
                                {programs.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Nomor Telepon/WA
                            </label>
                            <input
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                type="text"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Jabatan Fungsional
                            </label>
                            <input
                                value={data.position}
                                onChange={(e) => setData('position', e.target.value)}
                                type="text"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">
                                Riwayat Pendidikan
                            </label>
                            <input
                                value={data.education}
                                onChange={(e) => setData('education', e.target.value)}
                                type="text"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* Academic Profiles */}
                    <div className="pt-4 border-t border-slate-100 dark:border-white/5 space-y-4">
                        <h3 className="font-bold text-sm text-slate-800 dark:text-white">Profil Riset &amp; Media Sosial</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input
                                value={data.scholar_url}
                                onChange={(e) => setData('scholar_url', e.target.value)}
                                type="url"
                                placeholder="Google Scholar URL"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs"
                            />
                            <input
                                value={data.sinta_url}
                                onChange={(e) => setData('sinta_url', e.target.value)}
                                type="url"
                                placeholder="SINTA ID URL"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs"
                            />
                            <input
                                value={data.scopus_url}
                                onChange={(e) => setData('scopus_url', e.target.value)}
                                type="url"
                                placeholder="Scopus ID URL"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs"
                            />
                            <input
                                value={data.linkedin_url}
                                onChange={(e) => setData('linkedin_url', e.target.value)}
                                type="url"
                                placeholder="LinkedIn Profile URL"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-xs"
                            />
                        </div>
                    </div>

                    {/* Photo Upload */}
                    <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center gap-6">
                        <div className="w-24 h-24 rounded-xl bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                            {photoPreview ? (
                                <img src={photoPreview} className="w-full h-full object-cover" alt="Preview" />
                            ) : (
                                <span className="text-3xl text-slate-300">👤</span>
                            )}
                        </div>
                        <div className="flex-1">
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">Foto Formal Dosen</label>
                            <p className="text-xs text-slate-400 mb-3">Format foto resmi rasio 1:1 (JPG, PNG, maks 2MB).</p>
                            <input type="file" accept="image/*" onChange={handlePhotoChange} className="text-xs text-slate-500" />
                        </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                        <div>
                            <span className="block font-bold text-sm text-slate-800 dark:text-white">Status Aktif Mengajar</span>
                            <span className="text-xs text-slate-400">Tampilkan pada direktori dosen</span>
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
