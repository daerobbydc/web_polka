import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import RichEditor from '@/Components/Admin/RichEditor';

export default function ProfileContent({
    directorGreeting = {},
    milestones = [],
    vision = '',
    missionPillars = [],
    coreValues = [],
}) {
    const [activeSection, setActiveSection] = useState('sambutan');
    const [photoPreview, setPhotoPreview] = useState(
        directorGreeting?.director_photo ? `/storage/${directorGreeting.director_photo}` : null
    );

    const { data, setData, post, processing, errors } = useForm({
        director_name: directorGreeting?.director_name || '',
        director_title: directorGreeting?.director_title || '',
        director_photo: null,
        greeting_title: directorGreeting?.greeting_title || '',
        greeting_quote: directorGreeting?.greeting_quote || '',
        greeting_content: directorGreeting?.greeting_content || '',
        vision: vision || '',
        milestones: milestones || [],
        missionPillars: missionPillars || [],
        coreValues: coreValues || [],
    });

    const handlePhotoChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData('director_photo', file);
        setPhotoPreview(URL.createObjectURL(file));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/profil-konten', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const updateMilestone = (index, field, value) => {
        const updated = [...data.milestones];
        updated[index] = { ...updated[index], [field]: value };
        setData('milestones', updated);
    };

    const addMilestone = () => {
        setData('milestones', [
            ...data.milestones,
            { era: 'TAHAP BARU', year: '2026', title: '', desc: '', tags: [], highlight: false },
        ]);
    };

    const removeMilestone = (index) => {
        if (data.milestones.length <= 1) return;
        setData(
            'milestones',
            data.milestones.filter((_, i) => i !== index)
        );
    };

    const updatePillar = (index, field, value) => {
        const updated = [...data.missionPillars];
        updated[index] = { ...updated[index], [field]: value };
        setData('missionPillars', updated);
    };

    const addPillar = () => {
        setData('missionPillars', [
            ...data.missionPillars,
            { pilar: `PILAR ${data.missionPillars.length + 1}`, title: '', desc: '', foot: '' },
        ]);
    };

    const removePillar = (index) => {
        if (data.missionPillars.length <= 1) return;
        setData(
            'missionPillars',
            data.missionPillars.filter((_, i) => i !== index)
        );
    };

    const updateCoreValue = (index, field, value) => {
        const updated = [...data.coreValues];
        updated[index] = { ...updated[index], [field]: value };
        setData('coreValues', updated);
    };

    const addCoreValue = () => {
        setData('coreValues', [...data.coreValues, { letter: 'A', name: '', desc: '' }]);
    };

    const removeCoreValue = (index) => {
        if (data.coreValues.length <= 1) return;
        setData(
            'coreValues',
            data.coreValues.filter((_, i) => i !== index)
        );
    };

    return (
        <AdminLayout title="Kelola Sejarah & Visi-Misi">
            <Head title="Kelola Sejarah & Visi-Misi - Admin" />

            <div className="max-w-6xl mx-auto space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            Konten Sejarah, Visi &amp; Misi
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            Kelola isi halaman publik <code className="text-xs">/profil/sejarah</code> dan{' '}
                            <code className="text-xs">/profil/visi-misi</code>.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <a
                            href="/profil"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            Lihat Profil ↗
                        </a>
                        <a
                            href="/profil/sejarah"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            Lihat Sejarah ↗
                        </a>
                        <a
                            href="/profil/visi-misi"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            Lihat Visi-Misi ↗
                        </a>
                    </div>
                </div>

                {/* Section Switcher */}
                <div className="flex flex-wrap gap-2 bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200/80 dark:border-slate-800">
                    {[
                        { id: 'sambutan', label: 'Sambutan Direktur' },
                        { id: 'sejarah', label: `Tonggak Sejarah (${data.milestones.length})` },
                        { id: 'visi-misi', label: `Visi & Pilar Misi (${data.missionPillars.length})` },
                        { id: 'budaya', label: `Nilai Budaya (${data.coreValues.length})` },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveSection(tab.id)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                activeSection === tab.id
                                    ? 'bg-blue-600 text-white shadow-sm'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Tab 0: Sambutan Direktur */}
                    {activeSection === 'sambutan' && (
                        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-5 shadow-xs">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                                {/* Foto Direktur */}
                                <div className="md:col-span-4 space-y-3">
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Foto Direktur
                                    </label>
                                    <div className="aspect-[3/4] w-full max-w-[240px] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                                        {photoPreview ? (
                                            <img
                                                src={photoPreview}
                                                alt={data.director_name || 'Foto Direktur'}
                                                className="w-full h-full object-cover object-top"
                                            />
                                        ) : (
                                            <div className="text-center p-4 text-xs text-slate-400">
                                                Belum ada foto direktur
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handlePhotoChange}
                                        className="block w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-slate-800 dark:file:text-blue-400 cursor-pointer"
                                    />
                                    {errors.director_photo && (
                                        <p className="text-xs text-red-500">{errors.director_photo}</p>
                                    )}
                                </div>

                                {/* Identitas & Kutipan */}
                                <div className="md:col-span-8 space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                                Nama Direktur
                                            </label>
                                            <input
                                                type="text"
                                                value={data.director_name}
                                                onChange={(e) => setData('director_name', e.target.value)}
                                                placeholder="Contoh: Dr. H. Ahmad Fauzi, M.T."
                                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                            />
                                            {errors.director_name && (
                                                <p className="text-xs text-red-500 mt-1">{errors.director_name}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                                Jabatan
                                            </label>
                                            <input
                                                type="text"
                                                value={data.director_title}
                                                onChange={(e) => setData('director_title', e.target.value)}
                                                placeholder="Contoh: Direktur Politeknik Krakatau"
                                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                            />
                                            {errors.director_title && (
                                                <p className="text-xs text-red-500 mt-1">{errors.director_title}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                            Judul Sambutan
                                        </label>
                                        <input
                                            type="text"
                                            value={data.greeting_title}
                                            onChange={(e) => setData('greeting_title', e.target.value)}
                                            placeholder="Sambutan Direktur"
                                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                        />
                                        {errors.greeting_title && (
                                            <p className="text-xs text-red-500 mt-1">{errors.greeting_title}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                            Kutipan Pembuka (Highlight)
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={data.greeting_quote}
                                            onChange={(e) => setData('greeting_quote', e.target.value)}
                                            placeholder="Kutipan singkat visi/harapan direktur yang ditampilkan menonjol..."
                                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                        />
                                        {errors.greeting_quote && (
                                            <p className="text-xs text-red-500 mt-1">{errors.greeting_quote}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                    Isi Lengkap Sambutan Direktur
                                </label>
                                <RichEditor
                                    value={data.greeting_content}
                                    onChange={(val) => setData('greeting_content', val)}
                                    placeholder="Tulis sambutan lengkap direktur..."
                                />
                                {errors.greeting_content && (
                                    <p className="text-xs text-red-500 mt-1">{errors.greeting_content}</p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Tab 1: Sejarah & Tonggak */}
                    {activeSection === 'sejarah' && (
                        <div className="space-y-4">
                            {data.milestones.map((m, idx) => (
                                <div
                                    key={idx}
                                    className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-4 shadow-xs"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                            Tonggak #{idx + 1}
                                        </span>
                                        <div className="flex items-center gap-4">
                                            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={Boolean(m.highlight)}
                                                    onChange={(e) => updateMilestone(idx, 'highlight', e.target.checked)}
                                                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                                />
                                                <span>Sorot (Badge Navy)</span>
                                            </label>
                                            {data.milestones.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeMilestone(idx)}
                                                    className="text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
                                                >
                                                    Hapus
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                                Label Era
                                            </label>
                                            <input
                                                type="text"
                                                value={m.era}
                                                onChange={(e) => updateMilestone(idx, 'era', e.target.value)}
                                                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                                Tahun / Periode
                                            </label>
                                            <input
                                                type="text"
                                                value={m.year}
                                                onChange={(e) => updateMilestone(idx, 'year', e.target.value)}
                                                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                                Tag (pisahkan dengan koma)
                                            </label>
                                            <input
                                                type="text"
                                                value={(m.tags || []).join(', ')}
                                                onChange={(e) =>
                                                    updateMilestone(
                                                        idx,
                                                        'tags',
                                                        e.target.value
                                                            .split(',')
                                                            .map((t) => t.trim())
                                                            .filter(Boolean)
                                                    )
                                                }
                                                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                                                placeholder="Contoh: Kurikulum Terapan, Fokus Industri"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                            Judul Tonggak
                                        </label>
                                        <input
                                            type="text"
                                            value={m.title}
                                            onChange={(e) => updateMilestone(idx, 'title', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                                            Deskripsi
                                        </label>
                                        <textarea
                                            rows={2}
                                            value={m.desc}
                                            onChange={(e) => updateMilestone(idx, 'desc', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                                            required
                                        />
                                    </div>
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={addMilestone}
                                className="px-4 py-2.5 rounded-xl border border-dashed border-blue-400 text-blue-600 dark:text-blue-400 text-xs font-bold hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors cursor-pointer"
                            >
                                + Tambah Tonggak Sejarah
                            </button>
                        </div>
                    )}

                    {/* Tab 2: Visi & Pilar Misi */}
                    {activeSection === 'visi-misi' && (
                        <div className="space-y-6">
                            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                                <label className="block text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                                    Pernyataan Visi Institusi
                                </label>
                                <textarea
                                    rows={3}
                                    value={data.vision}
                                    onChange={(e) => setData('vision', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                                    required
                                />
                                {errors.vision && <p className="text-xs text-rose-500 mt-1">{errors.vision}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {data.missionPillars.map((p, idx) => (
                                    <div
                                        key={idx}
                                        className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3 shadow-xs"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                                                Pilar #{idx + 1}
                                            </span>
                                            {data.missionPillars.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removePillar(idx)}
                                                    className="text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
                                                >
                                                    Hapus
                                                </button>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <input
                                                type="text"
                                                value={p.pilar}
                                                onChange={(e) => updatePillar(idx, 'pilar', e.target.value)}
                                                placeholder="PILAR 1"
                                                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                                                required
                                            />
                                            <input
                                                type="text"
                                                value={p.foot || ''}
                                                onChange={(e) => updatePillar(idx, 'foot', e.target.value)}
                                                placeholder="Catatan bawah (opsional)"
                                                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                                            />
                                        </div>
                                        <input
                                            type="text"
                                            value={p.title}
                                            onChange={(e) => updatePillar(idx, 'title', e.target.value)}
                                            placeholder="Judul Pilar Misi"
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                                            required
                                        />
                                        <textarea
                                            rows={2}
                                            value={p.desc}
                                            onChange={(e) => updatePillar(idx, 'desc', e.target.value)}
                                            placeholder="Deskripsi misi"
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                                            required
                                        />
                                    </div>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={addPillar}
                                className="px-4 py-2.5 rounded-xl border border-dashed border-blue-400 text-blue-600 dark:text-blue-400 text-xs font-bold hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors cursor-pointer"
                            >
                                + Tambah Pilar Misi
                            </button>
                        </div>
                    )}

                    {/* Tab 3: Nilai Budaya */}
                    {activeSection === 'budaya' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {data.coreValues.map((val, idx) => (
                                    <div
                                        key={idx}
                                        className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3 shadow-xs"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                                                Nilai #{idx + 1}
                                            </span>
                                            {data.coreValues.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeCoreValue(idx)}
                                                    className="text-xs font-semibold text-rose-600 hover:text-rose-700 cursor-pointer"
                                                >
                                                    Hapus
                                                </button>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-4 gap-2">
                                            <input
                                                type="text"
                                                maxLength={3}
                                                value={val.letter}
                                                onChange={(e) => updateCoreValue(idx, 'letter', e.target.value.toUpperCase())}
                                                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-black text-center"
                                                required
                                            />
                                            <input
                                                type="text"
                                                value={val.name}
                                                onChange={(e) => updateCoreValue(idx, 'name', e.target.value)}
                                                placeholder="Nama Nilai"
                                                className="col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold"
                                                required
                                            />
                                        </div>
                                        <textarea
                                            rows={2}
                                            value={val.desc}
                                            onChange={(e) => updateCoreValue(idx, 'desc', e.target.value)}
                                            placeholder="Deskripsi singkat"
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                                            required
                                        />
                                    </div>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={addCoreValue}
                                className="px-4 py-2.5 rounded-xl border border-dashed border-blue-400 text-blue-600 dark:text-blue-400 text-xs font-bold hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors cursor-pointer"
                            >
                                + Tambah Nilai Budaya
                            </button>
                        </div>
                    )}

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-bold shadow-sm transition-all cursor-pointer"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan Semua Perubahan'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
