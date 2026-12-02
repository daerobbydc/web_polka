import { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';

export default function Show({ ticket, admins = [] }) {
    const { data, setData, put, processing } = useForm({
        status: ticket.status || 'open',
        assigned_to: ticket.assigned_to || '',
    });

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const updateTicket = (e) => {
        e.preventDefault();
        put(`/admin/tickets/${ticket.id}`);
    };

    const handleDelete = () => {
        router.delete(`/admin/tickets/${ticket.id}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
            },
        });
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'open':
                return 'bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400';
            case 'in_progress':
                return 'bg-blue-100 text-blue-700 ring-blue-200 dark:bg-blue-900/30 dark:text-blue-400';
            case 'resolved':
                return 'bg-blue-100 text-blue-700 ring-blue-200 dark:bg-blue-900/30 dark:text-blue-400';
            case 'closed':
                return 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-700 dark:text-slate-300';
            default:
                return 'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-700 dark:text-slate-300';
        }
    };

    const formatDateTime = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <AdminLayout title="Detail Tiket Support">
            <Head title={`Tiket #${ticket.id}: ${ticket.title} - Politeknik Krakatau`} />

            <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pb-20">
                {/* Breadcrumb & Actions */}
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">
                            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Support</span>
                            <span className="text-slate-300">/</span>
                            <span className="text-slate-400">Analysis #{ticket.id}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight leading-tight">Detail Permintaan Bantuan</h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link
                            href="/admin/tickets"
                            className="flex items-center px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all font-medium text-sm"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Kembali
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Ticket Column */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Ticket Body */}
                        <div className="card-premium">
                            <div className="flex items-start justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center text-blue-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800 dark:text-white">{ticket.title}</h3>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
                                            Kategori: <span className="text-blue-500">{ticket.category}</span>
                                        </p>
                                    </div>
                                </div>
                                <span
                                    className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black tracking-widest ring-1 uppercase ${getStatusBadge(ticket.status)}`}
                                >
                                    {ticket.status}
                                </span>
                            </div>

                            <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                                {ticket.description}
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-4">
                                <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Diajukan Pada</p>
                                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200 italic">{formatDateTime(ticket.created_at)}</p>
                                </div>
                                <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Update Terakhir</p>
                                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200 italic">{formatDateTime(ticket.updated_at)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="card-premium">
                            <h3 className="font-bold text-slate-800 dark:text-white mb-6 uppercase tracking-widest text-xs">Informasi Tambahan</h3>
                            <div className="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-xl">
                                <div className="flex gap-4">
                                    <div className="shrink-0 w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-amber-600">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-amber-800 dark:text-amber-400">
                                            Prioritas: {ticket.priority?.toUpperCase()}
                                        </p>
                                        <p className="text-xs text-amber-600 dark:text-amber-500/80 mt-1 leading-relaxed italic">
                                            Prioritas ini ditentukan berdasarkan kategori dan bobot masalah yang diajukan oleh pengguna.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* User Info */}
                        <div className="card-premium">
                            <h3 className="font-bold text-slate-800 dark:text-white mb-6 text-xs uppercase tracking-widest">Pembuat Tiket</h3>
                            <div className="text-center">
                                <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-700 mx-auto flex items-center justify-center text-2xl font-black text-slate-500 border-4 border-white dark:border-slate-800 shadow-lg">
                                    {ticket.user?.name?.charAt(0) || 'U'}
                                </div>
                                <h4 className="text-lg font-bold text-slate-800 dark:text-white mt-4">{ticket.user?.name}</h4>
                                <p className="text-xs text-slate-400 font-medium italic mt-1">{ticket.user?.email}</p>
                            </div>
                        </div>

                        {/* Control Panel */}
                        <div className="card-premium">
                            <h3 className="font-bold text-slate-800 dark:text-white mb-6 text-xs uppercase tracking-widest">Panel Kontrol</h3>
                            <form onSubmit={updateTicket} className="space-y-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Update Status</label>
                                        <select
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                            className="input-premium py-2.5 text-xs font-bold"
                                        >
                                            <option value="open">Terbuka (Open)</option>
                                            <option value="in_progress">Diproses (Progress)</option>
                                            <option value="resolved">Selesai (Resolved)</option>
                                            <option value="closed">Ditutup (Closed)</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Ditugaskan Ke</label>
                                        <select
                                            value={data.assigned_to}
                                            onChange={(e) => setData('assigned_to', e.target.value)}
                                            className="input-premium py-2.5 text-xs font-bold"
                                        >
                                            <option value="">--- Pilih Admin ---</option>
                                            {admins.map((admin) => (
                                                <option key={admin.id} value={admin.id}>
                                                    {admin.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 border-b-4 border-blue-800 uppercase tracking-widest text-[10px] disabled:opacity-50"
                                    >
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>
                                </div>
                            </form>

                            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteModal(true)}
                                    className="w-full py-3 text-rose-500 font-bold text-[10px] uppercase tracking-widest border-2 border-rose-100 dark:border-rose-900/30 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all"
                                >
                                    Hapus Tiket
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <DeleteConfirmModal
                show={showDeleteModal}
                title="Hapus Tiket?"
                message={`Apakah Anda yakin ingin menghapus tiket #${ticket.id}: '${ticket.title}'? Tindakan ini tidak dapat dibatalkan.`}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
