import { useState, useEffect } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Login() {
    const { props } = usePage();
    const settings = props.settings || {};
    const siteName = settings.site_name || settings.app_name || 'Politeknik Krakatau';

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const dark =
            document.documentElement.classList.contains('dark') ||
            localStorage.getItem('color-theme') === 'dark' ||
            (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setIsDark(dark);
        if (dark) {
            document.documentElement.classList.add('dark');
        }
    }, []);

    const toggleTheme = () => {
        const next = !isDark;
        setIsDark(next);
        if (next) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    const appLogo = settings.app_logo
        ? settings.app_logo.startsWith('http')
            ? settings.app_logo
            : `/storage/${settings.app_logo}`
        : null;

    return (
        <>
            <Head title={`Masuk - ${siteName}`} />

            <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
                {/* Left Brand Showcase Panel */}
                <div className="hidden lg:flex lg:w-[52%] xl:w-[54%] relative overflow-hidden bg-gradient-to-br from-[#061844] via-[#0a2563] to-[#051336] text-white flex-col justify-between p-12 xl:p-16">
                    {/* Ambient Mesh & Grid Background */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] bg-blue-500/20 rounded-full blur-[130px]" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[480px] h-[480px] bg-amber-400/15 rounded-full blur-[130px]" />
                        <div
                            className="absolute inset-0 opacity-70"
                            style={{
                                backgroundImage:
                                    'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                                backgroundSize: '40px 40px',
                            }}
                        />
                    </div>

                    {/* Top Bar */}
                    <div className="relative z-10 flex items-center justify-between">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-200 transition-all group"
                        >
                            <svg className="w-4 h-4 text-blue-400 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span>Kembali ke Beranda</span>
                        </Link>

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-[11px] font-bold">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Portal Resmi</span>
                        </div>
                    </div>

                    {/* Center Brand & Hero Copy */}
                    <div className="relative z-10 my-auto py-12 max-w-xl">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 rounded-xl bg-white/10 backdrop-blur-xl border border-white/15 p-2.5 flex items-center justify-center shadow-2xl shadow-blue-900/30">
                                {appLogo ? (
                                    <img src={appLogo} alt={siteName} className="w-full h-full object-contain" />
                                ) : (
                                    <span className="text-3xl">🎓</span>
                                )}
                            </div>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
                                    Sistem Informasi
                                </p>
                                <h2 className="text-xl font-black tracking-tight text-white uppercase">
                                    {siteName}
                                </h2>
                            </div>
                        </div>

                        <h1 className="text-4xl xl:text-5xl font-black tracking-tight leading-[1.12] mb-5">
                            Kelola Ekosistem{' '}
                            <span className="text-amber-400">
                                Kampus Digital
                            </span>{' '}
                            dalam Satu Pintu.
                        </h1>

                        <p className="text-slate-400 text-base leading-relaxed mb-10">
                            Akses panel administrasi untuk mengelola publikasi berita, data akademik, program studi, dan layanan mahasiswa secara real-time.
                        </p>

                        {/* Feature Bento Cards */}
                        <div className="grid grid-cols-3 gap-3.5">
                            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md hover:bg-white/[0.07] transition-colors">
                                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                                    </svg>
                                </div>
                                <p className="text-xs font-bold text-white mb-0.5">Konten &amp; Berita</p>
                                <p className="text-[11px] text-slate-400 leading-snug">Editor visual &amp; pratinjau langsung</p>
                            </div>

                            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md hover:bg-white/[0.07] transition-colors">
                                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <p className="text-xs font-bold text-white mb-0.5">Data Akademik</p>
                                <p className="text-[11px] text-slate-400 leading-snug">Prodi, dosen &amp; kalender terpusat</p>
                            </div>

                            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md hover:bg-white/[0.07] transition-colors">
                                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <p className="text-xs font-bold text-white mb-0.5">Keamanan 2FA</p>
                                <p className="text-[11px] text-slate-400 leading-snug">Proteksi ganda &amp; audit trail</p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Footer */}
                    <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">
                        <span>© {new Date().getFullYear()} {siteName}</span>
                        <span>Cilegon, Banten • Indonesia</span>
                    </div>
                </div>

                {/* Right Login Form Panel */}
                <div className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-14 relative overflow-hidden">
                    {/* Subtle Ambient Light on Mobile/Desktop */}
                    <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

                    {/* Top Utility Row */}
                    <div className="relative z-10 flex items-center justify-between">
                        <Link
                            href="/"
                            className="lg:hidden inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span>Beranda</span>
                        </Link>
                        <div className="hidden lg:block" />

                        <button
                            type="button"
                            onClick={toggleTheme}
                            className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 flex items-center justify-center shadow-xs transition-all cursor-pointer"
                            title="Ganti Tema"
                            aria-label="Ganti Tema"
                        >
                            {isDark ? (
                                <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>
                    </div>

                    {/* Center Form Card */}
                    <div className="relative z-10 w-full max-w-md mx-auto my-auto py-8">
                        {/* Mobile Logo */}
                        <div className="lg:hidden flex items-center gap-3.5 mb-8">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-2 flex items-center justify-center shadow-lg shadow-blue-600/20">
                                {appLogo ? (
                                    <img src={appLogo} alt={siteName} className="w-full h-full object-contain" />
                                ) : (
                                    <span className="text-2xl">🎓</span>
                                )}
                            </div>
                            <div>
                                <h2 className="text-lg font-black text-slate-900 dark:text-white leading-tight uppercase">
                                    {siteName}
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Sistem Informasi Manajemen</p>
                            </div>
                        </div>

                        <div className="mb-8">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                                Akses Administrator
                            </span>
                            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
                                Selamat Datang Kembali
                            </h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Masukkan email dan kata sandi Anda untuk mengakses dashboard.
                            </p>
                        </div>

                        {/* Error Alert */}
                        {Object.keys(errors).length > 0 && (
                            <div className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 flex items-start gap-3 auth-shake">
                                <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-900/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-rose-900 dark:text-rose-200">Gagal Masuk</p>
                                    <p className="text-rose-700 dark:text-rose-300 text-xs mt-0.5">
                                        {errors.email || errors.password || Object.values(errors)[0]}
                                    </p>
                                </div>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-5">
                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                                >
                                    Alamat Email
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                        autoComplete="email"
                                        autoFocus
                                        placeholder="nama@poltek-krakatau.ac.id"
                                        className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-xs"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                                >
                                    Kata Sandi
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                        autoComplete="current-password"
                                        placeholder="Masukkan kata sandi"
                                        className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-xs"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                    >
                                        {!showPassword ? (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        ) : (
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className="flex items-center justify-between pt-1">
                                <label className="inline-flex items-center gap-2.5 cursor-pointer group select-none">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-blue-600 focus:ring-blue-500/30 bg-white dark:bg-slate-900"
                                    />
                                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">
                                        Ingat sesi saya
                                    </span>
                                </label>
                                <Link
                                    href="/kontak"
                                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    Butuh bantuan?
                                </Link>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {!processing ? (
                                    <>
                                        <span>Masuk ke Dashboard</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </>
                                ) : (
                                    <>
                                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        <span>Memverifikasi...</span>
                                    </>
                                )}
                            </button>

                            {/* Divider */}
                            <div className="relative flex items-center justify-center py-2">
                                <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                                <span className="flex-shrink mx-4 text-slate-400 text-[11px] font-bold uppercase tracking-widest">
                                    Atau
                                </span>
                                <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                            </div>

                            {/* Google SSO */}
                            <a
                                href="/auth/google"
                                className="flex items-center justify-center w-full py-3.5 px-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all group shadow-xs"
                            >
                                <svg className="w-5 h-5 mr-3 transition-transform group-hover:scale-110" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335" />
                                </svg>
                                <span>Lanjutkan dengan Google</span>
                            </a>
                        </form>
                    </div>

                    {/* Mobile Footer */}
                    <div className="relative z-10 text-center lg:hidden pt-4">
                        <p className="text-xs text-slate-400">
                            © {new Date().getFullYear()} {siteName}. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
