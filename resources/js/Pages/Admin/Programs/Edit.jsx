import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import CurriculumTableEditor from '@/Components/Admin/CurriculumTableEditor';
import RichEditor from '@/Components/Admin/RichEditor';
import ProgramAccreditationEditor from '@/Components/Admin/ProgramAccreditationEditor';

export default function Edit({ program }) {
    const { data, setData, post, processing } = useForm({
        name: program.name || '',
        description: program.description || '',
        curriculum: program.curriculum || '',
        career_prospects: program.career_prospects || '',
        degree: program.degree || 'D3',
        accreditation_grade: program.accreditation_grade || '',
        accreditation_sk: program.accreditation_sk || '',
        brochure_url: program.brochure_url || '',
        kaprodi_name: program.kaprodi_name || '',
        kaprodi_photo: null,
        duration_years: program.duration_years || 3,
        is_active: !!program.is_active,
        accreditations: (program.accreditations || []).map((acc) => ({
            id: acc.id,
            grade: acc.grade || '',
            sk_number: acc.sk_number || '',
            agency: acc.agency || '',
            valid_from: acc.valid_from || '',
            valid_until: acc.valid_until || '',
            is_active: !!acc.is_active,
            notes: acc.notes || '',
            certificate_file: null,
            existing_certificate: acc.certificate_file || '',
            remove_certificate: false,
        })),
        _method: 'PUT',
    });

    const [kaprodiPreview, setKaprodiPreview] = useState(
        program.kaprodi_photo ? `/storage/${program.kaprodi_photo}` : null
    );

    const handleKaprodiPhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('kaprodi_photo', file);
            setKaprodiPreview(URL.createObjectURL(file));
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        if (e) e.preventDefault();
        post(`/admin/programs/${program.id}`, {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout title="Edit Program Studi" subtitle="Perbarui data jurusan & kurikulum">
            <Head title={`Edit Program Studi - ${program.name}`} />

            <div className="max-w-5xl mx-auto space-y-8 pb-20">
                <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <Link href="/admin/programs" className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/40 rounded hover:underline">
                                Program Studi
                            </Link>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Edit #{program.id}</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight line-clamp-1">Edit: {program.name}</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/programs"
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
                            {processing ? 'Menyimpan...' : 'Perbarui Program Studi'}
                        </button>
                    </div>
                </div>

                <form onSubmit={submit} className="bg-white dark:bg-slate-900 rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-white/5 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Nama Program Studi</label>
                            <input
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                type="text"
                                required
                                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Jenjang Pendidikan</label>
                            <select
                                value={data.degree}
                                onChange={(e) => setData('degree', e.target.value)}
                                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            >
                                <option value="D3">Diploma 3 (D3)</option>
                                <option value="D4">Sarjana Terapan (D4)</option>
                                <option value="S1">Sarjana (S1)</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Masa Studi (Tahun)</label>
                            <input
                                value={data.duration_years}
                                onChange={(e) => setData('duration_years', e.target.value)}
                                type="number"
                                min={1}
                                max={8}
                                required
                                className="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl self-end">
                            <div>
                                <span className="block font-bold text-sm text-slate-800 dark:text-white">Status Aktif</span>
                                <span className="text-xs text-slate-400">Tampilkan pada pilihan pendaftaran</span>
                            </div>
                            <input
                                type="checkbox"
                                checked={data.is_active}
                                onChange={(e) => setData('is_active', e.target.checked)}
                                className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Peringkat Akreditasi</label>
                            <input
                                value={data.accreditation_grade}
                                onChange={(e) => setData('accreditation_grade', e.target.value)}
                                type="text"
                                placeholder="Misal: Baik Sekali / Unggul"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Nomor SK Akreditasi</label>
                            <input
                                value={data.accreditation_sk}
                                onChange={(e) => setData('accreditation_sk', e.target.value)}
                                type="text"
                                placeholder="Opsional (Misal: 1234/SK/BAN-PT/...)"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Tautan Brosur / Kurikulum PDF</label>
                            <input
                                value={data.brochure_url}
                                onChange={(e) => setData('brochure_url', e.target.value)}
                                type="text"
                                placeholder="https://... atau /unduhan"
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Deskripsi Program Studi</label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            rows={4}
                            required
                            className="w-full p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Kurikulum &amp; Daftar Mata Kuliah (Tabel)</label>
                        <CurriculumTableEditor
                            value={data.curriculum}
                            onChange={(val) => setData('curriculum', val)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Prospek Karir & Peluang Kerja</label>
                        <RichEditor
                            value={data.career_prospects}
                            onChange={(val) => setData('career_prospects', val)}
                            placeholder="Daftar profesi dan industri yang relevan..."
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Nama Ketua Program Studi (Kaprodi)</label>
                            <input
                                value={data.kaprodi_name}
                                onChange={(e) => setData('kaprodi_name', e.target.value)}
                                type="text"
                                placeholder="Contoh: Dr. Ahmad Fauzi, M.Kom."
                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2">Foto Kaprodi</label>
                            <div className="flex items-center gap-4">
                                <div className="w-20 h-20 rounded-xl border-2 border-dashed border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-800/30 overflow-hidden flex items-center justify-center shrink-0">
                                    {kaprodiPreview ? (
                                        <img src={kaprodiPreview} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-2xl opacity-40">👤</span>
                                    )}
                                </div>
                                <label className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer transition-colors">
                                    Ganti Foto Kaprodi
                                    <input type="file" accept="image/*" onChange={handleKaprodiPhotoChange} className="hidden" />
                                </label>
                            </div>
                        </div>
                    </div>

                    <ProgramAccreditationEditor
                        value={data.accreditations}
                        onChange={(val) => setData('accreditations', val)}
                    />
                </form>
            </div>
        </AdminLayout>
    );
}
