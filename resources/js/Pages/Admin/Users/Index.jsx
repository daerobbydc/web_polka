import { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import AdminPagination from '@/Components/Admin/AdminPagination';
import AdminSearchBar from '@/Components/Admin/AdminSearchBar';
import DeleteConfirmModal from '@/Components/Admin/DeleteConfirmModal';

export default function Index({ users, stats, filters = {} }) {
    const { props } = usePage();
    const currentUserId = props.auth?.user?.id;

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    const confirmDelete = (u) => {
        setUserToDelete(u);
        setShowDeleteModal(true);
    };

    const handleDelete = () => {
        if (!userToDelete) return;
        router.delete(`/admin/users/${userToDelete.id}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
                setUserToDelete(null);
            },
        });
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <AdminLayout title="Manajemen User">
            <Head title="Manajemen User - Politeknik Krakatau" />

            <div className="space-y-10 animate-fade-in">
                {/* Header & Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Daftar Pengguna</h2>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                            Total {users.total} akun terdaftar dalam sistem
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link
                            href="/admin/users/create"
                            className="group flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-lg shadow-blue-500/25 active:scale-95 font-bold"
                        >
                            <svg className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                            </svg>
                            Tambah User
                        </Link>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card-premium flex items-center gap-6">
                        <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/40 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-inner">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Pengguna</p>
                            <h4 className="text-3xl font-black text-slate-800 dark:text-white">{stats?.total ?? users.total}</h4>
                        </div>
                    </div>
                    <div className="card-premium flex items-center gap-6">
                        <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-inner">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Admin Role</p>
                            <h4 className="text-3xl font-black text-slate-800 dark:text-white">{stats?.adminCount ?? 0}</h4>
                        </div>
                    </div>
                    <div className="card-premium flex items-center gap-6">
                        <div className="w-16 h-16 bg-amber-50 dark:bg-amber-900/40 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-inner">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Staf / Editor</p>
                            <h4 className="text-3xl font-black text-slate-800 dark:text-white">{stats?.editorCount ?? 0}</h4>
                        </div>
                    </div>
                </div>

                <AdminSearchBar
                    endpoint="/admin/users"
                    initialSearch={filters?.search}
                    placeholder="Cari nama atau email pengguna..."
                />

                {/* Main Table Card */}
                <div className="card-premium !p-0 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50 dark:bg-slate-900/30 border-b border-slate-100 dark:border-slate-800">
                                    <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">User & Identity</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Otoritas (Role)</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Join Date</th>
                                    <th className="px-8 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Management</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {users.data?.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300"
                                    >
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="relative">
                                                    <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center font-black border border-blue-100 dark:border-blue-900/50 shadow-sm overflow-hidden">
                                                        {item.avatar ? (
                                                            <img src={item.avatar} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <span>{item.name?.charAt(0)}</span>
                                                        )}
                                                    </div>
                                                    {item.google_id && (
                                                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-md p-0.5">
                                                            <svg className="w-full h-full" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335" />
                                                            </svg>
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-black text-slate-800 dark:text-white tracking-tight leading-tight group-hover:text-blue-600 transition-colors">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-xs text-slate-400 font-bold mt-0.5 tracking-tight">{item.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            {item.roles?.map((role) => (
                                                <span
                                                    key={role.id}
                                                    className={`inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest mr-1 ${
                                                        role.name === 'admin'
                                                            ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                                                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
                                                    }`}
                                                >
                                                    {role.name}
                                                </span>
                                            ))}
                                            {(!item.roles || item.roles.length === 0) && (
                                                <span className="inline-flex items-center px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest bg-slate-100 dark:bg-slate-800 text-slate-400">
                                                    {item.role || 'user'}
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-8 py-5">
                                            <p className="text-xs font-black text-slate-500 dark:text-slate-400">{formatDate(item.created_at)}</p>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center justify-end gap-3">
                                                <Link
                                                    href={`/admin/users/${item.id}/edit`}
                                                    className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-500 transition-all active:scale-90"
                                                    title="Edit Profile"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                </Link>
                                                {item.id !== currentUserId && (
                                                    <button
                                                        type="button"
                                                        onClick={() => confirmDelete(item)}
                                                        className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:border-rose-500 transition-all active:scale-90"
                                                        title="Revoke Access"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {(!users.data || users.data.length === 0) && (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center">
                                                <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mb-6 ring-8 ring-blue-50/50 dark:ring-blue-900/10">
                                                    <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                                    </svg>
                                                </div>
                                                <h3 className="text-xl font-black text-slate-800 dark:text-white">Database User Kosong</h3>
                                                <p className="text-sm font-medium text-slate-500 mt-2 max-w-xs mx-auto leading-relaxed">
                                                    Belum ada staf tambahan yang terdaftar. Tambahkan akun baru untuk mulai berkolaborasi.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <AdminPagination links={users?.links} />
                </div>
            </div>

            <DeleteConfirmModal
                show={showDeleteModal}
                title="Hapus Pengguna?"
                message={`Apakah Anda yakin ingin menghapus user '${userToDelete?.name}'? Tindakan ini tidak dapat dibatalkan.`}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
            />
        </AdminLayout>
    );
}
