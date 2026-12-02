import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';
import BulkActionBar from '@/Components/Admin/BulkActionBar';

export default function Index({ tickets, filters, assignedAgents }) {
    const [selectedIds, setSelectedIds] = useState([]);
    const [filterForm, setFilterForm] = useState({
        status: filters?.status || '',
        priority: filters?.priority || '',
        category: filters?.category || '',
        search: filters?.search || '',
    });

    const rows = tickets?.data || [];
    const allSelected = rows.length > 0 && selectedIds.length === rows.length;

    const toggleSelectAll = () => {
        setSelectedIds(allSelected ? [] : rows.map((r) => r.id));
    };

    const toggleSelect = (id) => {
        setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    };

    const runBulkAction = (action) => {
        if (selectedIds.length === 0) return;
        if (action === 'delete' && !window.confirm(`Hapus ${selectedIds.length} tiket terpilih?`)) return;
        router.post('/admin/tickets/bulk-action', { ids: selectedIds, action }, {
            preserveScroll: true,
            onSuccess: () => setSelectedIds([]),
        });
    };

    const applyFilters = (e) => {
        e.preventDefault();
        router.get('/admin/tickets', filterForm, { preserveState: true, replace: true });
    };

    const resetFilters = () => {
        setFilterForm({
            status: '',
            priority: '',
            category: '',
            search: '',
        });
        router.get('/admin/tickets');
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'open':
                return { bg: 'bg-emerald-100 dark:bg-emerald-900/30', txt: 'text-emerald-700 dark:text-emerald-400', label: 'OPEN' };
            case 'in_progress':
                return { bg: 'bg-blue-100 dark:bg-blue-900/30', txt: 'text-blue-700 dark:text-blue-400', label: 'ON PROCESS' };
            case 'resolved':
                return { bg: 'bg-blue-100 dark:bg-blue-900/30', txt: 'text-blue-700 dark:text-blue-400', label: 'RESOLVED' };
            case 'closed':
                return { bg: 'bg-slate-100 dark:bg-slate-700', txt: 'text-slate-700 dark:text-slate-300', label: 'CLOSED' };
            default:
                return { bg: 'bg-slate-100 dark:bg-slate-700', txt: 'text-slate-600 dark:text-slate-400', label: status?.toUpperCase() };
        }
    };

    const getPriorityConfig = (priority) => {
        switch (priority) {
            case 'urgent':
                return {
                    txt: 'text-rose-600 dark:text-rose-400',
                    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
                };
            case 'high':
                return {
                    txt: 'text-amber-600 dark:text-amber-400',
                    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
                };
            case 'medium':
                return {
                    txt: 'text-blue-600 dark:text-blue-400',
                    icon: 'M5 13l4 4L19 7',
                };
            case 'low':
            default:
                return {
                    txt: 'text-slate-400',
                    icon: 'M19 9l-7 7-7-7',
                };
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <AdminLayout title="Helpdesk Tickets">
            <Head title="Helpdesk Tickets - Politeknik Krakatau" />

            <div className="space-y-8 animate-fade-in">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Helpdesk Support</h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">Kelola aduan dan permintaan bantuan dari mahasiswa</p>
                    </div>
                    {assignedAgents && assignedAgents.length > 0 && (
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                {assignedAgents.slice(0, 3).map((agent) => (
                                    <div
                                        key={agent.id}
                                        className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-blue-500 flex items-center justify-center text-white text-xs font-bold"
                                        title={agent.name}
                                    >
                                        {agent.name?.charAt(0)}
                                    </div>
                                ))}
                            </div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:inline ml-2">Agents Assigned</span>
                        </div>
                    )}
                </div>

                {/* Filters Card */}
                <div className="card-premium">
                    <form onSubmit={applyFilters} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Filter Status</label>
                            <select
                                value={filterForm.status}
                                onChange={(e) => setFilterForm((prev) => ({ ...prev, status: e.target.value }))}
                                className="input-premium py-2.5 text-sm font-bold"
                            >
                                <option value="">Semua Status</option>
                                <option value="open">Terbuka</option>
                                <option value="in_progress">Diproses</option>
                                <option value="resolved">Selesai</option>
                                <option value="closed">Ditutup</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Prioritas</label>
                            <select
                                value={filterForm.priority}
                                onChange={(e) => setFilterForm((prev) => ({ ...prev, priority: e.target.value }))}
                                className="input-premium py-2.5 text-sm font-bold"
                            >
                                <option value="">Semua Level</option>
                                <option value="low">Rendah</option>
                                <option value="medium">Sedang</option>
                                <option value="high">Tinggi</option>
                                <option value="urgent">Mendesak</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Kategori</label>
                            <select
                                value={filterForm.category}
                                onChange={(e) => setFilterForm((prev) => ({ ...prev, category: e.target.value }))}
                                className="input-premium py-2.5 text-sm font-bold"
                            >
                                <option value="">Semua Kategori</option>
                                <option value="academic">Akademik</option>
                                <option value="facility">Fasilitas</option>
                                <option value="financial">Keuangan</option>
                                <option value="technical">Teknis</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Pencarian Cepat</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={filterForm.search}
                                    onChange={(e) => setFilterForm((prev) => ({ ...prev, search: e.target.value }))}
                                    placeholder="Cari judul/user..."
                                    className="input-premium py-2.5 text-sm pl-10"
                                />
                                <svg className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                        </div>
                        <div className="md:col-span-4 flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="px-6 py-2.5 text-slate-500 font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-900/50 rounded-xl transition-all"
                            >
                                Reset
                            </button>
                            <button
                                type="submit"
                                className="px-8 py-2.5 bg-slate-800 dark:bg-white dark:text-slate-900 text-white font-bold text-sm rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-slate-200 dark:shadow-none"
                            >
                                Terapkan Filter
                            </button>
                        </div>
                    </form>
                </div>

                <BulkActionBar
                    selectedCount={selectedIds.length}
                    onClear={() => setSelectedIds([])}
                    actions={[
                        {
                            key: 'resolve',
                            label: 'Tandai Selesai',
                            onClick: () => runBulkAction('resolve'),
                            className: 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-white cursor-pointer',
                        },
                        {
                            key: 'close',
                            label: 'Tutup Tiket',
                            onClick: () => runBulkAction('close'),
                            className: 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-[#061844] cursor-pointer',
                        },
                        {
                            key: 'delete',
                            label: 'Hapus Terpilih',
                            onClick: () => runBulkAction('delete'),
                            className: 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer',
                        },
                    ]}
                />

                {/* Tickets List Card */}
                <div className="card-premium overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                                    <th className="pl-6 pr-2 py-5 w-10">
                                        <input
                                            type="checkbox"
                                            checked={allSelected}
                                            onChange={toggleSelectAll}
                                            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                        />
                                    </th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Tiket & Informasi</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status & Prioritas</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">User / Pengaju</th>
                                    <th className="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Timeline</th>
                                    <th className="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {tickets.data?.map((ticket) => {
                                    const statusBadge = getStatusBadge(ticket.status);
                                    const priorityConfig = getPriorityConfig(ticket.priority);

                                    return (
                                        <tr
                                            key={ticket.id}
                                            className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-all duration-200"
                                        >
                                            <td className="pl-6 pr-2 py-4">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedIds.includes(ticket.id)}
                                                    onChange={() => toggleSelect(ticket.id)}
                                                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-start gap-4">
                                                    <div className="mt-1 w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-sm border border-blue-100 dark:border-blue-800">
                                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                                        </svg>
                                                    </div>
                                                    <div className="flex flex-col max-w-sm">
                                                        <span className="font-bold text-slate-800 dark:text-white leading-tight group-hover:text-blue-600 transition-colors">
                                                            {ticket.title}
                                                        </span>
                                                        <span className="text-[11px] text-slate-400 mt-1 line-clamp-1 italic">{ticket.description}</span>
                                                        <span className="inline-flex items-center mt-2 text-[10px] font-black text-blue-500 uppercase tracking-widest bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded w-max">
                                                            {ticket.category}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-2">
                                                    <span
                                                        className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-black tracking-widest w-max ${statusBadge.bg} ${statusBadge.txt}`}
                                                    >
                                                        {statusBadge.label}
                                                    </span>

                                                    <div
                                                        className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest ${priorityConfig.txt}`}
                                                    >
                                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={priorityConfig.icon} />
                                                        </svg>
                                                        {ticket.priority}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 font-bold border border-slate-200 dark:border-slate-600">
                                                        {ticket.user?.name?.charAt(0) || 'U'}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{ticket.user?.name}</span>
                                                        <span className="text-[10px] text-slate-400 font-medium">
                                                            Asst: {ticket.assigned_admin ? ticket.assigned_admin.name : 'Unassigned'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block">
                                                    {formatDate(ticket.created_at)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Link
                                                        href={`/admin/tickets/${ticket.id}`}
                                                        className="flex items-center px-4 py-2 bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white rounded-xl transition-all font-bold text-xs ring-1 ring-blue-200 group/btn"
                                                    >
                                                        Tinjau Tiket
                                                        <svg className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                        </svg>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {(!tickets.data || tickets.data.length === 0) && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-24 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900/50 rounded-full flex items-center justify-center mb-6 ring-8 ring-slate-100 dark:ring-slate-800 animate-pulse">
                                                    <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2 2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                                    </svg>
                                                </div>
                                                <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-widest">Inbox Kosong</h3>
                                                <p className="text-slate-500 mt-3 max-w-sm mx-auto">
                                                    Semua tiket helpdesk telah ditangani atau belum ada aduan baru dari civitas akademik.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <AdminPagination links={tickets?.links} />
                </div>
            </div>
        </AdminLayout>
    );
}
