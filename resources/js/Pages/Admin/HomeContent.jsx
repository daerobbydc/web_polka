import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const ICON_PRESETS = [
    { label: 'Centang / Sertifikasi', value: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    { label: 'Laboratorium / Praktik', value: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z' },
    { label: 'Karier / Kemitraan', value: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { label: 'Grafik Pertumbuhan', value: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' },
    { label: 'Akademik / Wisuda', value: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z' },
];

export default function HomeContent({ homeContent = {}, statistics = {} }) {
    const [activeTab, setActiveTab] = useState('hero');

    const { data, setData, post, processing, errors } = useForm({
        hero_badge: homeContent.hero_badge || '',
        hero_title: homeContent.hero_title || '',
        hero_title_highlight: homeContent.hero_title_highlight || '',
        hero_subtitle: homeContent.hero_subtitle || '',
        hero_primary_btn_text: homeContent.hero_primary_btn_text || '',
        hero_secondary_btn_text: homeContent.hero_secondary_btn_text || '',
        hero_secondary_btn_url: homeContent.hero_secondary_btn_url || '/program-studi',
        hero_tertiary_btn_text: homeContent.hero_tertiary_btn_text || '',
        hero_tertiary_btn_url: homeContent.hero_tertiary_btn_url || '/akademik',
        hero_trust_1: homeContent.hero_trust_1 || '',
        hero_trust_2: homeContent.hero_trust_2 || '',

        programs_eyebrow: homeContent.programs_eyebrow || '',
        programs_title: homeContent.programs_title || '',
        programs_subtitle: homeContent.programs_subtitle || '',
        programs_badge_image: homeContent.programs_badge_image || '',
        programs_chip_1: homeContent.programs_chip_1 || '',
        programs_chip_2: homeContent.programs_chip_2 || '',

        advantages_eyebrow: homeContent.advantages_eyebrow || '',
        advantages_title: homeContent.advantages_title || '',
        advantages_subtitle: homeContent.advantages_subtitle || '',
        advantages: Array.isArray(homeContent.advantages) ? homeContent.advantages : [],

        quote_badge: homeContent.quote_badge || '',
        quote_default_author: homeContent.quote_default_author || '',
        quote_default_role: homeContent.quote_default_role || '',
        quote_default_text: homeContent.quote_default_text || '',
        partners_title: homeContent.partners_title || '',
        help_title: homeContent.help_title || '',
        help_subtitle: homeContent.help_subtitle || '',

        statistics: {
            mahasiswa: statistics.mahasiswa || { value: 2500, suffix: '+', label: 'Mahasiswa Aktif', sub: '' },
            dosen: statistics.dosen || { value: 150, suffix: '+', label: 'Dosen Berkualitas', sub: '' },
            kepuasan: statistics.kepuasan || { value: 95, suffix: '%', label: 'Tingkat Kepuasan', sub: '' },
            mitra: statistics.mitra || { value: 50, suffix: '+', label: 'Mitra Industri', sub: '' },
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/beranda-konten', { preserveScroll: true });
    };

    const updateStat = (key, field, value) => {
        setData('statistics', {
            ...data.statistics,
            [key]: {
                ...data.statistics[key],
                [field]: field === 'value' ? Number(value) : value,
            },
        });
    };

    const updateAdvantage = (index, field, value) => {
        const next = [...data.advantages];
        next[index] = { ...next[index], [field]: value };
        setData('advantages', next);
    };

    const addAdvantage = () => {
        setData('advantages', [
            ...data.advantages,
            { title: '', desc: '', icon: ICON_PRESETS[0].value },
        ]);
    };

    const removeAdvantage = (index) => {
        if (data.advantages.length <= 1) return;
        setData('advantages', data.advantages.filter((_, i) => i !== index));
    };

    const tabs = [
        { id: 'hero', label: 'Hero & Tombol CTA' },
        { id: 'stats', label: 'Statistik Beranda' },
        { id: 'programs', label: 'Prodi & Keunggulan' },
        { id: 'footer_sections', label: 'Sambutan, Mitra & Bantuan' },
    ];

    return (
        <AdminLayout title="Konten Beranda">
            <Head title="Kelola Konten Beranda" />

            <div className="max-w-5xl mx-auto">
                <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                            Pengelolaan Konten Beranda
                        </h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            Ubah seluruh teks Hero, statistik, kartu keunggulan, dan bagian sambutan beranda tanpa hardcode.
                        </p>
                    </div>
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
                    >
                        <span>Lihat Beranda</span>
                        <span>↗</span>
                    </a>
                </div>

                {/* Tab Bar */}
                <div className="flex flex-wrap gap-2 mb-6 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                activeTab === tab.id
                                    ? 'bg-[#0a192f] text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* TAB 1: HERO */}
                    {activeTab === 'hero' && (
                        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                            <div>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">Hero Section</h2>
                                <p className="text-xs text-slate-500 mt-0.5">Teks utama, tombol aksi, dan indikator kepercayaan di bagian atas landing page.</p>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Badge Atas Hero</label>
                                <input
                                    type="text"
                                    value={data.hero_badge}
                                    onChange={(e) => setData('hero_badge', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                />
                                {errors.hero_badge && <p className="text-xs text-red-500 mt-1">{errors.hero_badge}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Judul Utama (Putih)</label>
                                    <input
                                        type="text"
                                        value={data.hero_title}
                                        onChange={(e) => setData('hero_title', e.target.value)}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Highlight Judul (Amber)</label>
                                    <input
                                        type="text"
                                        value={data.hero_title_highlight}
                                        onChange={(e) => setData('hero_title_highlight', e.target.value)}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Subjudul Hero</label>
                                <textarea
                                    rows={3}
                                    value={data.hero_subtitle}
                                    onChange={(e) => setData('hero_subtitle', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Teks Tombol Utama (PMB)</label>
                                    <input
                                        type="text"
                                        value={data.hero_primary_btn_text}
                                        onChange={(e) => setData('hero_primary_btn_text', e.target.value)}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Tombol Kedua (Label &amp; URL)</label>
                                    <input
                                        type="text"
                                        value={data.hero_secondary_btn_text}
                                        onChange={(e) => setData('hero_secondary_btn_text', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm mb-2"
                                        placeholder="Label"
                                    />
                                    <input
                                        type="text"
                                        value={data.hero_secondary_btn_url}
                                        onChange={(e) => setData('hero_secondary_btn_url', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                                        placeholder="/program-studi"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Tombol Ketiga (Label &amp; URL)</label>
                                    <input
                                        type="text"
                                        value={data.hero_tertiary_btn_text}
                                        onChange={(e) => setData('hero_tertiary_btn_text', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm mb-2"
                                        placeholder="Label"
                                    />
                                    <input
                                        type="text"
                                        value={data.hero_tertiary_btn_url}
                                        onChange={(e) => setData('hero_tertiary_btn_url', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                                        placeholder="/akademik"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Indikator Status 1</label>
                                    <input
                                        type="text"
                                        value={data.hero_trust_1}
                                        onChange={(e) => setData('hero_trust_1', e.target.value)}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Indikator Status 2</label>
                                    <input
                                        type="text"
                                        value={data.hero_trust_2}
                                        onChange={(e) => setData('hero_trust_2', e.target.value)}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 2: STATS */}
                    {activeTab === 'stats' && (
                        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                            <div>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">Statistik Beranda (4 Kolom)</h2>
                                <p className="text-xs text-slate-500 mt-0.5">Kelola angka, suffix, label, dan keterangan kecil di kartu statistik bawah hero.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {['mahasiswa', 'dosen', 'kepuasan', 'mitra'].map((key, idx) => {
                                    const stat = data.statistics[key] || {};
                                    return (
                                        <div key={key} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                                            <div className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-amber-400">
                                                Statistik #{idx + 1} ({key})
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div>
                                                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Angka</label>
                                                    <input
                                                        type="number"
                                                        value={stat.value ?? 0}
                                                        onChange={(e) => updateStat(key, 'value', e.target.value)}
                                                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Suffix (+, %)</label>
                                                    <input
                                                        type="text"
                                                        value={stat.suffix ?? ''}
                                                        onChange={(e) => updateStat(key, 'suffix', e.target.value)}
                                                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-bold text-slate-500 mb-1">Label Utama</label>
                                                <input
                                                    type="text"
                                                    value={stat.label ?? ''}
                                                    onChange={(e) => updateStat(key, 'label', e.target.value)}
                                                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-bold text-slate-500 mb-1">Sub-keterangan</label>
                                                <input
                                                    type="text"
                                                    value={stat.sub ?? ''}
                                                    onChange={(e) => updateStat(key, 'sub', e.target.value)}
                                                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* TAB 3: PROGRAMS & ADVANTAGES */}
                    {activeTab === 'programs' && (
                        <div className="space-y-6">
                            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">Header &amp; Label Section Program Studi</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Eyebrow Section</label>
                                        <input
                                            type="text"
                                            value={data.programs_eyebrow}
                                            onChange={(e) => setData('programs_eyebrow', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul Section</label>
                                        <input
                                            type="text"
                                            value={data.programs_title}
                                            onChange={(e) => setData('programs_title', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Subjudul Section Prodi</label>
                                    <input
                                        type="text"
                                        value={data.programs_subtitle}
                                        onChange={(e) => setData('programs_subtitle', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Label Gambar Prodi</label>
                                        <input
                                            type="text"
                                            value={data.programs_badge_image}
                                            onChange={(e) => setData('programs_badge_image', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Chip Highlight 1</label>
                                        <input
                                            type="text"
                                            value={data.programs_chip_1}
                                            onChange={(e) => setData('programs_chip_1', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Chip Highlight 2</label>
                                        <input
                                            type="text"
                                            value={data.programs_chip_2}
                                            onChange={(e) => setData('programs_chip_2', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-base font-bold text-slate-900 dark:text-white">Keunggulan Institusi (Mengapa Memilih Kami)</h2>
                                        <p className="text-xs text-slate-500 mt-0.5">Kelola judul section dan daftar kartu keunggulan.</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addAdvantage}
                                        className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                                    >
                                        + Tambah Kartu
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Eyebrow</label>
                                        <input
                                            type="text"
                                            value={data.advantages_eyebrow}
                                            onChange={(e) => setData('advantages_eyebrow', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul Section</label>
                                        <input
                                            type="text"
                                            value={data.advantages_title}
                                            onChange={(e) => setData('advantages_title', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Subjudul</label>
                                    <input
                                        type="text"
                                        value={data.advantages_subtitle}
                                        onChange={(e) => setData('advantages_subtitle', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                                    {data.advantages.map((adv, idx) => (
                                        <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-bold text-slate-500">Kartu #{idx + 1}</span>
                                                {data.advantages.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeAdvantage(idx)}
                                                        className="text-xs font-bold text-red-500 hover:underline cursor-pointer"
                                                    >
                                                        Hapus
                                                    </button>
                                                )}
                                            </div>
                                            <input
                                                type="text"
                                                value={adv.title}
                                                onChange={(e) => updateAdvantage(idx, 'title', e.target.value)}
                                                placeholder="Judul keunggulan"
                                                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                                            />
                                            <textarea
                                                rows={2}
                                                value={adv.desc}
                                                onChange={(e) => updateAdvantage(idx, 'desc', e.target.value)}
                                                placeholder="Deskripsi singkat"
                                                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                                            />
                                            <select
                                                value={adv.icon}
                                                onChange={(e) => updateAdvantage(idx, 'icon', e.target.value)}
                                                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                                            >
                                                {ICON_PRESETS.map((preset) => (
                                                    <option key={preset.label} value={preset.value}>
                                                        Ikon: {preset.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB 4: QUOTE, PARTNERS & HELP */}
                    {activeTab === 'footer_sections' && (
                        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                            <h2 className="text-base font-bold text-slate-900 dark:text-white">Section Sambutan, Mitra &amp; Bantuan</h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Badge Kutipan</label>
                                    <input
                                        type="text"
                                        value={data.quote_badge}
                                        onChange={(e) => setData('quote_badge', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Default (Jika Testimoni Kosong)</label>
                                    <input
                                        type="text"
                                        value={data.quote_default_author}
                                        onChange={(e) => setData('quote_default_author', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Jabatan/Subteks Default</label>
                                    <input
                                        type="text"
                                        value={data.quote_default_role}
                                        onChange={(e) => setData('quote_default_role', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Kutipan Default (Jika Testimoni Kosong)</label>
                                <textarea
                                    rows={3}
                                    value={data.quote_default_text}
                                    onChange={(e) => setData('quote_default_text', e.target.value)}
                                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                />
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul Carousel Mitra</label>
                                    <input
                                        type="text"
                                        value={data.partners_title}
                                        onChange={(e) => setData('partners_title', e.target.value)}
                                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul Strip Bantuan</label>
                                        <input
                                            type="text"
                                            value={data.help_title}
                                            onChange={(e) => setData('help_title', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Subjudul Strip Bantuan</label>
                                        <input
                                            type="text"
                                            value={data.help_subtitle}
                                            onChange={(e) => setData('help_subtitle', e.target.value)}
                                            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-3 rounded-xl bg-[#0a192f] hover:bg-[#132b52] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-sm shadow-md transition-all disabled:opacity-60 cursor-pointer"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan Semua Perubahan'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
