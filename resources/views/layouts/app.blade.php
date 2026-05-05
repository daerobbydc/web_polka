<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <link rel="icon" type="image/x-icon" href="{{ isset($settings['app_favicon']) && trim($settings['app_favicon']) ? asset('storage/' . $settings['app_favicon']) : asset('favicon.ico') }}">
    <title>@yield('title', $settings['meta_title'] ?? $settings['site_name'] ?? 'Politeknik Krakatau')</title>
    
    {{-- SEO Meta Tags --}}
    <meta name="description" content="@yield('description', $settings['meta_description'] ?? $settings['site_description'] ?? 'Politeknik Krakatau - Institusi pendidikan vokasi terkemuka di Cilegon, Banten yang mencetak lulusan kompeten dan siap kerja di industri.')">
    <meta name="keywords" content="@yield('keywords', $settings['meta_keywords'] ?? 'politeknik, krakatau, cilegon, banten, pendidikan vokasi, kuliah industri')">
    <meta name="author" content="Politeknik Krakatau">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{{ url()->current() }}">
    
    {{-- Open Graph / Facebook --}}
    <meta property="og:type" content="website">
    <meta property="og:locale" content="id_ID">
    <meta property="og:site_name" content="{{ $settings['site_name'] ?? 'Politeknik Krakatau' }}">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:title" content="@yield('title', $settings['meta_title'] ?? $settings['site_name'] ?? 'Politeknik Krakatau')">
    <meta property="og:description" content="@yield('description', $settings['meta_description'] ?? $settings['site_description'] ?? 'Pendidikan vokasi berkualitas tinggi di Cilegon, Banten.')">
    <meta property="og:image" content="@yield('og_image', asset($settings['app_logo'] ?? 'images/og-image.jpg'))">

    {{-- Twitter --}}
    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="{{ url()->current() }}">
    <meta property="twitter:title" content="@yield('title', $settings['meta_title'] ?? $settings['site_name'] ?? 'Politeknik Krakatau')">
    <meta property="twitter:description" content="@yield('description', $settings['meta_description'] ?? $settings['site_description'] ?? 'Pendidikan vokasi berkualitas tinggi di Cilegon, Banten.')">
    <meta property="twitter:image" content="@yield('og_image', asset($settings['app_logo'] ?? 'images/og-image.jpg'))">
    <meta name="twitter:site" content="@@polkrak">
    <meta name="twitter:creator" content="@@polkrak">

    {{-- Structured Data (JSON-LD) --}}
    <script type="application/ld+json">
    {
      "@@context": "https://schema.org",
      "@@type": "EducationalOrganization",
      "name": "{{ $settings['site_name'] ?? 'Politeknik Krakatau' }}",
      "description": "{{ $settings['meta_description'] ?? 'Institusi pendidikan vokasi terkemuka di Cilegon, Banten.' }}",
      "url": "{{ url('/') }}",
      "logo": {
        "@@type": "ImageObject",
        "url": "{{ asset($settings['app_logo'] ?? 'favicon.ico') }}"
      },
      "sameAs": [
        "{{ $settings['social_facebook'] ?? 'https://facebook.com/politeknikkrakatau' }}",
        "{{ $settings['social_instagram'] ?? 'https://instagram.com/politeknikkrakatau' }}",
        "{{ $settings['social_twitter'] ?? '#' }}",
        "{{ $settings['social_linkedin'] ?? '#' }}"
      ],
      "address": {
        "@@type": "PostalAddress",
        "streetAddress": "{{ $settings['contact_address'] ?? 'Jl. Raya Cilegon No. 1' }}",
        "addressLocality": "Cilegon",
        "addressRegion": "Banten",
        "postalCode": "42447",
        "addressCountry": "ID"
      },
      "contactPoint": {
        "@@type": "ContactPoint",
        "telephone": "{{ $settings['contact_phone'] ?? '' }}",
        "contactType": "customer service",
        "email": "{{ $settings['contact_email'] ?? 'info@polka.ac.id' }}"
      }
    }
    </script>
    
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
    <link rel="manifest" href="{{ asset('manifest.json') }}">
    <meta name="theme-color" content="#0f172a">

    {{-- Preconnect for performance --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://unpkg.com" crossorigin>
    <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>

    {{-- Google Fonts --}}
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

    {{-- Vite CSS --}}
    @vite(['resources/css/app.css'])

    {{-- Lottie Player --}}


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
        #scrollToTop{position:fixed;bottom:20px;left:20px;z-index:1000;display:none;width:50px;height:50px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#6366f1);border:none;color:white;cursor:pointer;align-items:center;justify-content:center;box-shadow:0 4px 15px rgba(59,130,246,.4);transition:all .3s ease}
        @media (max-width: 480px) { #scrollToTop { bottom: 20px; width: 50px; height: 50px; } }
        #scrollToTop.show{display:flex}
        .img-loading{background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:shimmer 1.5s infinite}
        @keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
        @@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
    </style>

    @stack('styles')
    @livewireStyles
</head>
<body class="antialiased">
    {{-- Global Skeleton Loader --}}
    <div id="global-loader" class="fixed inset-0 z-[10000] bg-white dark:bg-slate-950 flex flex-col items-center justify-center transition-opacity duration-700">
        <div class="w-full max-w-7xl px-6 space-y-12">
            <div class="flex items-center justify-between mb-12">
                <div class="h-12 w-48 bg-slate-100 dark:bg-slate-800 rounded-2xl animate-pulse"></div>
                <div class="flex gap-4">
                    <div class="h-10 w-24 bg-slate-50 dark:bg-slate-900 rounded-xl animate-pulse"></div>
                    <div class="h-10 w-24 bg-slate-50 dark:bg-slate-900 rounded-xl animate-pulse"></div>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="h-96 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] animate-pulse"></div>
                <div class="h-96 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] animate-pulse"></div>
                <div class="h-96 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem] animate-pulse"></div>
            </div>
        </div>
    </div>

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

    {{-- Search Modal --}}
    <x-search-modal />

    {{-- Toast Container --}}
    <div id="toast-container" class="toast-container"></div>

    {{-- Vite JS --}}
    @vite(['resources/js/app.js'])

    {{-- Stack for additional scripts --}}
    @stack('scripts')

    {{-- Service Worker Registration (optional) --}}
    <script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js" defer></script>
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

        // Hide global loader as soon as possible
        window.addEventListener('load', () => {
            const loader = document.getElementById('global-loader');
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => loader.remove(), 700);
            }
        });

        // Service Worker Registration
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js').then(reg => {
                    console.log('Service Worker registered');
                }).catch(err => {
                    console.log('Service Worker registration failed: ', err);
                });
            });
        }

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

            @if(session('status'))
                setTimeout(() => {
                    if (window.Poltek && window.Poltek.Toast) {
                        window.Poltek.Toast.info("{{ session('status') }}");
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
    {{-- AI Chatbot Widget --}}
    @include('layouts.chatbot')

    @livewireScripts
</body>
</html>
