import { useState, useEffect } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function TwoFactor() {
    const { props } = usePage();
    const settings = props.settings || {};
    const siteName = settings.site_name || settings.app_name || 'Politeknik Krakatau';

    const { data, setData, post, processing, errors, reset } = useForm({
        two_factor_code: '',
    });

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

    const handleCodeChange = (e) => {
        const cleaned = e.target.value.replace(/\D/g, '').slice(0, 6);
        setData('two_factor_code', cleaned);
    };

    const submit = (e) => {
        e.preventDefault();
        post('/login/2fa', {
            onFinish: () => reset('two_factor_code'),
        });
    };

    const appLogo = settings.app_logo
        ? settings.app_logo.startsWith('http')
            ? settings.app_logo
            : `/storage/${settings.app_logo}`
        : null;

    const errorMessage = errors.two_factor_code || props.flash?.error;

    return (
        <>
            <Head title={`Verifikasi Keamanan 2FA - ${siteName}`} />

            <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
                {/* Left Security Showcase Panel */}
                <div className="hidden lg:flex lg:w-[52%] xl:w-[54%] relative overflow-hidden bg-slate-950 text-white flex-col justify-between p-12 xl:p-16">
                    {/* Ambient Mesh & Grid Background */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] bg-blue-600/25 rounded-full blur-[130px]" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[480px] h-[480px] bg-indigo-600/25 rounded-full blur-[130px]" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] bg-emerald-500/10 rounded-full blur-[110px]" />
                        <div
                            className="absolute inset-0 opacity-[0.12]"
                            style={{
                                backgroundImage: 'radial-gradient(circle at 1.5px 1.5px, rgba(148,163,184,0.4) 1px, transparent 0)',
                                backgroundSize: '28px 28px',
                            }}
                        />
                    </div>

                    {/* Top Bar */}
                    <div className="relative z-10 flex items-center justify-between">
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-200 transition-all group"
                        >
                            <svg className="w-4 h-4 text-blue-400 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span>Kembali ke Login</span>
                        </Link>

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-[11px] font-bold">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Proteksi 2FA Aktif</span>
                        </div>
                    </div>

                    {/* Center Content */}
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
                                    Keamanan Akun
                                </p>
                                <h2 className="text-xl font-black tracking-tight text-white uppercase">
                                    {siteName}
                                </h2>
                            </div>
                        </div>

                        <h1 className="text-4xl xl:text-5xl font-black tracking-tight leading-[1.12] mb-5">
                            Verifikasi{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-400">
                                Dua Langkah
                            </span>{' '}
                            untuk Perlindungan Maksimal.
                        </h1>

                        <p className="text-slate-400 text-base leading-relaxed mb-10">
                            Buka aplikasi authenticator di perangkat Anda dan masukkan 6 digit kode OTP yang sedang aktif untuk melanjutkan ke panel administrasi.
                        </p>

                        {/* Info Bento Cards */}
                        <div className="grid grid-cols-3 gap-3.5">
                            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <p className="text-xs font-bold text-white mb-0.5">Authenticator</p>
                                <p className="text-[11px] text-slate-400 leading-snug">Google Auth, Authy, FreeOTP</p>
                            </div>

                            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <p className="text-xs font-bold text-white mb-0.5">Rotasi 30 Detik</p>
                                <p className="text-[11px] text-slate-400 leading-snug">Kode TOTP diperbarui otomatis</p>
                            </div>

                            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <p className="text-xs font-bold text-white mb-0.5">Akses Terenkripsi</p>
                                <p className="text-[11px] text-slate-400 leading-snug">Sesi terlindungi verifikasi ganda</p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Footer */}
                    <div className="relative z-10 flex items-center justify-between text-xs text-slate-500">
                        <span>© {new Date().getFullYear()} {siteName}</span>
                        <span>Cilegon, Banten • Indonesia</span>
                    </div>
                </div>

                {/* Right Verification Form Panel */}
                <div className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-14 relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 dark:bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

                    {/* Top Utility Row */}
                    <div className="relative z-10 flex items-center justify-between">
                        <Link
                            href="/login"
                            className="lg:hidden inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            <span>Kembali ke Login</span>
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

                    {/* Center Form */}
                    <div className="relative z-10 w-full max-w-md mx-auto my-auto py-8">
                        <div className="mb-8">
                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/25 mb-6">
                                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>

                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/60 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Two-Factor Authentication
                            </span>

                            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
                                Verifikasi Identitas
                            </h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                Masukkan kode 6-digit dari aplikasi authenticator Anda untuk menyelesaikan proses masuk.
                            </p>
                        </div>

                        {/* Error Alert */}
                        {errorMessage && (
                            <div className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 flex items-start gap-3 auth-shake">
                                <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-900/60 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="text-sm">
                                    <p className="font-bold text-rose-900 dark:text-rose-200">Verifikasi Gagal</p>
                                    <p className="text-rose-700 dark:text-rose-300 text-xs mt-0.5">{errorMessage}</p>
                                </div>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label
                                    htmlFor="two_factor_code"
                                    className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3"
                                >
                                    Kode OTP 6-Digit
                                </label>
                                <input
                                    id="two_factor_code"
                                    type="text"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    value={data.two_factor_code}
                                    onChange={handleCodeChange}
                                    required
                                    maxLength={6}
                                    autoFocus
                                    autoComplete="one-time-code"
                                    placeholder="000000"
                                    className="w-full px-5 py-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-3xl sm:text-4xl font-black tracking-[0.45em] text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-xs"
                                />
                                <p className="mt-2.5 text-xs text-slate-400 flex items-center justify-between">
                                    <span>Hanya angka (0–9)</span>
                                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                                        {data.two_factor_code.length}/6 digit
                                    </span>
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={processing || data.two_factor_code.length < 6}
                                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {!processing ? (
                                    <>
                                        <span>Verifikasi &amp; Masuk</span>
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
                                        <span>Memverifikasi Kode...</span>
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs">
                            <span className="text-slate-500 dark:text-slate-400">Kehilangan akses authenticator?</span>
                            <Link
                                href="/kontak"
                                className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                            >
                                Hubungi Admin
                            </Link>
                        </div>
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
