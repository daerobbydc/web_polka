<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
    <title inertia>{{ config('app.name', 'Politeknik Krakatau') }}</title>
    <meta name="description" content="Portal Resmi Politeknik Krakatau - Kampus vokasi teknologi dan rekayasa industri terdepan di Cilegon, Banten. Menghasilkan lulusan kompeten yang siap kerja di sektor industri nasional dan global.">
    <meta name="keywords" content="Politeknik Krakatau, POLKA, kampus vokasi Banten, kuliah teknik Cilegon, politeknik industri, PMB Politeknik Krakatau, teknik informatika, teknik mesin">
    <meta name="author" content="Politeknik Krakatau">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{{ url()->current() }}">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:site_name" content="Politeknik Krakatau">
    <meta property="og:locale" content="id_ID">
    <meta property="og:title" content="Politeknik Krakatau - Kampus Vokasi Teknologi Terdepan">
    <meta property="og:description" content="Pendidikan tinggi vokasi berbasis industri di kawasan industri Cilegon - Banten. Siap kerja dan terhubung langsung dengan industri strategis.">
    <meta property="og:image" content="{{ asset('images/krakatau_mascot.png') }}">

    <!-- Twitter Cards -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="@polka_krakatau">
    <meta name="twitter:title" content="Politeknik Krakatau - Kampus Vokasi Terdepan">
    <meta name="twitter:description" content="Pendidikan vokasi berkualitas dengan fasilitas modern dan kemitraan industri strategis di Cilegon, Banten.">
    <meta name="twitter:image" content="{{ asset('images/krakatau_mascot.png') }}">

    <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}">
    <link rel="apple-touch-icon" href="{{ asset('favicon.ico') }}">
    <meta name="theme-color" content="#0f172a">

    <!-- Fonts preconnect -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="dns-prefetch" href="https://fonts.googleapis.com">
    <link rel="dns-prefetch" href="https://cdn.jsdelivr.net">
    <link rel="dns-prefetch" href="https://unpkg.com">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet">

    <!-- Global Schema.org EducationalOrganization JSON-LD -->
    <script type="application/ld+json">
    {
        "@@context": "https://schema.org",
        "@@type": "CollegeOrUniversity",
        "name": "Politeknik Krakatau",
        "alternateName": ["POLKA", "Poltek Krakatau"],
        "url": "{{ url('/') }}",
        "logo": "{{ asset('images/krakatau_mascot.png') }}",
        "description": "Kampus vokasi berbasis industri di Cilegon Banten yang berkomitmen menghasilkan lulusan siap kerja bersertifikasi kompetensi.",
        "address": {
            "@@type": "PostalAddress",
            "addressLocality": "Cilegon",
            "addressRegion": "Banten",
            "addressCountry": "ID"
        },
        "sameAs": [
            "https://www.facebook.com",
            "https://www.instagram.com",
            "https://www.youtube.com"
        ]
    }
    </script>

    <!-- Dark Mode Initializer -->
    <script>
        if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    </script>

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
</head>
<body class="antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen selection:bg-blue-500 selection:text-white">
    @inertia
</body>
</html>
