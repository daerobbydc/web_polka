import { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';

const typeStyles = {
    registration: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    lecture: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    mid_exam: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    final_exam: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400',
    holiday: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    graduation: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
};

const typeLabels = {
    registration: 'Pendaftaran',
    lecture: 'Perkuliahan',
    mid_exam: 'UTS',
    final_exam: 'UAS',
    holiday: 'Libur',
    graduation: 'Wisuda',
    other: 'Lainnya',
};

export default function Index({ events }) {
    const currentYear = new Date().getFullYear();
    const defaultAcademicYear = `${currentYear}/${currentYear + 1}`;

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);
    const [showTemplateModal, setShowTemplateModal] = useState(false);

    const quickForm = useForm({
        title: '',
        event_type: 'lecture',
        start_date: '',
        end_date: '',
        academic_year: defaultAcademicYear,
        semester: 'ganjil',
        is_active: true,
        priority: 0,
    });

    const templateForm = useForm({
        academic_year: defaultAcademicYear,
        semester: 'ganjil',
        lecture_start: '',
    });

    function submitQuick(e) {
        e.preventDefault();
        quickForm.post('/admin/academic-calendars', {
            preserveScroll: true,
            onSuccess: () => {
                quickForm.setData({
                    ...quickForm.data,
                    title: '',
                    start_date: '',
                    end_date: '',
                });
            },
        });
    }

    function submitTemplate(e) {
        e.preventDefault();
        templateForm.post('/admin/academic-calendars/template', {
            preserveScroll: true,
            onSuccess: () => {
                setShowTemplateModal(false);
                templateForm.reset('lecture_start');
            },
        });
    }

    function confirmDelete(event) {
        setItemToDelete(event);
        setIsDeleteModalOpen(true);
    }

    function handleDelete() {
        if (itemToDelete) {
            router.delete(`/admin/academic-calendars/${itemToDelete.id}`, {
                onSuccess: () => {
                    setIsDeleteModalOpen(false);
                    setItemToDelete(null);
                },
            });
        }
    }

    return (
        <AdminLayout title="Kalender Akademik">
            <Head title="Kalender Akademik - Politeknik Krakatau" />

            <div className="space-y-8 animate-fade-in">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Jadwal Akademik</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">Kelola siklus perkuliahan, ujian, dan kegiatan kampus dengan cepat</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setShowTemplateModal(true)}
                            className="flex items-center justify-center px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-all shadow-sm active:scale-95 text-sm cursor-pointer"
                        >
                            ⚡ Template 1 Semester
                        </button>
                        <Link
                            href="/admin/academic-calendars/create"
                            className="flex items-center justify-center px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25 active:scale-95 group text-sm"
                        >
                            <svg className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                            </svg>
                            Form Lengkap
                        </Link>
                    </div>
                </div>

                {/* Quick-Add 1-Row Bar */}
                <form
                    onSubmit={submitQuick}
                    className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-amber-400">
                            ⚡ Input Cepat Agenda (1 Baris)
                        </span>
                        <div className="flex items-center gap-2 text-xs">
                            <input
                                type="text"
                                value={quickForm.data.academic_year}
                                onChange={(e) => quickForm.setData('academic_year', e.target.value)}
                                className="w-24 px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200"
                                title="Tahun Akademik"
                            />
                            <select
                                value={quickForm.data.semester}
                                onChange={(e) => quickForm.setData('semester', e.target.value)}
                                className="px-2.5 py-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200"
                            >
                                <option value="ganjil">Ganjil</option>
                                <option value="genap">Genap</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                        <div className="md:col-span-4">
                            <label className="block text-[11px] font-bold text-slate-500 mb-1">Nama Kegiatan *</label>
                            <input
                                type="text"
                                required
                                value={quickForm.data.title}
                                onChange={(e) => quickForm.setData('title', e.target.value)}
                                placeholder="Contoh: Pengisian KRS / UTS / Wisuda"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-white"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-500 mb-1">Tipe *</label>
                            <select
                                value={quickForm.data.event_type}
                                onChange={(e) => quickForm.setData('event_type', e.target.value)}
                                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-white"
                            >
                                <option value="registration">Pendaftaran</option>
                                <option value="lecture">Perkuliahan</option>
                                <option value="mid_exam">UTS</option>
                                <option value="final_exam">UAS</option>
                                <option value="holiday">Libur</option>
                                <option value="graduation">Wisuda</option>
                                <option value="other">Lainnya</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-500 mb-1">Mulai *</label>
                            <input
                                type="date"
                                required
                                value={quickForm.data.start_date}
                                onChange={(e) => quickForm.setData('start_date', e.target.value)}
                                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-white"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-[11px] font-bold text-slate-500 mb-1">Selesai (Opsional)</label>
                            <input
                                type="date"
                                value={quickForm.data.end_date}
                                onChange={(e) => quickForm.setData('end_date', e.target.value)}
                                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-800 dark:text-white"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                disabled={quickForm.processing}
                                className="w-full py-2.5 px-4 rounded-xl bg-[#061844] hover:bg-blue-700 dark:bg-blue-600 text-white font-bold text-sm transition-colors disabled:opacity-50 cursor-pointer"
                            >
                                {quickForm.processing ? 'Menyimpan...' : '+ Tambah Cepat'}
                            </button>
                        </div>
                    </div>
                </form>

                {/* Template 1 Semester Modal */}
                {showTemplateModal && (
                    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
                        <div className="bg-white dark:bg-slate-900 rounded-xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-700 shadow-2xl space-y-5">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                                    ⚡ Generate Template 1 Semester
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setShowTemplateModal(false)}
                                    className="text-slate-400 hover:text-slate-600 text-xl font-bold cursor-pointer"
                                >
                                    ×
                                </button>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Otomatis membuat 6 agenda standar (Registrasi/KRS, Awal Kuliah, UTS, UAS, Pengumuman Nilai, dan Libur Semester) berdasarkan tanggal mulai kuliah.
                            </p>
                            <form onSubmit={submitTemplate} className="space-y-4">
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Tahun Akademik</label>
                                        <input
                                            type="text"
                                            required
                                            value={templateForm.data.academic_year}
                                            onChange={(e) => templateForm.setData('academic_year', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Semester</label>
                                        <select
                                            value={templateForm.data.semester}
                                            onChange={(e) => templateForm.setData('semester', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                                        >
                                            <option value="ganjil">Ganjil</option>
                                            <option value="genap">Genap</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Tanggal Mulai Perkuliahan *</label>
                                    <input
                                        type="date"
                                        required
                                        value={templateForm.data.lecture_start}
                                        onChange={(e) => templateForm.setData('lecture_start', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                                    />
                                </div>
                                <div className="flex justify-end gap-2 pt-2">
                                    <button
                                        type="button"
                                        onClick={() => setShowTemplateModal(false)}
                                        className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={templateForm.processing}
                                        className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                                    >
                                        {templateForm.processing ? 'Membuat...' : 'Generate 6 Agenda'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Event</div>
                        <div className="text-3xl font-black text-slate-800 dark:text-white">{events.total}</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">Pendaftaran</div>
                        <div className="text-3xl font-black text-slate-800 dark:text-white">
                            {events.data.filter((e) => e.event_type === 'registration').length}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2">Perkuliahan</div>
                        <div className="text-3xl font-black text-slate-800 dark:text-white">
                            {events.data.filter((e) => e.event_type === 'lecture').length}
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2">Ujian (UTS/UAS)</div>
                        <div className="text-3xl font-black text-slate-800 dark:text-white">
                            {events.data.filter((e) => ['mid_exam', 'final_exam'].includes(e.event_type)).length}
                        </div>
                    </div>
                </div>

                {/* Main Table */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-900/50">
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Detail Kegiatan</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Tipe Event</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Periode Jadwal</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Semester</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                {events.data.map((event) => (
                                    <tr key={event.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-slate-700 dark:text-white text-base">{event.title}</div>
                                            <div className="text-xs text-slate-400 mt-0.5">{event.academic_year}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                                    typeStyles[event.event_type] || 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300'
                                                }`}
                                            >
                                                {typeLabels[event.event_type] || 'Lainnya'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="inline-flex flex-col items-center">
                                                <span className="text-sm font-bold text-slate-700 dark:text-white">
                                                    {event.start_date
                                                        ? new Date(event.start_date).toLocaleDateString('id-ID', {
                                                              day: 'numeric',
                                                              month: 'short',
                                                              year: 'numeric',
                                                          })
                                                        : '-'}
                                                </span>
                                                {event.start_date !== event.end_date && (
                                                    <>
                                                        <span className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">— s/d —</span>
                                                        <span className="text-sm font-bold text-slate-700 dark:text-white">
                                                            {event.end_date
                                                                ? new Date(event.end_date).toLocaleDateString('id-ID', {
                                                                      day: 'numeric',
                                                                      month: 'short',
                                                                      year: 'numeric',
                                                                  })
                                                                : '-'}
                                                        </span>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 italic capitalize">
                                                {event.semester}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span
                                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    event.is_active
                                                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                                                        : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-400'
                                                }`}
                                            >
                                                {event.is_active ? 'Aktif' : 'Non-Aktif'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/admin/academic-calendars/${event.id}/edit`}
                                                    className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-colors"
                                                    title="Edit"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                        />
                                                    </svg>
                                                </Link>
                                                <button
                                                    onClick={() => confirmDelete(event)}
                                                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-xl transition-colors"
                                                    title="Hapus"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                        />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {events.data.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-20 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="w-20 h-20 rounded-full bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center text-slate-300 mb-4">
                                                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            strokeWidth="2"
                                                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                        />
                                                    </svg>
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Belum Ada Jadwal</h3>
                                                <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-xs mx-auto">
                                                    Kalender akademik Anda masih kosong. Mari tambahkan kegiatan akademik pertama kampus.
                                                </p>
                                                <Link
                                                    href="/admin/academic-calendars/create"
                                                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25"
                                                >
                                                    Buat Event Pertama
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <AdminPagination links={events.links} />
                </div>
            </div>

            <DeleteConfirmModal
                show={isDeleteModalOpen}
                title="Hapus Event Kalender"
                message={`Apakah Anda yakin ingin menghapus jadwal '${itemToDelete?.title}'? Tindakan ini tidak dapat dibatalkan.`}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
