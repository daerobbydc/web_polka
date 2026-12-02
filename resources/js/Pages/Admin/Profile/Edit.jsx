import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ user }) {
    const profileForm = useForm({
        _method: 'PUT',
        name: user.name,
        email: user.email,
    });

    const passwordForm = useForm({
        _method: 'PUT',
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submitProfile = (e) => {
        e.preventDefault();
        profileForm.post('/admin/profile', {
            preserveScroll: true,
        });
    };

    const submitPassword = (e) => {
        e.preventDefault();
        passwordForm.post('/admin/profile/password', {
            preserveScroll: true,
            onSuccess: () => {
                passwordForm.reset();
            },
        });
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    return (
        <AdminLayout title="Pengaturan Akun">
            <Head title="Profil Saya - Politeknik Krakatau" />

            <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-16">
                {/* Header */}
                <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">
                        <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Akun</span>
                        <span className="text-slate-300 dark:text-slate-700">/</span>
                        <span className="text-slate-400">Profil Saya</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight">
                        Profil <span className="text-blue-600 dark:text-blue-400">Saya</span>
                    </h2>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                        Kelola informasi identitas pribadi dan keamanan kata sandi akun Anda.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left: User Identity Card */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
                            <div className="relative inline-block mb-6">
                                <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-500/20 ring-4 ring-white dark:ring-slate-800">
                                    {user.name ? user.name[0].toUpperCase() : 'A'}
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-emerald-500 border-4 border-white dark:border-slate-900 rounded-full flex items-center justify-center">
                                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            </div>

                            <h3 className="text-xl font-black text-slate-800 dark:text-white">{user.name}</h3>
                            <p className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mt-1">
                                {user.role ?? 'Administrator'}
                            </p>

                            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4 text-left">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Email Terdaftar</span>
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate ml-2">{user.email}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Bergabung Sejak</span>
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{formatDate(user.created_at)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-xl p-6 shadow-xl relative overflow-hidden">
                            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl" />
                            <h4 className="text-xs font-black uppercase tracking-widest mb-2 relative z-10 text-blue-300">Tips Keamanan</h4>
                            <p className="text-xs text-slate-300 leading-relaxed relative z-10">
                                Gunakan kata sandi unik yang kuat dengan kombinasi huruf besar, kecil, angka, dan simbol untuk melindungi hak akses administratif website.
                            </p>
                        </div>
                    </div>

                    {/* Right: Forms */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Form Informasi Dasar */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-slate-800 dark:text-white">Informasi Dasar</h3>
                                    <p className="text-xs text-slate-400">Perbarui nama dan alamat email akun admin Anda.</p>
                                </div>
                            </div>

                            <form onSubmit={submitProfile} className="space-y-5">
                                <div>
                                    <label htmlFor="name" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                        Nama Lengkap <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={profileForm.data.name}
                                        onChange={(e) => profileForm.setData('name', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                        required
                                    />
                                    {profileForm.errors.name && (
                                        <p className="text-xs text-rose-500 mt-1 font-bold">{profileForm.errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                        Alamat Email <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={profileForm.data.email}
                                        onChange={(e) => profileForm.setData('email', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                                        required
                                    />
                                    {profileForm.errors.email && (
                                        <p className="text-xs text-rose-500 mt-1 font-bold">{profileForm.errors.email}</p>
                                    )}
                                </div>

                                <div className="flex justify-end pt-3">
                                    <button
                                        type="submit"
                                        disabled={profileForm.processing}
                                        className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 text-xs uppercase tracking-wider disabled:opacity-50"
                                    >
                                        {profileForm.processing ? 'Menyimpan...' : 'Simpan Profil'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Form Ubah Password */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/30 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-slate-800 dark:text-white">Ubah Password</h3>
                                    <p className="text-xs text-slate-400">Pastikan akun Anda menggunakan password yang aman dan rahasia.</p>
                                </div>
                            </div>

                            <form onSubmit={submitPassword} className="space-y-5">
                                <div>
                                    <label htmlFor="current_password" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                        Password Saat Ini <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        id="current_password"
                                        type="password"
                                        value={passwordForm.data.current_password}
                                        onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                    {passwordForm.errors.current_password && (
                                        <p className="text-xs text-rose-500 mt-1 font-bold">{passwordForm.errors.current_password}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                        Password Baru <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        id="password"
                                        type="password"
                                        value={passwordForm.data.password}
                                        onChange={(e) => passwordForm.setData('password', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                    {passwordForm.errors.password && (
                                        <p className="text-xs text-rose-500 mt-1 font-bold">{passwordForm.errors.password}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="password_confirmation" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                        Konfirmasi Password Baru <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        id="password_confirmation"
                                        type="password"
                                        value={passwordForm.data.password_confirmation}
                                        onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>

                                <div className="flex justify-end pt-3">
                                    <button
                                        type="submit"
                                        disabled={passwordForm.processing}
                                        className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 text-xs uppercase tracking-wider disabled:opacity-50"
                                    >
                                        {passwordForm.processing ? 'Menyimpan...' : 'Perbarui Password'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
