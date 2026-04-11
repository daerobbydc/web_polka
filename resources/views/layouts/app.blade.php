<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="description" content="@yield('description', $settings['site_description'] ?? 'Pendidikan vokasi berkualitas tinggi')">
    <meta name="theme-color" content="#1e3a8a">

    <title>@yield('title', $settings['site_name'] ?? 'Politeknik Krakatau')</title>
    
    <script>
        if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    </script>

    {{-- Favicon --}}
    <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}">
    <link rel="apple-touch-icon" href="{{ asset('favicon.ico') }}">

    {{-- Preconnect for performance --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    {{-- Google Fonts --}}
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

    {{-- Vite CSS --}}
    @vite(['resources/css/app.css'])

    {{-- Lottie Player --}}
    <script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"></script>

    {{-- Critical CSS inline --}}
    <style>
        /* Critical rendering path styles */
        *,*::before,*::after{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{font-family:'Plus Jakarta Sans','Outfit',system-ui,sans-serif;background:#f8fafc;color:#1e293b;line-height:1.6;overflow-x:hidden;margin:0}
        #mainHeader{position:fixed;top:0;left:0;right:0;z-index:1030;transition:all .4s cubic-bezier(.4,0,.2,1)}
        .header-scrolled{background:rgba(255,255,255,.95)!important;backdrop-filter:blur(12px);box-shadow:0 4px 30px rgba(0,0,0,.1)}
        .reveal{opacity:0;transform:translateY(30px);transition:all .8s cubic-bezier(.5,0,0,1)}
        .reveal.active{opacity:1;transform:translateY(0)}
        #scrollToTop{position:fixed;bottom:10px;right:30px;z-index:1000;display:none;width:50px;height:50px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#6366f1);border:none;color:white;cursor:pointer;align-items:center;justify-content:center;box-shadow:0 4px 15px rgba(59,130,246,.4);transition:all .3s ease}
        #scrollToTop.show{display:flex}
        .img-loading{background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:shimmer 1.5s infinite}
        @keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
        @media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
    </style>

    @stack('styles')
    @livewireStyles
</head>
<body>
    {{-- Skip to main content for accessibility --}}
    <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:bg-white focus:text-blue-600 focus:px-4 focus:py-2 focus:rounded-lg">
        Lewati ke konten utama
    </a>

    {{-- Header --}}
    @include('layouts.header')

    {{-- Main Content --}}
    <main id="main-content" class="page-transition">
        @yield('content')
    </main>

    {{-- Footer --}}
    @include('layouts.footer')

    {{-- Scroll to Top Button --}}
    <button id="scrollToTop" aria-label="Kembali ke atas">
        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
        </svg>
    </button>

    {{-- Toast Container --}}
    <div id="toast-container" class="toast-container"></div>

    {{-- Vite JS --}}
    @vite(['resources/js/app.js'])

    {{-- Stack for additional scripts --}}
    @stack('scripts')

    {{-- Service Worker Registration (optional) --}}
    <script>
        const themeToggleBtn = document.getElementById('theme-toggle-frontend');
        const themeToggleMobile = document.getElementById('theme-toggle-mobile');
        
        const toggleTheme = () => {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('color-theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('color-theme', 'dark');
            }
        };

        if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
        if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleTheme);

        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                // navigator.serviceWorker.register('/sw.js');
            });
        }
    </script>
    {{-- AI Chatbot Widget --}}
    @include('layouts.chatbot')

    @livewireScripts
</body>
</html>
