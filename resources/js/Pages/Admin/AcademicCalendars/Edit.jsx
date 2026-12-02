import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ academicCalendar }) {
    const { data, setData, put, processing, errors } = useForm({
        title: academicCalendar.title || '',
        start_date: academicCalendar.start_date ? academicCalendar.start_date.slice(0, 10) : '',
        end_date: academicCalendar.end_date ? academicCalendar.end_date.slice(0, 10) : '',
        description: academicCalendar.description || '',
        event_type: academicCalendar.event_type || 'registration',
        academic_year: academicCalendar.academic_year || '',
        semester: academicCalendar.semester || 'ganjil',
        priority: academicCalendar.priority ?? 0,
        is_active: Boolean(academicCalendar.is_active),
    });

    function submit(e) {
        e.preventDefault();
        put(`/admin/academic-calendars/${academicCalendar.id}`);
    }

    return (
        <AdminLayout title="Edit Event Kalender">
            <Head title={`Edit Event - ${academicCalendar.title}`} />

            <div className="max-w-6xl mx-auto pb-20">
                {/* Sticky Top Header */}
                <div className="sticky-header flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Kalender</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Sunting Event</span>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">
                            Sunting: {academicCalendar.title}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/academic-calendars"
                            className="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
                        >
                            Batalkan
                        </Link>

                        <button
                            type="submit"
                            form="calendarForm"
                            disabled={processing}
                            className="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden disabled:opacity-50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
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

                <form id="calendarForm" onSubmit={submit} className="space-y-8 animate-fade-in">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Info Column */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                        Nama Kegiatan / Event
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

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="start_date" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 text-blue-500">
                                            Tanggal Mulai
                                        </label>
                                        <input
                                            type="date"
                                            id="start_date"
                                            value={data.start_date}
                                            onChange={(e) => setData('start_date', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.start_date && <p className="text-red-500 text-xs mt-2">{errors.start_date}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="end_date" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 text-rose-500">
                                            Tanggal Selesai
                                        </label>
                                        <input
                                            type="date"
                                            id="end_date"
                                            value={data.end_date}
                                            onChange={(e) => setData('end_date', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.end_date && <p className="text-red-500 text-xs mt-2">{errors.end_date}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                        Deskripsi Detail (Opsional)
                                    </label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows="4"
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                    ></textarea>
                                    {errors.description && <p className="text-red-500 text-xs mt-2">{errors.description}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Column */}
                        <div className="lg:col-span-4 space-y-6">
                            {/* Classification Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                                    <svg className="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                                        />
                                    </svg>
                                    Klasifikasi Event
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="event_type" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                            Tipe Kegiatan
                                        </label>
                                        <select
                                            id="event_type"
                                            value={data.event_type}
                                            onChange={(e) => setData('event_type', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        >
                                            <option value="registration">Pendaftaran</option>
                                            <option value="lecture">Perkuliahan</option>
                                            <option value="mid_exam">UTS</option>
                                            <option value="final_exam">UAS</option>
                                            <option value="holiday">Libur</option>
                                            <option value="graduation">Wisuda</option>
                                            <option value="other">Lainnya</option>
                                        </select>
                                        {errors.event_type && <p className="text-red-500 text-xs mt-2">{errors.event_type}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="academic_year" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                            Tahun Akademik
                                        </label>
                                        <input
                                            type="text"
                                            id="academic_year"
                                            value={data.academic_year}
                                            onChange={(e) => setData('academic_year', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                        {errors.academic_year && <p className="text-red-500 text-xs mt-2">{errors.academic_year}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="semester" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                            Semester
                                        </label>
                                        <select
                                            id="semester"
                                            value={data.semester}
                                            onChange={(e) => setData('semester', e.target.value)}
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        >
                                            <option value="ganjil">Ganjil</option>
                                            <option value="genap">Genap</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Settings Card */}
                            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                                <h3 className="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                                    <svg className="w-5 h-5 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                        />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Pengaturan
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="priority" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                                            Prioritas Tampilan
                                        </label>
                                        <input
                                            type="number"
                                            id="priority"
                                            value={data.priority}
                                            onChange={(e) => setData('priority', e.target.value)}
                                            min="0"
                                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                            required
                                        />
                                        <p className="text-[10px] text-slate-400 mt-1 italic">*Angka kecil tampil lebih dulu</p>
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                                        <div>
                                            <span className="block font-semibold text-slate-700 dark:text-slate-200 text-sm">Status Aktif</span>
                                            <span className="text-xs text-slate-500 italic">Tampilkan di kalender publik</span>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={data.is_active}
                                                onChange={(e) => setData('is_active', e.target.checked)}
                                                className="sr-only peer"
                                            />
                                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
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
