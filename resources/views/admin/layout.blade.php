<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Admin Panel - Politeknik Krakatau')</title>
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
    {{-- Vite Assets --}}
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @livewireStyles


    {{-- Preconnect for performance --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    {{-- Google Fonts --}}
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    
    <style>
        .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
        .nav-item { transition: all 0.2s ease; }
        .nav-item:hover { transform: translateX(4px); }
        .table-row { transition: all 0.2s ease; }
        .table-row:hover { background-color: #f8fafc; }

        /* Dark mode styles */
        .dark { background-color: #1a202c; color: #e2e8f0; }
        .dark .bg-white { background-color: #2d3748; color: #e2e8f0; }
        .dark .text-gray-800 { color: #e2e8f0; }
        .dark .text-gray-600 { color: #a0aec0; }
        .dark .text-gray-500 { color: #718096; }
        .dark .text-gray-900 { color: #e2e8f0; }
        .dark .border-gray-200 { border-color: #4a5568; }
        .dark .bg-gray-50 { background-color: #4a5568; }
        .dark .bg-gray-100 { background-color: #2d3748; }
        .dark .table-row:hover { background-color: #4a5568; }
        .dark .shadow { box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06); }

        /* Animations */
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.6s ease-out forwards;
            opacity: 0;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #a8a8a8; }
        .dark ::-webkit-scrollbar-track { background: #2d3748; }
        .dark ::-webkit-scrollbar-thumb { background: #4a5568; }

        /* Main content margin for sidebar */
        .main-content {
            margin-left: 0;
        }

        @media (min-width: 1024px) {
            .main-content {
                margin-left: 18rem; /* w-72 = 18rem */
            }
        }

        /* PREMIUM FORM STYLES (Global) */
        .sticky-header {
            position: sticky;
            top: -1.5rem; /* Adjusting for parent padding */
            z-index: 40;
            background: transparent;
            margin: -1.5rem -1.5rem 2rem -1.5rem;
            padding: 1rem 1.25rem;
            transition: all 0.3s ease;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        @media (min-width: 640px) {
            .sticky-header {
                flex-direction: row;
                align-items: center;
                justify-content: space-between;
                padding: 1.25rem 1.5rem;
                gap: 0;
            }
        }

        .dark .sticky-header {
            background: transparent;
            border-bottom: none;
        }

        .sticky-header.scrolled {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(16px);
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.1);
            padding: 0.75rem 1.5rem;
        }

        .dark .sticky-header.scrolled {
            background: rgba(15, 23, 42, 0.8);
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        @keyframes shimmer {
            100% { transform: translateX(100%); }
        }

        .input-premium {
            @apply w-full px-4 py-3 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all duration-200 outline-none;
        }

        .card-premium {
            @apply bg-white dark:bg-slate-800 rounded-xl p-5 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 relative;
        }
    </style>
    @stack('styles')
</head>
    <body class="bg-gray-100 dark:bg-gray-900" style="font-family: 'Inter', system-ui, -apple-system, sans-serif;">
    <div class="flex min-h-screen">
        <!-- Sidebar -->
        @include('admin.sidebar')

        <!-- Main Content Wrapper -->
        <div class="main-content flex-1 min-h-screen flex flex-col transition-all duration-300">
            <!-- Header -->
            <header class="sticky top-0 z-30 bg-white shadow-lg px-4 sm:px-6 py-4 border-b border-gray-200">
                <div class="flex justify-between items-center">
                    <div class="flex items-center space-x-4">
                        <!-- Mobile Menu Button -->
                        <button id="mobile-menu-btn" class="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 shadow-sm active:scale-90 transition-all mr-2">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </button>
                        
                        <!-- Mobile Logo -->
                        <div class="lg:hidden flex-shrink-0 mr-3">
                            <div class="w-9 h-9 bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center p-1.5 border border-slate-100 dark:border-slate-800 shadow-sm">
                                @php $logo = \App\Models\Setting::get('app_logo'); @endphp
                                @if($logo)
                                    <img src="{{ asset('storage/' . $logo) }}" alt="Logo" class="w-full h-full object-contain">
                                @else
                                    <span class="text-sm">🎓</span>
                                @endif
                            </div>
                        </div>
                        
                        <h1 class="text-xl sm:text-2xl font-bold text-gray-800 truncate">@yield('page-title', 'Dashboard')</h1>
                    </div>
                    <div class="flex items-center space-x-2 sm:space-x-4">
                        <div class="flex items-center space-x-2">
                            <a href="{{ route('admin.profile.edit') }}" class="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors flex items-center group">
                                <span class="hidden sm:inline mr-2">Halo, {{ auth()->user()->name }}</span>
                                <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                                </div>
                            </a>
                            <button id="theme-toggle" class="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                                <svg id="sun-icon" class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                                </svg>
                                <svg id="moon-icon" class="w-5 h-5 text-gray-600 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                                </svg>
                            </button>
                        </div>
                        <form method="POST" action="{{ route('logout') }}" class="inline">
                            @csrf
                            <button type="submit" class="bg-red-500 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm sm:text-base">
                                <span class="hidden sm:inline">Logout</span>
                                <svg class="w-5 h-5 sm:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>
            </header>

            <!-- Content -->
            <main class="flex-1 p-4 sm:p-6 overflow-x-hidden">
                @yield('content')
            </main>
        </div>
    </div>

    <script>
        // Dark mode toggle functionality
        const themeToggle = document.getElementById('theme-toggle');
        const sunIcon = document.getElementById('sun-icon');
        const moonIcon = document.getElementById('moon-icon');
        const body = document.body;

        // Check for saved theme preference or default to light mode
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (currentTheme === 'dark') {
            body.classList.add('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark');
            const isDark = body.classList.contains('dark');

            if (isDark) {
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
                localStorage.setItem('theme', 'dark');
            } else {
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
                localStorage.setItem('theme', 'light');
            }
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                if (typeof openSidebar === 'function') {
                    openSidebar();
                }
            });
        }

        // Add loading animation for table rows
        document.addEventListener('DOMContentLoaded', () => {
            const rows = document.querySelectorAll('.table-row');
            rows.forEach((row, index) => {
                row.style.animationDelay = `${index * 0.05}s`;
                row.classList.add('animate-fade-in');
            });
        });

        // Enhanced delete confirmation
        function confirmDelete(name) {
            return confirm(`Apakah Anda yakin ingin menghapus "${name}"?`);
        }

        // Global Sticky Header Scroll Effect
        window.addEventListener('scroll', () => {
            const topHeader = document.querySelector('.sticky-header');
            if (topHeader) {
                if (window.scrollY > 20) {
                    topHeader.classList.add('scrolled');
                } else {
                    topHeader.classList.remove('scrolled');
                }
            }
        });

        // Add confirmation to delete buttons
        document.querySelectorAll('form[onsubmit]').forEach(form => {
            form.addEventListener('submit', function(e) {
                const name = this.closest('tr')?.querySelector('.font-semibold')?.textContent || 'item ini';
                if (!confirmDelete(name)) {
                    e.preventDefault();
                }
            });
        });
    </script>
    @stack('scripts')
    @livewireScripts
</body>

</html>
