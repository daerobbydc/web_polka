<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Admin Panel - Politeknik Krakatau')</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    @php
        if (!isset($settings)) {
            $settings = \App\Models\Setting::allAsArray();
        }
    @endphp
    <link rel="icon" type="image/x-icon" href="{{ isset($settings['app_favicon']) && trim($settings['app_favicon']) ? asset('storage/' . $settings['app_favicon']) : asset('favicon.ico') }}">
    
    {{-- Vite Assets --}}
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @livewireStyles

    {{-- Preconnect for performance --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    {{-- Google Fonts --}}
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    
    {{-- Flatpickr --}}
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr/dist/themes/material_blue.css">
    <script src="https://cdn.jsdelivr.net/npm/flatpickr"></script>
    <script src="https://npmcdn.com/flatpickr/dist/l10n/id.js"></script>
    
    <style>
        :root {
            --primary: #4f46e5;
            --primary-dark: #4338ca;
            --secondary: #0f172a;
            --accent: #3b82f6;
            --surface: #ffffff;
            --background: #f8fafc;
        }

        body {
            font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;
            background-color: var(--background);
            color: #1e293b;
        }

        h1, h2, h3, h4, h5, h6 {
            font-family: 'Outfit', sans-serif;
        }

        /* Glassmorphism Utilities */
        .glass {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .dark .glass {
            background: rgba(15, 23, 42, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.05);
        }

        /* Mesh Background */
        .mesh-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            background-color: var(--background);
            background-image: 
                radial-gradient(at 0% 0%, rgba(79, 70, 229, 0.05) 0px, transparent 50%),
                radial-gradient(at 100% 0%, rgba(59, 130, 246, 0.05) 0px, transparent 50%),
                radial-gradient(at 100% 100%, rgba(79, 70, 229, 0.05) 0px, transparent 50%),
                radial-gradient(at 0% 100%, rgba(59, 130, 246, 0.05) 0px, transparent 50%);
        }

        /* Animations */
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.4s ease-out forwards;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        .dark ::-webkit-scrollbar-thumb { background: #334155; }

        .main-content {
            margin-left: 0;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (min-width: 1024px) {
            .main-content {
                margin-left: 18rem;
            }
        }

        /* Premium Components */
        .card-premium {
            @apply bg-white dark:bg-slate-800/50 rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60 dark:border-slate-700/50 backdrop-blur-sm transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)];
        }

        .input-premium {
            @apply w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-300 outline-none font-medium;
        }

        .btn-premium-primary {
            @apply px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-indigo-500/25 active:scale-95 flex items-center justify-center gap-2;
        }

        /* Navigation active state in sidebar */
        .nav-active {
            @apply bg-indigo-600/10 text-indigo-400 border-r-4 border-indigo-500;
        }

        .dark-mode-transition * {
            transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
        }

        /* Jodit Fullsize Fix (Comprehensive) */
        .jodit_fullsize, 
        .jodit-fullsize,
        .jodit_fullsize_true,
        .jodit-fullsize-krakatau {
            z-index: 9999999 !important;
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            background: white !important;
        }

        .dark .jodit-fullsize-krakatau {
            background: #0f172a !important;
        }

        /* Global Admin Page Header Spacing */
        .sticky-header, .page-header {
            margin-bottom: 2.5rem !important; /* mb-10 */
            padding-bottom: 1.5rem !important; /* pb-6 */
            border-bottom: 1px solid rgba(226, 232, 240, 0.6) !important;
        }

        .dark .sticky-header, .dark .page-header {
            border-bottom-color: rgba(51, 65, 85, 0.5) !important;
        }

        /* Ensure parent doesn't clip the editor */
        body:has(.jodit_fullsize), 
        body:has(.jodit-fullsize),
        body:has(.jodit-fullsize-krakatau) {
            overflow: hidden !important;
        }
    </style>
    @stack('styles')
</head>
<body class="dark-mode-transition overflow-x-hidden">
    <div class="mesh-bg"></div>
    
    <div class="flex min-h-screen">
        <!-- Sidebar -->
        @include('admin.sidebar')

        <!-- Main Content Wrapper -->
        <div class="main-content flex-1 min-h-screen flex flex-col relative z-10">
            <!-- Header -->
            <header class="sticky top-0 z-40 glass px-6 sm:px-10 py-5">
                <div class="flex justify-between items-center">
                    <div class="flex items-center gap-6">
                        <!-- Mobile Menu Button -->
                        <button id="mobile-menu-btn" class="lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 shadow-sm active:scale-90 transition-all">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </button>
                        
                        <div class="hidden sm:block">
                            <h1 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">@yield('page-title', 'Dashboard')</h1>
                            <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">@yield('subtitle', 'Panel Administrasi Politeknik Krakatau')</p>
                        </div>
                    </div>

                    <div class="flex items-center gap-3 sm:gap-6">
                        <!-- Theme Toggle -->
                        <button id="theme-toggle" class="w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all active:scale-95 shadow-sm">
                            <svg id="sun-icon" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                            </svg>
                            <svg id="moon-icon" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                            </svg>
                        </button>

                        <!-- User Profile Dropdown Placeholder (Simplified for now) -->
                        <div class="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-700">
                            <div class="hidden md:block text-right">
                                <p class="text-sm font-black text-slate-800 dark:text-white leading-none">{{ auth()->user()->name }}</p>
                                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{{ auth()->user()->roles->first()?->name ?? 'User' }}</p>
                            </div>
                            <a href="{{ route('admin.profile.edit') }}" class="relative group">
                                <div class="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform overflow-hidden">
                                    @if(auth()->user()->avatar)
                                        <img src="{{ auth()->user()->avatar }}" alt="Avatar" class="w-full h-full object-cover">
                                    @else
                                        {{ substr(auth()->user()->name, 0, 1) }}
                                    @endif
                                </div>
                                <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-800 rounded-full"></div>
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            <!-- Content Area -->
            <main class="flex-1 p-6 sm:p-10">
                {{-- Flash Messages (Centralized) --}}
                <div class="max-w-7xl mx-auto mb-6">
                    @if(session('success'))
                    <div class="animate-fade-in bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/50 rounded-2xl p-4 flex items-center gap-4 shadow-sm mb-6">
                        <div class="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/20">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <div class="flex-1">
                            <h4 class="text-sm font-black text-emerald-800 dark:text-emerald-300 leading-tight">Berhasil!</h4>
                            <p class="text-xs font-bold text-emerald-600/80 dark:text-emerald-400/80 mt-0.5">{{ session('success') }}</p>
                        </div>
                        <button onclick="this.parentElement.remove()" class="text-emerald-400 hover:text-emerald-600 transition-colors">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                    @endif

                    @if(session('error'))
                    <div class="animate-fade-in bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800/50 rounded-2xl p-4 flex items-center gap-4 shadow-sm mb-6">
                        <div class="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-rose-500/20">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                        </div>
                        <div class="flex-1">
                            <h4 class="text-sm font-black text-rose-800 dark:text-rose-300 leading-tight">Gagal!</h4>
                            <p class="text-xs font-bold text-rose-600/80 dark:text-rose-400/80 mt-0.5">{{ session('error') }}</p>
                        </div>
                        <button onclick="this.parentElement.remove()" class="text-rose-400 hover:text-rose-600 transition-colors">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                    @endif

                    @yield('content')
                </div>
            </main>
        </div>
    </div>

    <script>
        // Dark mode logic
        const themeToggle = document.getElementById('theme-toggle');
        const sunIcon = document.getElementById('sun-icon');
        const moonIcon = document.getElementById('moon-icon');
        
        if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }

        themeToggle.addEventListener('click', () => {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
            }
        });

        // Mobile menu bridge
        document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
            if (window.openSidebar) window.openSidebar();
        });

        // Global Toast Notifications
        document.addEventListener('DOMContentLoaded', () => {
            @if(session('success'))
                setTimeout(() => {
                    if (window.Poltek && window.Poltek.Toast) {
                        window.Poltek.Toast.success("{{ session('success') }}");
                    }
                }, 500);
            @endif

            @if(session('error'))
                setTimeout(() => {
                    if (window.Poltek && window.Poltek.Toast) {
                        window.Poltek.Toast.error("{{ session('error') }}");
                    }
                }, 500);
            @endif

            @if($errors->any())
                setTimeout(() => {
                    if (window.Poltek && window.Poltek.Toast) {
                        window.Poltek.Toast.error("{{ $errors->first() }}");
                    }
                }, 500);
            @endif
        });
    </script>
    <script>
        // ... kode dark mode dll ...
        
        // Global Flatpickr Initializer
        document.addEventListener('DOMContentLoaded', () => {
            // Untuk Tanggal & Jam
            flatpickr(".datetimepicker", {
                enableTime: true,
                dateFormat: "Y-m-d H:i",
                time_24hr: true,
                locale: "id",
                allowInput: true
            });

            // Untuk Tanggal Saja
            flatpickr(".datepicker", {
                enableTime: false,
                dateFormat: "Y-m-d",
                locale: "id",
                allowInput: true
            });

            // Global Form Double-Submission Protection
            document.querySelectorAll('form').forEach(form => {
                form.addEventListener('submit', function() {
                    const formId = this.getAttribute('id');
                    let submitBtn = this.querySelector('button[type="submit"]');
                    
                    // Jika button ada di luar form (menggunakan atribut form="id")
                    if (!submitBtn && formId) {
                        submitBtn = document.querySelector(`button[type="submit"][form="${formId}"]`);
                    }

                    if (submitBtn && !submitBtn.hasAttribute('data-no-disable')) {
                        // Cari elemen untuk state loading yang lebih cantik
                        const btnText = submitBtn.querySelector('#btnText');
                        const btnIcon = submitBtn.querySelector('#btnIcon');

                        // Disable button
                        submitBtn.disabled = true;
                        submitBtn.classList.add('opacity-75', 'cursor-not-allowed');

                        // Jika memiliki struktur ID khusus kita, gunakan animasi yang pas
                        if (btnText && btnIcon) {
                            btnText.innerText = 'Memproses...';
                            btnIcon.innerHTML = '<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>';
                            btnIcon.classList.add('animate-spin');
                            btnIcon.setAttribute('viewBox', '0 0 24 24');
                        } else {
                            // Fallback untuk button biasa tanpa struktur khusus
                            submitBtn.innerHTML = `
                                <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Memproses...
                            `;
                        }
                    }
                });
            });
        });
    </script>
    @stack('scripts')
    @livewireScripts
</body>
</html>
