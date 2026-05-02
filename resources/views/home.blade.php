@extends('layouts.app')

@section('title', $settings['site_name'] ?? 'Politeknik Krakatau')

@section('content')
    {{-- Typed.js for Interactive Text --}}


    <style>
        @keyframes gradient-x {

            0%,
            100% {
                background-position: 0% 50%;
            }

            50% {
                background-position: 100% 50%;
            }
        }

        .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 5s ease infinite;
        }

        .shadow-glow {
            text-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
        }

        .hero-text-block {
            transition: transform 0.1s ease-out;
            will-change: transform;
        }

        .typed-cursor {
            color: #60a5fa;
            font-size: 0.8em;
            margin-left: 4px;
        }

        /* Reveal Animations */
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: transform, opacity;
        }

        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }

        .reveal-delay-1 {
            transition-delay: 100ms;
        }

        .reveal-delay-2 {
            transition-delay: 200ms;
        }

        .reveal-delay-3 {
            transition-delay: 300ms;
        }

        .reveal-delay-4 {
            transition-delay: 400ms;
        }

        .reveal-delay-5 {
            transition-delay: 500ms;
        }

        @media (max-width: 768px) {
            .reveal {
                transition-duration: 0.8s;
            }
        }

    </style>

    {{-- Hero Section --}}
    <section class="relative min-h-[70vh] lg:min-h-[85vh] bg-[#0f172a] dark:bg-slate-950 pt-20 md:pt-28 overflow-hidden">
        {{-- Advanced Background Effects --}}
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            {{-- Interactive Mouse Glow --}}
            <div id="hero-mouse-glow" class="absolute inset-0 z-0 opacity-0 transition-opacity duration-1000"
                style="background: radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59, 130, 246, 0.15), transparent 80%);">
            </div>

            {{-- Subtle Mesh Gradients with Parallax --}}
            <div class="bg-parallax absolute top-[-10%] right-[-10%] w-[50%] h-[60%] bg-blue-600/20 blur-[120px] rounded-full"
                data-speed="0.05"></div>
            <div class="bg-parallax absolute bottom-[-10%] left-[-10%] w-[40%] h-[50%] bg-indigo-600/10 blur-[100px] rounded-full"
                data-speed="-0.03"></div>

            {{-- Precision Tech Grid --}}
            <div class="absolute inset-0 opacity-[0.15] dark:opacity-[0.05]"
                style="background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0); background-size: 32px 32px;">
            </div>

            {{-- Architectural Lines --}}
            <div
                class="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent">
            </div>
        </div>

        {{-- Main Content Container --}}
        <div class="relative w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12 pt-8 pb-16 md:pt-12 md:pb-20 z-10">
            <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                {{-- Left Content --}}
                <div class="text-left order-2 lg:order-1 max-w-2xl mx-auto lg:mx-0">
                    {{-- Elite Badge --}}
                    <div class="reveal mb-8">
                        <div
                            class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md">
                            <span class="relative flex h-2 w-2">
                                <span
                                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            <span class="text-[10px] md:text-xs font-bold text-blue-300 uppercase tracking-widest">Kampus
                                Perjuangan</span>
                        </div>
                    </div>

                    {{-- Main Heading --}}
                    <div class="hero-text-block">
                        <h1
                            class="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[1.1] tracking-tighter">
                            Bangun Karir<br>
                            <span id="typed-keyword"
                                class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-600 to-yellow-400 animate-gradient-x shadow-glow">Masa
                                Depan</span>
                        </h1>
                        <p class="text-lg md:text-2xl font-bold text-slate-400 mb-10 italic opacity-80">di Politeknik
                            Krakatau</p>
                    </div>

                    {{-- Description --}}
                    <div class="reveal">
                        <div class="border-l-4 border-blue-600 pl-6 mb-12 max-w-xl">
                            <p class="text-slate-400 text-sm md:text-lg leading-relaxed">
                                Menghasilkan tenaga ahli profesional yang siap kerja melalui kurikulum berbasis industri dan
                                fasilitas laboratorium lengkap.
                            </p>
                        </div>
                    </div>

                    {{-- CTA Buttons --}}
                    <div class="reveal">
                        <div class="flex flex-row gap-3 md:gap-6 mb-16">
                            <a href="https://pmb.polka.ac.id" target="_blank"
                                class="flex-1 px-4 py-3.5 !bg-white dark:!bg-blue-600 !text-slate-950 dark:!text-white rounded-full font-black text-[9px] sm:text-xs md:text-sm uppercase tracking-widest hover:bg-blue-50 dark:hover:bg-blue-700 transition-all text-center flex items-center justify-center gap-1.5 group shadow-xl shadow-white/10">
                                Daftar
                                <svg class="w-3 h-3 group-hover:translate-x-1 transition-transform !text-slate-950 dark:!text-white" fill="none"
                                    stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                            <a href="{{ route('map.index') }}"
                                class="flex-1 px-4 py-3.5 !bg-yellow-400 dark:!bg-yellow-500 !text-slate-950 rounded-full font-black text-[9px] sm:text-xs md:text-sm uppercase tracking-widest hover:bg-yellow-500 dark:hover:bg-yellow-600 transition-all text-center flex items-center justify-center gap-1.5 group shadow-lg shadow-yellow-400/20">
                                Peta
                                <svg class="w-3 h-3 group-hover:translate-x-1 transition-transform !text-slate-950" fill="none"
                                    stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                        d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        </div>

                        {{-- Partners Mini List --}}
                        @if($partners->count() > 0)
                            <div class="flex flex-wrap items-center gap-6 md:gap-8 transition-all duration-700">
                                <span class="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Industry
                                    Partners:</span>
                                <div class="flex flex-wrap items-center gap-6">
                                    @foreach($partners->take(3) as $partner)
                                        <div class="h-6 md:h-8 flex items-center">
                                            <img src="{{ asset('storage/' . $partner->logo) }}"
                                                class="h-full w-auto object-contain hover:scale-110 transition-transform brightness-100 dark:brightness-125"
                                                alt="{{ $partner->name }}" title="{{ $partner->name }}"
                                                loading="lazy"
                                                onerror="this.onerror=null; this.src='https://placehold.co/100x40?text={{ urlencode($partner->name) }}'">
                                        </div>
                                    @endforeach
                                    @if($partners->count() > 3)
                                        <span class="text-[10px] text-slate-500 font-bold">+{{ $partners->count() - 3 }}
                                            Others</span>
                                    @endif
                                </div>
                            </div>
                        @endif
                    </div>
                </div>

                {{-- Right Content - Student Image & Floating Stats --}}
                <div class="hidden lg:flex reveal reveal-delay-5 relative items-center justify-center">
                    {{-- Decorative Glow behind image --}}
                    <div class="absolute w-[120%] h-[120%] bg-blue-500/10 rounded-full blur-[100px]"></div>

                    {{-- Student Image Container - Refined Size --}}
                    <div class="relative z-10 w-[500px] xl:w-[620px] group">
                        {{-- Main Image - Clean & Sharp --}}
                        <div class="relative transition-all duration-700 group-hover:scale-[1.03]">
                            <img src="{{ asset('images/hero/student.png') }}" alt="Mahasiswa Politeknik Krakatau"
                                class="w-full h-auto object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.4)]">
                        </div>

                        {{-- Floating Value Tags - Repositioned to edges --}}
                        {{-- Tag 1: Akreditasi --}}
                        <div
                            class="absolute top-[10%] -left-24 z-20 animate-float opacity-90 hover:opacity-100 transition-opacity">
                            <div
                                class="glass px-5 py-3 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                                <div class="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
                                    <svg class="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </div>
                                <div>
                                    <div class="text-[9px] text-white/40 uppercase font-black tracking-widest mb-0.5">Status
                                    </div>
                                    <div class="text-[11px] font-bold text-white uppercase tracking-wider">Terakreditasi
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- Tag 2: Praktikum --}}
                        <div
                            class="absolute top-[10%] -right-6 z-20 animate-float-slow opacity-80 hover:opacity-100 transition-opacity">
                            <div
                                class="glass px-4 py-2.5 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                                <div class="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
                                    <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                    </svg>
                                </div>
                                <div class="hidden sm:block">
                                    <div class="text-[8px] text-white/40 uppercase font-black tracking-widest">Metode</div>
                                    <div class="text-[10px] font-bold text-white uppercase tracking-wider">70% Praktikum
                                    </div>
                                </div>
                            </div>
                        </div>

                        {{-- Tag 3: Karir --}}
                        <div
                            class="absolute bottom-[15%] -left-20 z-20 animate-float opacity-90 hover:opacity-100 transition-opacity">
                            <div
                                class="glass px-5 py-3 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                                <div class="w-9 h-9 rounded-xl bg-cyan-500/20 flex items-center justify-center shrink-0">
                                    <svg class="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <div class="text-[9px] text-white/40 uppercase font-black tracking-widest mb-0.5">
                                        Lulusan</div>
                                    <div class="text-[11px] font-bold text-white uppercase tracking-wider">Siap Kerja</div>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </div>

        {{-- Scroll Indicator --}}
        <div class="absolute bottom-10 left-12 hidden xl:block">
            <div class="flex items-center gap-4 text-white/20 overflow-hidden">
                <span class="text-[10px] font-bold uppercase tracking-[0.5em] origin-left -rotate-90">Scroll</span>
                <div class="w-px h-24 bg-gradient-to-b from-white/40 to-transparent"></div>
            </div>
        </div>
    </section>

    {{-- Services Section - Premium Cool White --}}
    <section class="py-16 md:py-24 relative overflow-hidden bg-white dark:bg-slate-950">
        <div class="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
            style="background-image: radial-gradient(circle at 1px 1px, #000 1px, transparent 0); background-size: 32px 32px;">
        </div>
        <div
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-cyan-500/5 blur-[120px] rounded-full">
        </div>

        <div class="relative w-full max-w-[1400px] mx-auto px-6">
            <div class="text-center mb-12 reveal">
                <span
                    class="inline-flex items-center px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-600 text-[10px] font-black uppercase tracking-widest mb-6">🚀
                    Layanan Digital</span>
                <h2 class="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter">
                    Layanan <span
                        class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Unggulan</span>
                </h2>
                <p class="text-slate-500 mx-auto max-w-xl font-medium">
                    Sistem informasi terintegrasi untuk mendukung efisiensi akademik dan administrasi.
                </p>
            </div>

            @if($services->count() > 0)
            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
                @foreach($services as $service)
                    <div class="reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                        {{-- Premium Service Card --}}
                        <div class="service-card group relative p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] hover:border-blue-500/30 transition-all duration-500 flex flex-col items-center text-center h-full overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/10">
                            
                            {{-- Dynamic Decorative Gradient --}}
                            <div class="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br {{ $service->color ?? 'from-blue-500 to-indigo-600' }} opacity-[0.03] group-hover:opacity-[0.08] rounded-full blur-3xl transition-opacity duration-500"></div>
                            
                            {{-- Icon/Image Container --}}
                            <div class="relative mb-8">
                                {{-- Subtle Background Glow --}}
                                <div class="absolute inset-0 bg-gradient-to-br {{ $service->color ?? 'from-blue-500 to-indigo-600' }} blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                                
                                <div class="relative w-24 h-24 rounded-3xl flex items-center justify-center text-5xl bg-gradient-to-br {{ $service->bg_color ?? 'from-slate-50 to-slate-100' }} dark:{{ $service->bg_color ?? 'from-slate-800 to-slate-900' }} shadow-inner border border-white/50 dark:border-slate-700/50 overflow-hidden group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                    @if(!empty($service->image))
                                        <img src="{{ Str::startsWith($service->image, 'http') ? $service->image : url('storage/' . $service->image) }}" 
                                             class="w-full h-full object-cover" 
                                             alt="{{ $service->title }}"
                                             loading="lazy">
                                    @elseif(!empty($service->icon))
                                        <div class="drop-shadow-sm">
                                            {!! $service->icon !!}
                                        </div>
                                    @else
                                        <svg class="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    @endif
                                </div>
                            </div>

                            {{-- Content --}}
                            <div class="relative z-10 flex-grow">
                                <h3 class="text-xl font-extrabold text-slate-800 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors tracking-tight">
                                    {{ $service->title }}
                                </h3>
                                <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                    {{ $service->description }}
                                </p>
                            </div>

                            {{-- Action Label --}}
                            <div class="mt-8 flex items-center gap-2 px-6 py-2 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                <span class="text-[9px] font-black uppercase tracking-[0.2em]">Buka Layanan</span>
                                <svg class="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </div>

                            @if($service->href)
                                <a href="{{ $service->href }}" class="absolute inset-0 z-20" aria-label="Akses {{ $service->title }}"></a>
                            @endif
                        </div>
                    </div>
                @endforeach
            </div>
            @endif
        </div>
    </section>

    {{-- News Section - Premium Deep Night --}}
    <section id="news-section" class="py-16 md:py-24 bg-white dark:bg-black relative overflow-hidden border-t border-slate-100 dark:border-white/5">
        {{-- Subtle Light Grid --}}
        <div class="absolute inset-0 opacity-[0.05] dark:opacity-[0.02] pointer-events-none"
            style="background-image: radial-gradient(circle at 1px 1px, #000 1px, transparent 0); background-size: 40px 40px;">
        </div>

        {{-- Soft Cinematic Glows --}}
        <div
            class="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none">
        </div>
        <div
            class="absolute bottom-0 left-[-5%] w-[500px] h-[500px] bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none">
        </div>

        <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 reveal">
                <div class="max-w-2xl">
                    <span
                        class="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">📰
                        Informasi Terkini</span>
                    <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                        Berita & <span
                            class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Pengumuman</span>
                    </h2>
                    <p class="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed max-w-xl font-medium">
                        Tetap ikuti perkembangan terbaru mengenai kegiatan akademik, prestasi mahasiswa, dan inovasi kampus
                        kami.
                    </p>
                </div>
                <div class="mt-8 md:mt-0">
                    <a href="{{ url('/news') }}"
                        class="group inline-flex items-center gap-3 px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-600 dark:text-slate-400 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 transition-all text-[10px] font-black uppercase tracking-widest shadow-sm">
                        Lihat Semua
                        <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none"
                            stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </div>

            @if($news->count() > 0)
                <div class="swiper news-swiper overflow-visible">
                    <div class="swiper-wrapper">
                        @foreach($news as $newsItem)
                            <div class="swiper-slide h-auto">
                                <article class="group h-full bg-white dark:bg-slate-900/50 backdrop-blur-md border border-slate-100 dark:border-white/10 rounded-[2.5rem] hover:shadow-[0_20px_60px_rgba(59,130,246,0.15)] hover:border-blue-500/50 transition-all duration-500 flex flex-col relative overflow-hidden">
                                    
                                    {{-- Image with Gradient Overlay --}}
                                    <div class="relative h-64 overflow-hidden group/img bg-slate-100 dark:bg-slate-800">
                                        @if($newsItem->image)
                                            <img src="{{ Str::startsWith($newsItem->image, 'http://') || Str::startsWith($newsItem->image, 'https://') ? $newsItem->image : asset('storage/' . $newsItem->image) }}"
                                                class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                                alt="{{ $newsItem->title }}"
                                                loading="lazy">
                                        @else
                                            <div class="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center text-4xl">📰</div>
                                        @endif
                                        
                                        {{-- Overlay Gradient --}}
                                        <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 dark:opacity-80 transition-opacity duration-500"></div>
                                        
                                        {{-- Floating Date Tag - Glassmorphism --}}
                                        <div class="absolute top-6 left-6">
                                            <div class="px-4 py-2 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-xl flex flex-col items-center border border-white/20 dark:border-white/5">
                                                <span class="text-[14px] font-black text-blue-600 dark:text-blue-400 leading-none">{{ $newsItem->published_at->translatedFormat('d') }}</span>
                                                <span class="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter">{{ $newsItem->published_at->translatedFormat('M') }}</span>
                                            </div>
                                        </div>

                                        {{-- Category Badge --}}
                                        <div class="absolute bottom-6 left-6">
                                            <span class="px-4 py-1.5 bg-blue-600/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-xl shadow-lg border border-white/10">Berita</span>
                                        </div>
                                    </div>

                                    {{-- Content --}}
                                    <div class="p-8 flex flex-col flex-grow">
                                        <h3 class="text-xl font-extrabold text-slate-800 dark:text-white mb-4 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug tracking-tight">
                                            {{ $newsItem->title }}
                                        </h3>
                                        <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 mb-8 opacity-80">
                                            {!! strip_tags($newsItem->excerpt ?? $newsItem->content) !!}
                                        </p>
                                        
                                        <div class="mt-auto pt-6 border-t border-slate-50 dark:border-slate-800/50 flex items-center justify-between">
                                            <a href="{{ url('/news/' . $newsItem->slug) }}"
                                                class="group/btn inline-flex items-center gap-3 text-blue-600 dark:text-blue-400 font-black text-[10px] uppercase tracking-[0.2em]">
                                                BACA SELENGKAPNYA
                                                <div class="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-900/30 group-hover/btn:bg-blue-600 group-hover/btn:text-white flex items-center justify-center transition-all duration-300">
                                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                    </svg>
                                                </div>
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        @endforeach
                    </div>

                    {{-- Pagination --}}
                    <div class="swiper-pagination !-bottom-2"></div>
                </div>

                {{-- Swiper Initialization for News --}}
                <script>
                    document.addEventListener('DOMContentLoaded', function () {
                        new Swiper('.news-swiper', {
                            slidesPerView: 1,
                            spaceBetween: 24,
                            grabCursor: true,
                            pagination: {
                                el: '.swiper-pagination',
                                clickable: true,
                            },
                            breakpoints: {
                                640: { slidesPerView: 1.5 },
                                768: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }
                        });
                    });
                </script>
            @endif
        </div>
    </section>

    {{-- Facilities Section - Premium Deep Night --}}
    <section class="py-16 md:py-24 bg-white dark:bg-black relative overflow-hidden border-y border-slate-100 dark:border-white/5">
        {{-- Subtle Light Background Texture --}}
        <div class="absolute inset-0 opacity-[0.05] dark:opacity-[0.02] pointer-events-none"
            style="background-image: radial-gradient(circle at 1px 1px, #000 1px, transparent 0); background-size: 40px 40px;">
        </div>

        <div class="w-full max-w-[1400px] mx-auto px-6 relative z-10">
            <div class="text-center mb-12 reveal">
                <span
                    class="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6">🏢
                    Fasilitas Modern</span>
                <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                    Fasilitas <span
                        class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Kampus</span>
                </h2>
                <p class="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-16 font-medium">
                    Mendukung proses belajar mengajar dengan fasilitas berstandar industri dan teknologi terkini.
                </p>

                @if($facilities->count() > 0)
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        @foreach($facilities->take(6) as $facility)
                            <div class="reveal" style="transition-delay: {{ $loop->index * 50 }}ms;">
                                <div
                                    class="p-8 bg-white dark:bg-[#050505]/60 backdrop-blur-md border border-slate-200/60 dark:border-white/10 rounded-[2.5rem] flex items-start gap-6 group hover:shadow-[0_20px_50px_rgba(6,182,212,0.1)] hover:border-blue-200 dark:hover:border-blue-500/30 transition-all duration-500 text-left relative overflow-hidden">
                                    {{-- Accent decoration --}}
                                    <div
                                        class="absolute top-0 right-0 w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full -mr-12 -mt-12 transition-transform duration-700 group-hover:scale-150">
                                    </div>

                                    <div
                                        class="relative z-10 shrink-0 w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 text-3xl overflow-hidden group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                        @if($facility->image)
                                            <img src="{{ asset('storage/' . $facility->image) }}" class="w-full h-full object-cover" loading="lazy">
                                        @else
                                            <i class="{{ $facility->icon ?? 'fas fa-building' }} opacity-80 transition-opacity"></i>
                                        @endif
                                    </div>
                                    <div class="relative z-10">
                                        <h3
                                            class="font-bold text-slate-800 dark:text-white mb-2 text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                            {{ $facility->title }}
                                        </h3>
                                        <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 opacity-80">
                                            {{ $facility->description }}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        @endforeach
                    </div>
                    <div class="text-center mt-20 reveal">
                        <a href="{{ route('map.index') }}"
                            class="inline-flex items-center gap-3 px-10 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-full font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white hover:border-blue-600 dark:hover:bg-blue-600 dark:hover:text-white dark:hover:border-blue-600 transition-all group shadow-sm hover:shadow-blue-500/20">
                            Lihat Semua Fasilitas
                            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none"
                                stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                    d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>
                @endif
            </div>
        </div>
    </section>

    {{-- Lecturers Section - Premium Tabbed View --}}
    <section class="py-16 md:py-24 bg-white dark:bg-black relative overflow-hidden border-b border-slate-100 dark:border-white/5"
        x-data="{ activeProdi: 'all' }">

        <div class="w-full max-w-[1400px] mx-auto px-6 relative z-10">
            <div class="text-center mb-12 reveal">
                <span
                    class="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6">
                    <span class="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
                    Dosen Kami
                </span>
                <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                    Dosen <span
                        class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Profesional</span>
                </h2>
                <p class="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium text-base md:text-lg">
                    Dibimbing oleh para ahli dan praktisi industri yang berdedikasi tinggi di setiap program studi.
                </p>
            </div>

            {{-- Prodi Navigation Tabs --}}
            <div class="flex flex-wrap justify-center gap-3 mb-16 reveal">
                <button @click="activeProdi = 'all'"
                    :class="activeProdi === 'all' ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'bg-white dark:bg-[#0a0a0a] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-black border border-slate-200 dark:border-white/5'"
                    class="px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-300">
                    Semua Dosen
                </button>
                @foreach($lecturerPrograms as $program)
                    <button @click="activeProdi = '{{ $program->id }}'"
                        :class="activeProdi === '{{ $program->id }}' ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'bg-white dark:bg-[#0a0a0a] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-black border border-slate-200 dark:border-white/5'"
                        class="px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-300">
                        {{ $program->name }}
                    </button>
                @endforeach
            </div>

            {{-- Panel: Semua Dosen --}}
            <div x-show="activeProdi === 'all'" x-transition:enter="transition ease-out duration-500"
                x-transition:enter-start="opacity-0 translate-y-8" x-transition:enter-end="opacity-100 translate-y-0">
                @if($lecturers->count() > 0)
                    <div class="swiper lecturer-swiper-all overflow-visible">
                        <div class="swiper-wrapper">
                            @foreach($lecturers as $lecturer)
                                @include('partials.lecturer-card', ['lecturer' => $lecturer])
                            @endforeach
                        </div>
                        {{-- Navigation --}}
                        <div class="flex justify-center gap-4 mt-12">
                            <button
                                class="lecturer-all-prev w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 transition-all shadow-sm">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                class="lecturer-all-next w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 transition-all shadow-sm">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                @endif
            </div>

            {{-- Panels: Per Prodi --}}
            @foreach($lecturerPrograms as $program)
                <div x-show="activeProdi === '{{ $program->id }}'" x-cloak x-transition:enter="transition ease-out duration-500"
                    x-transition:enter-start="opacity-0 translate-y-8" x-transition:enter-end="opacity-100 translate-y-0">
                    <div class="swiper lecturer-swiper-{{ $program->id }} overflow-visible">
                        <div class="swiper-wrapper">
                            @foreach($program->lecturers as $lecturer)
                                @include('partials.lecturer-card', ['lecturer' => $lecturer])
                            @endforeach
                        </div>
                        {{-- Navigation --}}
                        <div class="flex justify-center gap-4 mt-12">
                            <button
                                class="lecturer-{{ $program->id }}-prev w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 transition-all shadow-sm">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                class="lecturer-{{ $program->id }}-next w-12 h-12 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 transition-all shadow-sm">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>

        <script>
            document.addEventListener('DOMContentLoaded', function () {
                const initSwiper = (selector, next, prev) => {
                    new Swiper(selector, {
                        slidesPerView: 1,
                        spaceBetween: 30,
                        loop: false,
                        grabCursor: true,
                        navigation: { nextEl: next, prevEl: prev },
                        breakpoints: {
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                            1280: { slidesPerView: 4 },
                        }
                    });
                };

                // Init All
                initSwiper('.lecturer-swiper-all', '.lecturer-all-next', '.lecturer-all-prev');

                // Init Per Prodi
                @foreach($lecturerPrograms as $program)
                    initSwiper('.lecturer-swiper-{{ $program->id }}', '.lecturer-{{ $program->id }}-next', '.lecturer-{{ $program->id }}-prev');
                @endforeach
                    });
        </script>
    </section>

    {{-- Testimonials Section --}}
    <section class="py-16 md:py-28 bg-white dark:bg-black relative overflow-hidden">
        {{-- Swiper CSS --}}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />

        <div class="w-full max-w-[1400px] mx-auto px-6 relative z-10">
            <div class="text-center mb-20 reveal">
                <div
                    class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6">
                    <span class="relative flex h-2 w-2">
                        <span
                            class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Kisah Sukses
                </div>
                <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                    Apa Kata <span class="text-blue-600">Alumni</span> Kami?
                </h2>
                <p class="text-slate-500 dark:text-slate-400 mx-auto max-w-xl text-lg opacity-80 leading-relaxed font-medium">
                    Testimoni asli dari lulusan yang telah meraih kesuksesan di dunia kerja.
                </p>
            </div>

            @if($testimonials->count() > 0)
                <div class="swiper testimonial-swiper !pb-20">
                    <div class="swiper-wrapper">
                        @foreach($testimonials as $testimonial)
                            <div class="swiper-slide h-full">
                                <div
                                    class="bg-white dark:bg-[#020617]/60 backdrop-blur-xl border border-slate-200/60 dark:border-white/10 rounded-[2rem] p-10 md:p-12 h-full flex flex-col relative group transition-all duration-500 hover:border-blue-500/20 hover:shadow-[0_20px_50px_rgba(59,130,246,0.08)]">
                                    {{-- Accent Quote --}}
                                    <div
                                        class="absolute top-10 right-10 text-slate-100 dark:text-white/5 group-hover:text-blue-50 dark:group-hover:text-blue-900/30 transition-colors duration-500">
                                        <svg width="60" height="60" fill="currentColor" viewBox="0 0 24 24">
                                            <path
                                                d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                        </svg>
                                    </div>

                                    <div class="relative z-10 flex flex-col h-full">
                                        {{-- Quote Text --}}
                                        <div class="flex-grow">
                                            <p
                                                class="text-slate-600 dark:text-slate-400 italic leading-relaxed text-lg md:text-xl font-medium mb-12 border-l-4 border-blue-500/20 pl-6">
                                                "{{ $testimonial->message }}"
                                            </p>
                                        </div>

                                        {{-- Alumni Info --}}
                                        <div class="flex items-center gap-6 pt-10 border-t border-slate-100 dark:border-white/5">
                                            <div class="relative shrink-0">
                                                <div
                                                    class="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20">
                                                    {{ strtoupper(substr($testimonial->name, 0, 1)) }}
                                                </div>
                                                <div
                                                    class="absolute -bottom-1 -right-1 w-6 h-6 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-md">
                                                    <div class="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                                                </div>
                                            </div>
                                            <div class="min-w-0">
                                                <h4 class="font-black text-slate-900 dark:text-white text-lg md:text-xl leading-tight truncate">
                                                    {{ $testimonial->name }}
                                                </h4>
                                                <p
                                                    class="text-[11px] md:text-xs text-blue-600 dark:text-blue-400 font-extrabold uppercase tracking-widest mt-1.5 flex items-center gap-2">
                                                    {{ $testimonial->program }}
                                                    <span class="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
                                                    <span class="text-slate-400">Class of {{ $testimonial->graduation_year }}</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        @endforeach
                    </div>

                    {{-- Pagination (Custom Styled) --}}
                    <div class="swiper-pagination !bottom-0"></div>
                </div>

                <style>
                    .testimonial-swiper {
                        padding: 20px 0 !important;
                    }

                    .testimonial-swiper .swiper-pagination-bullet {
                        width: 10px;
                        height: 10px;
                        background: #cbd5e1;
                        opacity: 1;
                        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    }

                    .testimonial-swiper .swiper-pagination-bullet-active {
                        width: 35px;
                        border-radius: 20px;
                        background: #3b82f6;
                    }
                </style>

                {{-- Swiper JS --}}
                <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
                <script>
                    document.addEventListener('DOMContentLoaded', function () {
                        new Swiper('.testimonial-swiper', {
                            slidesPerView: 1,
                            spaceBetween: 40,
                            loop: true,
                            grabCursor: true,
                            autoHeight: false, // Ensure grid look
                            autoplay: {
                                delay: 6000,
                                disableOnInteraction: false,
                            },
                            pagination: {
                                el: '.swiper-pagination',
                                clickable: true,
                            },
                            breakpoints: {
                                768: { slidesPerView: 2 },
                                1280: { slidesPerView: 3 },
                            }
                        });
                    });
                </script>
            @endif
        </div>
    </section>
    {{-- Statistics Section --}}
    <section class="py-24 bg-white dark:bg-black relative overflow-hidden">
        <div
            class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:opacity-[0.01] pointer-events-none">
        </div>
        <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <livewire:statistics-counter :statistics="$statistics" />
        </div>
    </section>

    {{-- Partners Section --}}
    <section class="py-16 bg-white dark:bg-black border-t border-slate-100 dark:border-white/5 overflow-hidden">
        <div class="w-full max-w-[1400px] mx-auto px-6">
            <div class="text-center mb-12 reveal">
                <span class="text-[10px] font-black text-blue-400 dark:text-blue-500 uppercase tracking-[0.4em] mb-4 block">Trusted by
                    Industry</span>
            </div>
            @if($partners->count() > 0)
                <div class="reveal overflow-hidden relative">
                    <div class="flex animate-scroll gap-20 py-8 transition-opacity">
                        @foreach($partners as $partner)
                            <div class="shrink-0 transition-all duration-500 brightness-100 dark:brightness-200 dark:grayscale">
                                <img src="{{ asset('storage/' . $partner->logo) }}" class="h-8 md:h-12 w-auto object-contain"
                                    alt="{{ $partner->name }}">
                            </div>
                        @endforeach
                        {{-- Seamless Loop Duplicate --}}
                        @foreach($partners as $partner)
                            <div class="shrink-0 transition-all duration-500 brightness-100 dark:brightness-200 dark:grayscale">
                                <img src="{{ asset('storage/' . $partner->logo) }}" class="h-8 md:h-12 w-auto object-contain"
                                    alt="{{ $partner->name }}">
                            </div>
                        @endforeach
                    </div>
                </div>
            @endif
        </div>
    </section>

    {{-- CTA Section --}}
    <section class="py-24 relative overflow-hidden bg-slate-950 border-t border-white/5">
        <div class="absolute inset-0">
            <div class="absolute top-0 right-0 w-[50%] h-full bg-blue-600/10 blur-[120px] rounded-full"></div>
            <div class="absolute bottom-0 left-0 w-[30%] h-full bg-indigo-600/10 blur-[100px] rounded-full"></div>
        </div>

        <div class="relative w-full max-w-[1400px] mx-auto px-6 text-center">
            <div class="reveal">
                <h2 class="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
                    Mulailah Langkah <span class="text-blue-400">Transformasi</span> Anda
                </h2>
                <p class="text-slate-400 mb-12 mx-auto max-w-2xl leading-relaxed text-lg">
                    Bergabunglah dengan ekosistem pendidikan terbaik untuk mencetak karir masa depan yang gemilang.
                </p>
                <div class="flex flex-col sm:flex-row gap-6 justify-center">
                    <a href="https://pmb.polka.ac.id" target="_blank"
                        class="px-10 py-5 !bg-white dark:!bg-blue-600 !text-slate-950 dark:!text-white rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-white/10 flex items-center justify-center gap-2 group">
                        Daftar PMB Sekarang
                        <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                    <a href="{{ url('/kontak') }}"
                        class="px-10 py-5 !bg-yellow-400 dark:!bg-yellow-500 !text-slate-950 rounded-full font-black text-sm uppercase tracking-widest hover:bg-yellow-500 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-yellow-400/20">
                        Hubungi Tim PMB
                        <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    </section>

    {{-- Globe Styles --}}
    <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;500;700&display=swap"
        rel="stylesheet">
    <style>
        #stars-canvas,
        #globe-canvas {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
        }

        #globe-canvas:active {
            cursor: grabbing;
        }

        .globe-container {
            position: relative;
            width: 100%;
            height: 280px;
            border-radius: 1rem;
            overflow: hidden;
        }

        @media (min-width: 640px) {
            .globe-container {
                height: 320px;
            }
        }

        @media (min-width: 768px) {
            .globe-container {
                height: 380px;
            }
        }

        @media (min-width: 1024px) {
            .globe-container {
                height: 420px;
            }
        }

        @media (min-width: 1280px) {
            .globe-container {
                height: 500px;
            }
        }

        .font-orbitron {
            font-family: 'Orbitron', monospace;
        }

        .globe-stat {
            background: rgba(0, 20, 50, 0.85);
            border: 1px solid rgba(0, 232, 255, 0.25);
            padding: 4px 8px;
            clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
            text-align: right;
        }

        .globe-stat-label {
            font-family: 'Orbitron', monospace;
            font-size: 0.4rem;
            letter-spacing: 1px;
            color: rgba(0, 232, 255, 0.5);
            text-transform: uppercase;
        }

        .globe-stat-value {
            font-family: 'Orbitron', monospace;
            font-size: 0.75rem;
            font-weight: 700;
            color: #00e8ff;
        }

        #globe-tooltip {
            display: none;
        }

        @media (min-width: 1280px) {
            .globe-container {
                height: 500px;
            }
        }
    </style>

    {{-- Three.js Globe --}}

    {{-- Globe Styles --}}
    <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap" rel="stylesheet">
    <style>
        #stars-canvas,
        #globe-canvas {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }

        #stars-canvas {
            z-index: 1;
            pointer-events: none;
        }

        #globe-canvas {
            z-index: 2;
            cursor: grab;
        }

        #globe-canvas:active {
            cursor: grabbing;
        }

        .font-orbitron {
            font-family: 'Orbitron', monospace;
        }

        #globe-tooltip {
            position: absolute;
            display: none;
            background: rgba(0, 20, 50, 0.92);
            border: 1px solid #00e8ff;
            padding: 6px 12px;
            border-radius: 4px;
            z-index: 20;
            pointer-events: none;
            white-space: nowrap;
            clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%);
        }

        #tip-city {
            font-family: 'Orbitron', monospace;
            font-size: 0.65rem;
            color: #00e8ff;
            font-weight: 700;
        }

        #tip-info {
            font-size: 0.7rem;
            color: #e0f0ff;
        }
    </style>

    {{-- Three.js --}}
    <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"></script>

    <script>
        document.addEventListener('DOMContentLoaded', function () {
            // --- Typewriter (Must be first to ensure it works independently) ---
            if (document.querySelector('#typed-keyword')) {
                new Typed('#typed-keyword', {
                    strings: ['Masa Depan', 'Profesional', 'Global', 'Sukses'],
                    typeSpeed: 60,
                    backSpeed: 40,
                    backDelay: 3000,
                    loop: true,
                    showCursor: true,
                    cursorChar: '_',
                    autoInsertCss: true
                });
            }

            if (typeof THREE === 'undefined') {
                console.error('Three.js belum dimuat!');
                return;
            }

            /* ─────────────────────────────────────────
               CANVAS SETUP
            ───────────────────────────────────────── */
            const starCanvas = document.getElementById('stars-canvas');
            const globeCanvas = document.getElementById('globe-canvas');
            if (!globeCanvas) return;

            const container = globeCanvas.parentElement;

            function getSize() {
                return { w: container.offsetWidth || 480, h: container.offsetHeight || 420 };
            }

            /* ─────────────────────────────────────────
               STARFIELD (2D Canvas)
            ───────────────────────────────────────── */
            const sCtx = starCanvas ? starCanvas.getContext('2d') : null;

            function resizeStarCanvas() {
                if (!starCanvas || !container) return;
                starCanvas.width = container.offsetWidth;
                starCanvas.height = container.offsetHeight;
            }
            resizeStarCanvas();

            const stars = Array.from({ length: 120 }, () => ({
                x: Math.random() * starCanvas.width,
                y: Math.random() * starCanvas.height,
                r: Math.random() * 1.4 + 0.3,
                a: Math.random(),
                speed: Math.random() * 0.003 + 0.001
            }));

            function drawStars() {
                if (!sCtx || !starCanvas) return;
                resizeStarCanvas();
                sCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
                stars.forEach(s => {
                    s.a += s.speed;
                    const alpha = (Math.sin(s.a) + 1) / 2 * 0.8 + 0.1;
                    sCtx.beginPath();
                    sCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                    sCtx.fillStyle = `rgba(180,220,255,${alpha})`;
                    sCtx.fill();
                });
                requestAnimationFrame(drawStars);
            }
            drawStars();

            /* ─────────────────────────────────────────
               THREE.JS SCENE
            ───────────────────────────────────────── */
            /* ─────────────────────────────────────────
               THREE.JS SCENE SETUP
            ───────────────────────────────────────── */
            let { w: W, h: H } = getSize();

            const renderer = new THREE.WebGLRenderer({ canvas: globeCanvas, antialias: true, alpha: true });
            renderer.setSize(W, H);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.setClearColor(0x000000, 0);

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
            camera.position.set(0, 0, 4);

            // Lights
            scene.add(new THREE.AmbientLight(0xffffff, 0.8));
            const pointLight = new THREE.PointLight(0x00e8ff, 2, 10);
            pointLight.position.set(2, 2, 2);
            scene.add(pointLight);

            /* ─────────────────────────────────────────
               HOLOGRAPHIC LOGO
            ───────────────────────────────────────── */
            const logoGroup = new THREE.Group();
            scene.add(logoGroup);

            const textureLoader = new THREE.TextureLoader();
            @php
                $appLogo = trim($settings['app_logo'] ?? '');
                $logoUrl = !empty($appLogo) ? asset('storage/' . $appLogo) : asset('images/mascot.png');
            @endphp
            const logoUrl = "{{ $logoUrl }}";

            const logoTexture = textureLoader.load(logoUrl);

            // Holographic Shader Material
            const hologramMaterial = new THREE.ShaderMaterial({
                uniforms: {
                    uTime: { value: 0 },
                    uTexture: { value: logoTexture },
                    uColor: { value: new THREE.Color(0x00e8ff) }
                },
                vertexShader: `
                                    varying vec2 vUv;
                                    varying vec3 vPosition;
                                    void main() {
                                        vUv = uv;
                                        vPosition = position;
                                        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                                    }
                                `,
                fragmentShader: `
                                    uniform float uTime;
                                    uniform sampler2D uTexture;
                                    uniform vec3 uColor;
                                    varying vec2 vUv;
                                    varying vec3 vPosition;

                                    void main() {
                                        vec4 texColor = texture2D(uTexture, vUv);

                                        // Scanlines effect
                                        float scanline = sin(vUv.y * 100.0 + uTime * 5.0) * 0.1 + 0.9;

                                        // Flickering effect
                                        float flicker = sin(uTime * 20.0) * 0.05 + 0.95;

                                        // Edge glow
                                        float edgeGlow = pow(1.0 - vUv.y, 2.0) * 0.2;

                                        float alpha = texColor.a * (0.7 + edgeGlow) * flicker;

                                        // Tint the logo with a holographic blue/cyan
                                        vec3 finalColor = mix(texColor.rgb, uColor, 0.4);

                                        gl_FragColor = vec4(finalColor * scanline, alpha);
                                    }
                                `,
                transparent: true,
                side: THREE.DoubleSide
            });

            // Create the main logo plane
            const logoGeometry = new THREE.PlaneGeometry(2, 2);
            const logoMesh = new THREE.Mesh(logoGeometry, hologramMaterial);
            logoGroup.add(logoMesh);

            // Add back-glow
            const glowGeometry = new THREE.PlaneGeometry(2.5, 2.5);
            const glowMaterial = new THREE.MeshBasicMaterial({
                map: logoTexture,
                color: 0x00e8ff,
                transparent: true,
                opacity: 0.1,
                side: THREE.DoubleSide
            });
            const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
            glowMesh.position.z = -0.05;
            logoGroup.add(glowMesh);

            /* ─────────────────────────────────────────
               TECHNICAL RINGS & DECORATION
            ───────────────────────────────────────── */
            function createTechRing(radius, width, color, speed, rotationAxis = 'z') {
                const geometry = new THREE.TorusGeometry(radius, width, 2, 100);
                const material = new THREE.MeshBasicMaterial({
                    color: color,
                    transparent: true,
                    opacity: 0.3,
                    wireframe: true
                });
                const ring = new THREE.Mesh(geometry, material);

                return {
                    mesh: ring,
                    update: (time) => {
                        ring.rotation[rotationAxis] = time * speed;
                    }
                };
            }

            const rings = [
                createTechRing(1.2, 0.01, 0x00e8ff, 0.5),
                createTechRing(1.3, 0.005, 0x0088ff, -0.3, 'y'),
                createTechRing(1.5, 0.02, 0x0044ff, 0.2, 'x')
            ];

            rings.forEach(r => scene.add(r.mesh));

            // Floating bits (data particles)
            const particlesCount = 50;
            const particlesGeometry = new THREE.BufferGeometry();
            const posArray = new Float32Array(particlesCount * 3);

            for (let i = 0; i < particlesCount * 3; i++) {
                posArray[i] = (Math.random() - 0.5) * 5;
            }

            particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            const particlesMaterial = new THREE.PointsMaterial({
                size: 0.02,
                color: 0x00e8ff,
                transparent: true,
                opacity: 0.5
            });

            const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
            scene.add(particlesMesh);

            /* ─────────────────────────────────────────
               INTERACTION & ANIMATION
            ───────────────────────────────────────── */
            let isDragging = false;
            let autoRotate = true;
            let rotVelX = 0, rotVelY = 0;
            let prevMX = 0, prevMY = 0;

            globeCanvas.addEventListener('mousedown', e => {
                isDragging = true; autoRotate = false;
                prevMX = e.clientX; prevMY = e.clientY;
            });

            window.addEventListener('mouseup', () => {
                isDragging = false;
                setTimeout(() => { autoRotate = true; }, 2000);
            });

            window.addEventListener('mousemove', e => {
                if (isDragging) {
                    const dx = e.clientX - prevMX;
                    const dy = e.clientY - prevMY;
                    logoGroup.rotation.y += dx * 0.01;
                    logoGroup.rotation.x += dy * 0.01;
                    prevMX = e.clientX; prevMY = e.clientY;
                }
            });

            let time = 0;
            function animate() {
                requestAnimationFrame(animate);
                time += 0.01;

                if (autoRotate) {
                    logoGroup.rotation.y += 0.005;
                    logoGroup.rotation.x = Math.sin(time * 0.5) * 0.1;
                }

                // Update shader
                hologramMaterial.uniforms.uTime.value = time;

                // Update rings
                rings.forEach(r => r.update(time));

                // Animate particles
                particlesMesh.rotation.y = time * 0.05;

                renderer.render(scene, camera);
            }
            animate();

            /* ─────────────────────────────────────────
               RESIZE
            ───────────────────────────────────────── */
            window.addEventListener('load', () => {
                const skeleton = document.getElementById('news-skeleton');
                const content = document.getElementById('news-content');
                if (skeleton && content) {
                    setTimeout(() => {
                        skeleton.classList.add('hidden');
                        content.classList.remove('hidden');
                        // Trigger reveal animations
                        window.dispatchEvent(new Event('scroll'));
                    }, 800);
                }
            });

            // Resize handling
            window.addEventListener('resize', () => {
                const { w, h } = getSize();
                renderer.setSize(w, h);
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
                resizeStarCanvas();
            });

            /* ─────────────────────────────────────────
               HERO INTERACTIVITY (Parallax)
            ───────────────────────────────────────── */

            // Mouse Interactivity for Background
            const heroSection = document.querySelector('section.relative.min-h-\\[70vh\\]');
            const mouseGlow = document.getElementById('hero-mouse-glow');
            const parallaxEls = document.querySelectorAll('.bg-parallax');

            if (heroSection && mouseGlow) {
                heroSection.addEventListener('mousemove', (e) => {
                    const rect = heroSection.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;

                    mouseGlow.style.setProperty('--mouse-x', `${x}%`);
                    mouseGlow.style.setProperty('--mouse-y', `${y}%`);
                    mouseGlow.style.opacity = '1';

                    // Parallax movement
                    parallaxEls.forEach(el => {
                        const speed = parseFloat(el.getAttribute('data-speed'));
                        const xOffset = (e.clientX - window.innerWidth / 2) * speed;
                        const yOffset = (e.clientY - window.innerHeight / 2) * speed;
                        el.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
                    });
                });

                heroSection.addEventListener('mouseleave', () => {
                    mouseGlow.style.opacity = '0';
                });
            }

            // Services Spotlight Interaction
            const serviceCards = document.querySelectorAll('.service-card');
            serviceCards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    card.style.setProperty('--mouse-x', `${x}%`);
                    card.style.setProperty('--mouse-y', `${y}%`);
                });
            });

            // Mouse Parallax for Hero Text
            const heroBlock = document.querySelector('.hero-text-block');
            if (heroBlock) {
                document.addEventListener('mousemove', (e) => {
                    const nx = (e.clientX / window.innerWidth) - 0.5;
                    const ny = (e.clientY / window.innerHeight) - 0.5;
                    heroBlock.style.transform = `perspective(1000px) rotateX(${ny * -4}deg) rotateY(${nx * 4}deg) translateZ(10px)`;
                });
            }

            // --- Scroll Reveal Logic ---
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        // Optional: stop observing after reveal
                        // revealObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px'
            });

            document.querySelectorAll('.reveal').forEach(el => {
                revealObserver.observe(el);
            });

            // --- Mobile Compatibility for Parallax/Glow ---
            if (window.innerWidth < 1024 && mouseGlow) {
                // Auto-pulse glow on mobile instead of mouse follow
                let glowAngle = 0;
                function pulseGlow() {
                    glowAngle += 0.02;
                    const x = 50 + Math.cos(glowAngle) * 30;
                    const y = 50 + Math.sin(glowAngle) * 30;
                    mouseGlow.style.setProperty('--mouse-x', `${x}%`);
                    mouseGlow.style.setProperty('--mouse-y', `${y}%`);
                    mouseGlow.style.opacity = '0.6';
                    requestAnimationFrame(pulseGlow);
                }
                pulseGlow();

                // Subtle float for parallax elements on mobile
                parallaxEls.forEach((el, i) => {
                    el.classList.add('animate-float' + (i % 2 === 0 ? '' : '-slow'));
                });
            }

        }); // DOMContentLoaded
    </script>
    <script src="https://unpkg.com/typed.js@2.1.0/dist/typed.umd.js" defer></script>
@endsection
@endsection