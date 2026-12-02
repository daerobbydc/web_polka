import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function TwoFactor({ user, qrCodeUrl, secretKey }) {
    const enableForm = useForm({
        code: '',
    });

    const disableForm = useForm({});

    const [copied, setCopied] = useState(false);

    const copySecret = () => {
        if (secretKey) {
            navigator.clipboard.writeText(secretKey);
            setCopied(true);
            setTimeout(() => {
                setCopied(false);
            }, 2000);
        }
    };

    const submitEnable = (e) => {
        e.preventDefault();
        enableForm.post('/admin/2fa/enable', {
            preserveScroll: true,
        });
    };

    const submitDisable = () => {
        if (confirm('Apakah Anda yakin ingin menonaktifkan autentikasi dua faktor (2FA)?')) {
            disableForm.post('/admin/2fa/disable', {
                preserveScroll: true,
            });
        }
    };

    return (
        <AdminLayout title="Keamanan (2FA)">
            <Head title="Keamanan Akun (2FA) - Politeknik Krakatau" />

            <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
                <div>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">
                        <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Keamanan</span>
                        <span className="text-slate-300 dark:text-slate-700">/</span>
                        <span className="text-slate-400">Autentikasi 2FA</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight">Keamanan Akun</h2>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
                        Kelola autentikasi dua faktor (2FA) untuk mengamankan akun administrator Anda.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Status Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">Status 2FA</h3>
                                    <span
                                        className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mt-1 ${
                                            user.two_factor_enabled
                                                ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                                : 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400'
                                        }`}
                                    >
                                        {user.two_factor_enabled ? 'Aktif' : 'Nonaktif'}
                                    </span>
                                </div>
                            </div>

                            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                                Autentikasi dua faktor menambahkan lapisan keamanan ekstra dengan meminta kode 6-digit dari aplikasi authenticator (Google Authenticator, Microsoft Authenticator, atau FreeOTP) saat masuk.
                            </p>
                        </div>

                        <div>
                            {user.two_factor_enabled ? (
                                <button
                                    type="button"
                                    onClick={submitDisable}
                                    disabled={disableForm.processing}
                                    className="w-full py-3.5 px-6 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-black uppercase tracking-wider text-xs transition-all shadow-lg shadow-rose-500/20 active:scale-95 disabled:opacity-50"
                                >
                                    {disableForm.processing ? 'Memproses...' : 'Nonaktifkan 2FA'}
                                </button>
                            ) : (
                                <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800/40">
                                    <p className="text-xs text-amber-700 dark:text-amber-400 font-bold leading-relaxed">
                                        Selesaikan langkah konfigurasi di samping untuk mengaktifkan proteksi 2FA.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Setup Card or Enabled Active State Card */}
                    {!user.two_factor_enabled ? (
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Konfigurasi Aplikasi</h3>
                                <p className="text-xs text-slate-400 mt-1">Pindai QR code ini menggunakan Google Authenticator atau aplikasi sejenis.</p>
                            </div>

                            {/* QR Code Display */}
                            {qrCodeUrl && (
                                <div className="flex justify-center p-4 bg-white rounded-xl border border-slate-100 max-w-xs mx-auto shadow-inner">
                                    <div
                                        dangerouslySetInnerHTML={{ __html: qrCodeUrl }}
                                        className="w-48 h-48 flex items-center justify-center"
                                    />
                                </div>
                            )}

                            {/* Secret Key Manual */}
                            {secretKey && (
                                <div className="p-3.5 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-between gap-3">
                                    <div className="overflow-hidden">
                                        <span className="block text-[9px] font-black uppercase tracking-widest text-slate-400">Kunci Manual</span>
                                        <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-200 truncate block">{secretKey}</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={copySecret}
                                        className="shrink-0 px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 transition-all"
                                    >
                                        {copied ? 'Tersalin!' : 'Salin'}
                                    </button>
                                </div>
                            )}

                            {/* Form Confirmation Code */}
                            <form onSubmit={submitEnable} className="space-y-4">
                                <div>
                                    <label htmlFor="code" className="block text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                                        Masukkan Kode 6-Digit Verifikasi
                                    </label>
                                    <input
                                        id="code"
                                        type="text"
                                        value={enableForm.data.code}
                                        onChange={(e) => enableForm.setData('code', e.target.value)}
                                        placeholder="000000"
                                        maxLength={6}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white text-base tracking-[0.3em] font-mono text-center font-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                    {enableForm.errors.code && (
                                        <p className="text-xs text-rose-500 mt-1 font-bold">{enableForm.errors.code}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={enableForm.processing || enableForm.data.code.length < 6}
                                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-wider text-xs rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 disabled:opacity-50"
                                >
                                    {enableForm.processing ? 'Memverifikasi...' : 'Aktifkan 2FA Sekarang'}
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-slate-900 rounded-xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center text-center p-12">
                            <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-500 mb-6">
                                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-black text-slate-800 dark:text-white mb-2">Akun Terlindungi Penuh</h3>
                            <p className="text-sm text-slate-400 max-w-sm">
                                Autentikasi dua faktor aktif. Anda akan dimintai kode keamanan setiap kali masuk ke portal admin dari perangkat baru.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
