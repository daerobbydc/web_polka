<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verifikasi Keamanan - Politeknik Krakatau</title>

    {{-- Vite CSS --}}
    @vite(['resources/css/app.css'])

    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            font-family: 'Inter', sans-serif;
        }

        /* Animated Background */
        .gradient-bg {
            background: linear-gradient(135deg, #0f172a 0%, #1e3a5f 25%, #1e40af 50%, #312e81 75%, #0f172a 100%);
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
        }

        @keyframes gradientShift {
            0% {
                background-position: 0% 50%;
            }

            50% {
                background-position: 100% 50%;
            }

            100% {
                background-position: 0% 50%;
            }
        }

        /* Glassmorphism Card */
        .glass-card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        /* Fade In Animation */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
        }

        /* OTP Input Style */
        .otp-input:focus {
            box-shadow: 0 0 0 4px rgba(30, 64, 175, 0.1);
        }
    </style>
</head>

<body class="gradient-bg min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
    <!-- Animated Background Blobs -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
    </div>

    <!-- Main Container -->
    <div class="w-full max-w-md relative z-10 fade-in-up">
        <div class="text-center mb-8">
            <div class="w-20 h-20 bg-white/10 backdrop-blur-lg rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/20 shadow-2xl overflow-hidden p-4">
                @if(isset($settings['app_logo']) && $settings['app_logo'])
                    @if(isset($settings['app_logo']) && trim($settings['app_logo']))
                        <img src="{{ asset('storage/' . $settings['app_logo']) }}" alt="Logo" class="w-full h-full object-contain">
                    @else
                        <span class="text-3xl">🎓</span>
                    @endif
                @else
                    <span class="text-4xl">🎓</span>
                @endif
            </div>
            <h2 class="text-3xl font-bold text-white mb-2">Verifikasi Keamanan</h2>
            <p class="text-blue-200">Masukkan kode 6-digit dari aplikasi authenticator Anda (Google Authenticator, FreeOTP, dsb)</p>
        </div>

        <div class="glass-card rounded-[2.5rem] shadow-2xl p-8 md:p-10">
            @if(session('error'))
                <div class="mb-6 p-4 bg-rose-50 border-l-4 border-rose-500 rounded-r-lg">
                    <p class="text-sm text-rose-700 font-medium">{{ session('error') }}</p>
                </div>
            @endif

            <form method="POST" action="{{ route('login.2fa.verify') }}" class="space-y-8">
                @csrf
                <div>
                    <label for="two_factor_code" class="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4 text-center">Kode 6-Digit</label>
                    <input id="two_factor_code" name="two_factor_code" type="text" required maxlength="6"
                        class="otp-input w-full px-4 py-5 bg-slate-50 border border-slate-200 rounded-2xl text-center text-4xl font-black tracking-[0.4em] focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-200"
                        placeholder="000000" autofocus autocomplete="off">
                    @error('two_factor_code')
                        <p class="mt-4 text-sm text-rose-600 font-bold text-center bg-rose-50 py-2 rounded-xl border border-rose-100 italic">
                            <span class="not-italic">⚠️</span> {{ $message }}
                        </p>
                    @enderror
                </div>

                <button type="submit"
                    class="w-full py-4 px-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-blue-500/30 hover:scale-[1.02] active:scale-100 transition-all">
                    Verifikasi Akun
                </button>
            </form>

            <div class="mt-10 pt-8 border-t border-slate-100 text-center">
                <p class="text-xs text-slate-400 leading-relaxed">
                    Buka aplikasi authenticator Anda untuk mendapatkan kode 6-digit yang diperlukan.
                </p>
            </div>
        </div>

        <div class="mt-8 text-center">
            <a href="{{ route('login') }}" class="text-sm font-bold text-blue-200 hover:text-white transition-colors">
                Kembali ke Login
            </a>
        </div>
        
        <div class="mt-8 text-center">
            <p class="text-sm text-blue-200/80">
                © {{ date('Y') }} Politeknik Krakatau.
            </p>
        </div>
    </div>
</body>

</html>
