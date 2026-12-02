import { useState, useMemo } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const icons = [
    '📍', '📞', '✉️', '🕒', '🏢', '🏠', '📱', '💼',
    '👥', '🎓', '📚', '💡', '🌐', '🔗', '📋', '📝',
    '🏆', '🎯', '🚀', '💎', '⭐', '🌟', '✨', '🔥',
    '📌', '🏛️', '🏬', '🏭', '🏫', '🏪', '📡', '📢',
    '💬', '🌍', '🛠️', '⚖️', '🚲', '🚗', '🛂', '🎟️',
];

export default function Edit({ contactInfo }) {
    const { data, setData, put, processing, errors } = useForm({
        type: contactInfo.type || '',
        label: contactInfo.label || '',
        icon: contactInfo.icon || '📍',
        value: contactInfo.value || '',
        sort_order: contactInfo.sort_order ?? 0,
        is_active: Boolean(contactInfo.is_active),
    });

    const [showIconModal, setShowIconModal] = useState(false);
    const [iconSearch, setIconSearch] = useState('');
    const [selectedModalIcon, setSelectedModalIcon] = useState(contactInfo.icon || '📍');

    const filteredIcons = useMemo(() => {
        if (!iconSearch) return icons;
        return icons.filter((i) => i.includes(iconSearch));
    }, [iconSearch]);

    const openIconPicker = () => {
        setSelectedModalIcon(data.icon || '📍');
        setShowIconModal(true);
    };

    const selectIcon = (ico) => {
        setSelectedModalIcon(ico);
    };

    const confirmIconChoice = () => {
        setData('icon', selectedModalIcon);
        setShowIconModal(false);
    };

    const submit = (e) => {
        e?.preventDefault();
        put(`/admin/contact-infos/${contactInfo.id}`);
    };

    return (
        <AdminLayout title="Edit Info Kontak">
            <Head title={`Edit Info Kontak: ${contactInfo.label} - Politeknik Krakatau`} />

            <div className="max-w-4xl mx-auto space-y-6">
                {/* Sticky Top Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Kontak</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Sunting Info</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">
                            Sunting: {contactInfo.label}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/contact-infos"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="button"
                            onClick={submit}
                            disabled={processing}
                            className="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden disabled:opacity-50"
                        >
                            <span className="relative flex items-center gap-2 text-sm">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </span>
                        </button>
                    </div>
                </div>

                <form onSubmit={submit}>
                    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none">
                        <div className="p-8 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-none mr-5">
                                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-800 dark:text-white">Edit Konfigurasi</h2>
                                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider italic text-[10px]">
                                            Detail Informasi Kontak
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
                                        ID: #INF-{contactInfo.id}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                {/* Basic Config */}
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                                            TIPE INFORMASI
                                        </label>
                                        <select
                                            value={data.type}
                                            onChange={(e) => setData('type', e.target.value)}
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-bold text-slate-700 dark:text-slate-200"
                                            required
                                        >
                                            <option value="address">📍 Alamat Fisik</option>
                                            <option value="phone">📞 Telepon / WhatsApp</option>
                                            <option value="email">✉️ Email Resmi</option>
                                            <option value="hours">🕒 Jam Operasional</option>
                                            <option value="social">🌐 Media Sosial</option>
                                        </select>
                                        {errors.type && <div className="text-rose-500 text-xs mt-1">{errors.type}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                                            LABEL / NAMA
                                        </label>
                                        <input
                                            type="text"
                                            value={data.label}
                                            onChange={(e) => setData('label', e.target.value)}
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-bold text-slate-700 dark:text-slate-200 placeholder-slate-300"
                                            placeholder="Contoh: Kantor Pelayanan Mahasiswa"
                                            required
                                        />
                                        {errors.label && <div className="text-rose-500 text-xs mt-1">{errors.label}</div>}
                                    </div>

                                    <div>
                                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                                            IKON VISUAL
                                        </label>
                                        <div className="flex space-x-2">
                                            <input
                                                type="text"
                                                value={data.icon}
                                                onChange={(e) => setData('icon', e.target.value)}
                                                className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-2xl text-center outline-none text-slate-700 dark:text-slate-200"
                                                readOnly
                                            />
                                            <button
                                                type="button"
                                                onClick={openIconPicker}
                                                className="px-5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-all font-black text-[10px] uppercase tracking-widest border border-slate-200 dark:border-slate-600"
                                            >
                                                GANTI
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Additional Config */}
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                                            NILAI KONTEN
                                        </label>
                                        <textarea
                                            value={data.value}
                                            onChange={(e) => setData('value', e.target.value)}
                                            rows={3}
                                            className="w-full px-4 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-medium text-slate-700 dark:text-slate-200 placeholder-slate-300 resize-none"
                                            placeholder="Masukkan detail informasi di sini..."
                                            required
                                        />
                                        {errors.value && <div className="text-rose-500 text-xs mt-1">{errors.value}</div>}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                                                URUTAN
                                            </label>
                                            <input
                                                type="number"
                                                value={data.sort_order}
                                                onChange={(e) => setData('sort_order', e.target.value)}
                                                min="0"
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-bold text-slate-700 dark:text-slate-200"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">
                                                STATUS
                                            </label>
                                            <label className="flex items-center cursor-pointer p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all group">
                                                <input
                                                    type="checkbox"
                                                    checked={data.is_active}
                                                    onChange={(e) => setData('is_active', e.target.checked)}
                                                    className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                                                />
                                                <span className="ml-3 text-sm font-bold text-slate-500 uppercase tracking-widest group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors">
                                                    AKTIF
                                                </span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            {/* Icon Picker Modal */}
            {showIconModal && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-xl shadow-2xl overflow-hidden animate-fade-in">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                            <h3 className="font-black text-slate-800 dark:text-white uppercase tracking-widest text-sm flex items-center">
                                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                PILIH IKON VISUAL
                            </h3>
                            <button type="button" onClick={() => setShowIconModal(false)} className="text-slate-400 hover:text-rose-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="p-6">
                            <input
                                type="text"
                                value={iconSearch}
                                onChange={(e) => setIconSearch(e.target.value)}
                                placeholder="Cari ikon..."
                                className="w-full px-5 py-3 bg-slate-100 dark:bg-slate-700 rounded-xl border-none focus:ring-4 focus:ring-blue-600/10 outline-none mb-6 font-bold text-slate-700 dark:text-slate-200"
                            />
                            <div className="grid grid-cols-6 gap-3 max-h-80 overflow-y-auto p-2 scrollbar-thin">
                                {filteredIcons.map((ico) => (
                                    <div
                                        key={ico}
                                        onClick={() => selectIcon(ico)}
                                        className={`aspect-square flex items-center justify-center text-2xl cursor-pointer rounded-xl transition-all duration-300 ${
                                            selectedModalIcon === ico
                                                ? 'bg-blue-100 border-2 border-blue-600 scale-105'
                                                : 'bg-white dark:bg-slate-750 border border-slate-100 dark:border-slate-700 hover:bg-blue-50 hover:scale-110'
                                        }`}
                                    >
                                        {ico}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-700 flex justify-end">
                            <button
                                type="button"
                                onClick={confirmIconChoice}
                                className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-bold text-xs uppercase tracking-widest shadow-lg shadow-blue-600/20"
                            >
                                KONFIRMASI PILIHAN
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
