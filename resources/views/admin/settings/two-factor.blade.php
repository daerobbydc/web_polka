@extends('admin.layout')

@section('title', 'Keamanan (2FA) - Admin Panel')

@section('content')
<div class="p-6 max-w-4xl mx-auto">
    <div class="mb-8">
        <h1 class="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">Keamanan Akun</h1>
        <p class="text-slate-500 dark:text-slate-400">Kelola autentikasi dua faktor untuk melindungi akun Anda.</p>
    </div>

    @if(session('success'))
        <div class="mb-6 p-4 bg-emerald-500/10 border-l-4 border-emerald-500 text-emerald-600 rounded-r-xl font-bold">
            {{ session('success') }}
        </div>
    @endif

    <div class="grid md:grid-cols-2 gap-8">
        <!-- Status Card -->
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
            <div class="flex items-center space-x-4 mb-6">
                <div class="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                    </svg>
                </div>
                <div>
                    <h3 class="text-lg font-bold text-slate-800 dark:text-white">Status 2FA</h3>
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest {{ $user->two_factor_enabled ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600' }}">
                        {{ $user->two_factor_enabled ? 'Aktif' : 'Nonaktif' }}
                    </span>
                </div>
            </div>

            <p class="text-sm text-slate-500 dark:text-slate-400 mb-8">
                Autentikasi dua faktor menambahkan lapisan keamanan ekstra ke akun Anda dengan mewajibkan kode 6-digit dari aplikasi authenticator (seperti Google Authenticator atau FreeOTP).
            </p>

            @if($user->two_factor_enabled)
                <form action="{{ route('admin.2fa.disable') }}" method="POST">
                    @csrf
                    <button type="submit" onclick="return confirm('Apakah Anda yakin ingin menonaktifkan 2FA?')" 
                        class="w-full py-4 px-6 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-rose-500/20">
                        Nonaktifkan 2FA
                    </button>
                </form>
            @else
                <div class="p-4 bg-amber-50 dark:bg-amber-500/5 rounded-2xl border border-amber-200 dark:border-amber-500/20">
                    <p class="text-xs text-amber-700 dark:text-amber-500 font-bold leading-relaxed">
                        Selesaikan pengaturan di sebelah kanan untuk mengaktifkan 2FA.
                    </p>
                </div>
            @endif
        </div>

        <!-- Setup Card -->
        @if(!$user->two_factor_enabled)
        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 class="text-lg font-bold text-slate-800 dark:text-white mb-6">Konfigurasi Aplikasi</h3>
            
            <div class="space-y-6">
                <div class="flex items-start space-x-4">
                    <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-black shrink-0">1</div>
                    <p class="text-sm text-slate-600 dark:text-slate-400">Scan QR Code di bawah menggunakan aplikasi authenticator Anda.</p>
                </div>

                <div class="flex justify-center bg-white p-4 rounded-3xl border border-slate-100 shadow-inner">
                    {!! $qrCodeUrl !!}
                </div>

                <div class="flex items-start space-x-4">
                    <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-black shrink-0">2</div>
                    <p class="text-sm text-slate-600 dark:text-slate-400">Masukkan kode 6-digit yang muncul di aplikasi untuk memverifikasi.</p>
                </div>

                <form action="{{ route('admin.2fa.enable') }}" method="POST" class="space-y-4">
                    @csrf
                    <div>
                        <input type="text" name="code" required maxlength="6" placeholder="000000"
                            class="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl text-center text-xl font-black tracking-[0.5em] focus:ring-2 focus:ring-blue-500 dark:text-white">
                        @error('code')
                            <p class="mt-2 text-xs text-rose-500 font-bold px-1 text-center">{{ $message }}</p>
                        @enderror
                    </div>

                    <button type="submit" class="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-xs transition-all shadow-lg shadow-blue-600/20">
                        Aktifkan Sekarang
                    </button>
                </form>

                <div class="text-center pt-4">
                    <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2">Atau masukkan kode rahasia secara manual:</p>
                    <code class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300">{{ $secretKey }}</code>
                </div>
            </div>
        </div>
        @else
        <div class="bg-blue-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-blue-600/20">
            <h3 class="text-lg font-bold mb-4">Akun Terlindungi</h3>
            <p class="text-blue-100 text-sm leading-relaxed mb-6">
                Akun Anda saat ini menggunakan Autentikasi Dua Faktor. Anda akan diminta memasukkan kode dari aplikasi authenticator setiap kali login.
            </p>
            <div class="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto backdrop-blur-md">
                <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
            </div>
        </div>
        @endif
    </div>
</div>
@endsection
