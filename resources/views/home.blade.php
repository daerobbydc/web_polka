@extends('layouts.app')

@section('title', $settings['site_name'] ?? 'Politeknik Krakatau')

@section('content')
    {{-- Hero Section --}}
    <section class="relative min-h-[90vh] lg:min-h-screen bg-[#0f172a] pt-24 md:pt-32 overflow-hidden">
        {{-- Advanced Background Effects --}}
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            {{-- Subtle Mesh Gradients --}}
            <div class="absolute top-[-10%] right-[-10%] w-[50%] h-[60%] bg-blue-600/20 blur-[120px] rounded-full"></div>
            <div class="absolute bottom-[-10%] left-[-10%] w-[40%] h-[50%] bg-indigo-600/10 blur-[100px] rounded-full">
            </div>

            {{-- Precision Tech Grid --}}
            <div class="absolute inset-0 opacity-[0.15]"
                style="background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0); background-size: 32px 32px;">
            </div>

            {{-- Architectural Lines --}}
            <div
                class="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent">
            </div>
        </div>

        {{-- Main Content Container --}}
        <div class="relative w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12 pt-12 pb-24 md:pt-20 md:pb-32 z-10">
            <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                {{-- Left Content --}}
                <div class="text-left order-2 lg:order-1 max-w-2xl mx-auto lg:mx-0">
                    {{-- Elite Badge --}}
                    <div class="reveal mb-8">
                        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md">
                            <span class="relative flex h-2 w-2">
                                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            <span class="text-[10px] md:text-xs font-bold text-blue-300 uppercase tracking-widest">Kampus Perjuangan</span>
                        </div>
                    </div>

                    {{-- Main Heading --}}
                    <div class="reveal">
                        <h1 class="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[1.1] tracking-tighter">
                            Bangun Karir<br>
                            <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-200">Masa Depan</span>
                        </h1>
                        <p class="text-lg md:text-2xl font-bold text-slate-400 mb-10 italic opacity-80">di Politeknik Krakatau</p>
                    </div>

                    {{-- Description --}}
                    <div class="reveal">
                        <div class="border-l-4 border-blue-600 pl-6 mb-12 max-w-xl">
                            <p class="text-slate-400 text-sm md:text-lg leading-relaxed">
                                Menghasilkan tenaga ahli profesional yang siap kerja melalui kurikulum berbasis industri dan fasilitas laboratorium lengkap.
                            </p>
                        </div>
                    </div>

                    {{-- CTA Buttons --}}
                    <div class="reveal">
                        <div class="flex flex-col sm:flex-row gap-4 md:gap-6 mb-16">
                            <a href="https://pmb.polka.ac.id" target="_blank" class="px-8 py-4 bg-white text-slate-950 rounded-full font-black text-xs md:text-sm uppercase tracking-widest hover:scale-105 transition-all text-center flex items-center justify-center gap-2 group shadow-xl shadow-white/5">
                                Daftar Sekarang
                                <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                            </a>
                            <a href="{{ url('/prodi') }}" class="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-black text-xs md:text-sm uppercase tracking-widest hover:bg-white/10 transition-all text-center">
                                Program Studi
                            </a>
                        </div>

                        {{-- Partners Mini List --}}
                        @if($partners->count() > 0)
                            <div class="flex flex-wrap items-center gap-6 md:gap-8 opacity-40 grayscale group hover:opacity-100 transition-all duration-700">
                                <span class="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Industry Partners:</span>
                                <div class="flex flex-wrap items-center gap-6">
                                    @foreach($partners->take(3) as $partner)
                                        <div class="h-6 md:h-8 flex items-center">
                                            <img src="{{ asset('storage/' . $partner->logo) }}" 
                                                 class="h-full w-auto object-contain opacity-70 hover:opacity-100 transition-opacity" 
                                                 alt="{{ $partner->name }}"
                                                 title="{{ $partner->name }}"
                                                 onerror="this.src='https://via.placeholder.com/100x40?text={{ urlencode($partner->name) }}'">
                                        </div>
                                    @endforeach
                                    @if($partners->count() > 3)
                                        <span class="text-[10px] text-slate-500 font-bold">+{{ $partners->count() - 3 }} Others</span>
                                    @endif
                                </div>
                            </div>
                        @endif
                    </div>
                </div>

                {{-- Right Content - Refined Globe --}}
                <div class="hidden lg:flex reveal reveal-delay-5 relative items-center justify-center">
                    {{-- Decorative Glow behind globe --}}
                    <div class="absolute w-[120%] h-[120%] bg-blue-500/10 rounded-full blur-[100px]"></div>

                    {{-- Floating Value Tags (Jargon) --}}
                    {{-- Tag 1: Akreditasi --}}
                    <div class="absolute top-[5%] -left-12 z-20 animate-float">
                        <div
                            class="glass px-5 py-3 rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                            <div class="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                <svg class="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            </div>
                            <div>
                                <div
                                    class="text-[10px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">
                                    Status</div>
                                <div class="text-xs font-bold text-white uppercase tracking-wider">Terakreditasi</div>
                            </div>
                        </div>
                    </div>

                    {{-- Tag 2: Praktikum --}}
                    <div class="absolute top-[40%] -right-12 z-20 animate-float-slow">
                        <div
                            class="glass px-5 py-3 rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                            <div class="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                                <svg class="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                            </div>
                            <div>
                                <div
                                    class="text-[10px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">
                                    Kuliah</div>
                                <div class="text-xs font-bold text-white uppercase tracking-wider">70% Praktikum</div>
                            </div>
                        </div>
                    </div>

                    {{-- Tag 3: Karir --}}
                    <div class="absolute bottom-[10%] -left-6 z-20 animate-float">
                        <div
                            class="glass px-5 py-3 rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                            <div class="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                                <svg class="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <div
                                    class="text-[10px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">
                                    Lulusan</div>
                                <div class="text-xs font-bold text-white uppercase tracking-wider">Siap Kerja</div>
                            </div>
                        </div>
                    </div>

                    {{-- Globe Container --}}
                    <div
                        class="globe-container w-[450px] h-[450px] xl:w-[550px] xl:h-[550px] relative z-10 transition-transform duration-700 hover:scale-105">
                        <canvas id="stars-canvas"
                            class="absolute inset-0 w-full h-full pointer-events-none opacity-30"></canvas>
                        <canvas id="globe-canvas" class="absolute inset-0 w-full h-full cursor-grab"></canvas>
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

    {{-- Statistics Section --}}
    <section class="py-24 bg-white relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <livewire:statistics-counter :statistics="$statistics" />
        </div>
    </section>

    {{-- News Section --}}
    <section id="news-section" class="py-12 md:py-24 bg-slate-50 relative">
        <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16 reveal">
                <span class="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6">📰 Informasi Terkini</span>
                <h2 class="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter">
                    Berita & <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Pengumuman</span>
                </h2>
                <p class="text-slate-500 mx-auto max-w-xl">
                    Tetap ikuti perkembangan terbaru mengenai kegiatan akademik, riset, dan prestasi mahasiswa kami.
                </p>
            </div>

            @if($news->count() > 0)
                <div id="news-content" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    @foreach($news as $newsItem)
                        <div class="reveal h-full" style="transition-delay: {{ $loop->index * 100 }}ms;">
                            <article class="group relative bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 h-full flex flex-col">
                                {{-- Image --}}
                                <div class="relative overflow-hidden h-56">
                                    @if($newsItem->image)
                                        <img src="{{ Str::startsWith($newsItem->image, 'http://') || Str::startsWith($newsItem->image, 'https://') ? $newsItem->image : asset('storage/' . $newsItem->image) }}"
                                            alt="{{ $newsItem->title }}"
                                            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            loading="lazy">
                                    @else
                                        <div class="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                                            <span class="text-5xl">📰</span>
                                        </div>
                                    @endif
                                    <div class="absolute top-4 left-4">
                                        <span class="px-3 py-1 bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest rounded-lg">Update</span>
                                    </div>
                                </div>

                                {{-- Content --}}
                                <div class="p-8 flex flex-col flex-grow">
                                    <div class="flex items-center gap-3 mb-4 text-slate-400 text-[11px] font-bold uppercase tracking-widest">
                                        <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                        {{ $newsItem->published_at->format('d M Y') }}
                                    </div>
                                    <h3 class="text-xl font-bold text-slate-800 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors">
                                        {{ $newsItem->title }}
                                    </h3>
                                    <div class="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3">
                                        {!! $newsItem->excerpt ?? Str::limit(strip_tags($newsItem->content), 120) !!}
                                    </div>
                                    <div class="mt-auto pt-6 border-t border-slate-100">
                                        <a href="{{ url('/news/' . $newsItem->slug) }}" class="inline-flex items-center gap-2 text-blue-600 text-[11px] font-black uppercase tracking-widest group/link">
                                            Baca Selengkapnya
                                            <svg class="w-4 h-4 transition-transform group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>
                    @endforeach
                </div>

                <div class="text-center mt-20 reveal">
                    <a href="{{ url('/news') }}" class="px-10 py-4 bg-white border border-slate-200 text-slate-800 rounded-full font-black text-[11px] uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm">
                        Lihat Semua Berita
                    </a>
                </div>
            @endif
        </div>
    </section>

    {{-- Services Section --}}
    <section class="py-12 md:py-24 relative overflow-hidden bg-slate-950">
        <div class="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-blue-500/5 blur-[120px] rounded-full"></div>

        <div class="relative w-full max-w-[1400px] mx-auto px-6">
            <div class="text-center mb-16 reveal">
                <span class="inline-flex items-center px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-widest mb-6">🚀 Layanan Digital</span>
                <h2 class="text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter">
                    Layanan <span class="text-cyan-400">Unggulan</span>
                </h2>
                <p class="text-slate-400 mx-auto max-w-xl">
                    Sistem informasi terintegrasi untuk mendukung efisiensi akademik dan administrasi.
                </p>
            </div>

            @if($services->count() > 0)
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    @foreach($services as $service)
                        <div class="reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                            <div class="group relative p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-indigo-600/10 transition-all duration-500 text-center h-full">
                                <div class="w-20 h-20 mx-auto mb-6 bg-slate-900 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform shadow-xl">
                                    {{ $service->icon }}
                                </div>
                                <h3 class="font-bold text-white mb-3 text-lg">{{ $service->title }}</h3>
                                <p class="text-sm text-slate-400 leading-relaxed">{{ $service->description }}</p>
                                @if($service->href)
                                    <a href="{{ $service->href }}" class="absolute inset-0 z-20"></a>
                                @endif
                            </div>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>
    </section>

    {{-- Facilities Section --}}
    <section class="py-12 md:py-24 bg-white border-y border-slate-100">
        <div class="w-full max-w-[1400px] mx-auto px-6">
            <div class="text-center mb-16 reveal">
                <span class="inline-flex items-center px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-6">🏢 Fasilitas Modern</span>
                <h2 class="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter">
                    Fasilitas <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">Kampus</span>
                </h2>
                <p class="text-slate-500 mx-auto max-w-xl">
                    Lingkungan belajar yang kondusif dengan peralatan laboratorium standar industri global.
                </p>
            </div>

            @if($facilities->count() > 0)
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    @foreach($facilities as $facility)
                        <div class="reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                            <div class="p-8 bg-slate-50 border border-slate-100 rounded-3xl flex items-start gap-6 group hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 transition-all transition-all duration-300">
                                <div class="shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 flex items-center justify-center text-white text-3xl shadow-lg shadow-indigo-500/20">
                                    {{ $facility->icon }}
                                </div>
                                <div>
                                    <h3 class="font-bold text-slate-800 mb-2 text-lg group-hover:text-indigo-600 transition-colors">{{ $facility->title }}</h3>
                                    <p class="text-sm text-slate-500 leading-relaxed">{{ $facility->description }}</p>
                                </div>
                            </div>
                        </div>
                    @endforeach
                </div>
            @endif
        </div>
    </section>

    {{-- Testimonials Section --}}
    <section class="py-16 md:py-28 bg-slate-50 relative overflow-hidden">
        {{-- Swiper CSS --}}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
        
        <div class="w-full max-w-[1400px] mx-auto px-6 relative z-10">
            <div class="text-center mb-20 reveal">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6">
                    <span class="relative flex h-2 w-2">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Success Stories
                </div>
                <h2 class="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter">
                    Apa Kata <span class="text-blue-600">Alumni</span> Kami?
                </h2>
                <p class="text-slate-500 mx-auto max-w-xl text-lg opacity-80 leading-relaxed font-medium">
                    Testimoni asli dari lulusan yang telah meraih kesuksesan di dunia kerja.
                </p>
            </div>

            @if($testimonials->count() > 0)
                <div class="swiper testimonial-swiper !pb-20">
                    <div class="swiper-wrapper">
                        @foreach($testimonials as $testimonial)
                            <div class="swiper-slide h-full">
                                <div class="bg-white border border-slate-200/60 rounded-[2rem] p-10 md:p-12 h-full flex flex-col relative group transition-all duration-500 hover:border-blue-500/20 hover:shadow-[0_20px_50px_rgba(59,130,246,0.08)]">
                                    {{-- Accent Quote --}}
                                    <div class="absolute top-10 right-10 text-slate-100 group-hover:text-blue-50 transition-colors duration-500">
                                        <svg width="60" height="60" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                                    </div>

                                    <div class="relative z-10 flex flex-col h-full">
                                        {{-- Quote Text --}}
                                        <div class="flex-grow">
                                            <p class="text-slate-600 italic leading-relaxed text-lg md:text-xl font-medium mb-12 border-l-4 border-blue-500/20 pl-6">
                                                "{{ $testimonial->message }}"
                                            </p>
                                        </div>

                                        {{-- Alumni Info --}}
                                        <div class="flex items-center gap-6 pt-10 border-t border-slate-100">
                                            <div class="relative shrink-0">
                                                <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20">
                                                    {{ strtoupper(substr($testimonial->name, 0, 1)) }}
                                                </div>
                                                <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                                                    <div class="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                                                </div>
                                            </div>
                                            <div class="min-w-0">
                                                <h4 class="font-black text-slate-900 text-lg md:text-xl leading-tight truncate">{{ $testimonial->name }}</h4>
                                                <p class="text-[11px] md:text-xs text-blue-600 font-extrabold uppercase tracking-widest mt-1.5 flex items-center gap-2">
                                                    {{ $testimonial->program }}
                                                    <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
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
                    document.addEventListener('DOMContentLoaded', function() {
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

    {{-- Partners Section --}}
    <section class="py-16 bg-white border-t border-slate-100 overflow-hidden">
        <div class="w-full max-w-[1400px] mx-auto px-6">
            <div class="text-center mb-12 reveal">
                <span class="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mb-4 block">Trusted by Industry</span>
            </div>
            @if($partners->count() > 0)
                <div class="reveal overflow-hidden relative">
                    <div class="flex animate-scroll gap-20 py-8 opacity-40 hover:opacity-100 transition-opacity">
                        @foreach($partners as $partner)
                            <div class="shrink-0 grayscale hover:grayscale-0 transition-all duration-500">
                                <img src="{{ asset('storage/' . $partner->logo) }}" class="h-8 md:h-12 w-auto object-contain" alt="{{ $partner->name }}">
                            </div>
                        @endforeach
                        {{-- Seamless Loop Duplicate --}}
                        @foreach($partners as $partner)
                            <div class="shrink-0 grayscale hover:grayscale-0 transition-all duration-500">
                                <img src="{{ asset('storage/' . $partner->logo) }}" class="h-8 md:h-12 w-auto object-contain" alt="{{ $partner->name }}">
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
                    <a href="https://pmb.polka.ac.id" target="_blank" class="px-10 py-5 bg-white text-slate-950 rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-white/5">
                        Daftar PMB Sekarang
                    </a>
                    <a href="{{ url('/kontak') }}" class="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                        Hubungi Tim PMB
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

            if (typeof THREE === 'undefined') {
                console.error('Three.js belum dimuat!');
                return;
            }

            /* ─────────────────────────────────────────
               CANVAS SETUP
            ───────────────────────────────────────── */
            const starCanvas = document.getElementById('stars-canvas');
            const globeCanvas = document.getElementById('globe-canvas');
            if (!starCanvas || !globeCanvas) return;

            const container = globeCanvas.parentElement;

            function getSize() {
                return { w: container.offsetWidth || 480, h: container.offsetHeight || 420 };
            }

            /* ─────────────────────────────────────────
               STARFIELD (2D Canvas)
            ───────────────────────────────────────── */
            const sCtx = starCanvas.getContext('2d');

            function resizeStarCanvas() {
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
            let { w: W, h: H } = getSize();

            const renderer = new THREE.WebGLRenderer({ canvas: globeCanvas, antialias: true, alpha: true });
            renderer.setSize(W, H);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            renderer.setClearColor(0x000000, 0);

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
            camera.position.set(0, 0, 2.8);

            // Lights
            scene.add(new THREE.AmbientLight(0x334466, 1.2));
            const dirLight = new THREE.DirectionalLight(0x6699ff, 1.5);
            dirLight.position.set(3, 2, 3);
            scene.add(dirLight);
            const rimLight = new THREE.DirectionalLight(0x00eeff, 0.6);
            rimLight.position.set(-3, -1, -2);
            scene.add(rimLight);

            /* ─────────────────────────────────────────
               GLOBE TEXTURE (Canvas)
            ───────────────────────────────────────── */
            const texSize = 1024;
            const tc = Object.assign(document.createElement('canvas'), {
                width: texSize, height: texSize / 2
            }).getContext('2d');

            // Ocean
            const og = tc.createLinearGradient(0, 0, 0, texSize / 2);
            og.addColorStop(0, '#010e22');
            og.addColorStop(0.5, '#020f28');
            og.addColorStop(1, '#011020');
            tc.fillStyle = og;
            tc.fillRect(0, 0, texSize, texSize / 2);

            function ll2xy(lat, lon) {
                return {
                    x: (lon + 180) / 360 * texSize,
                    y: (90 - lat) / 180 * (texSize / 2)
                };
            }

            function drawContinent(pts, fill, stroke) {
                if (pts.length < 2) return;
                const p0 = ll2xy(pts[0][0], pts[0][1]);
                tc.beginPath();
                tc.moveTo(p0.x, p0.y);
                pts.slice(1).forEach(p => { const q = ll2xy(p[0], p[1]); tc.lineTo(q.x, q.y); });
                tc.closePath();
                tc.fillStyle = fill; tc.fill();
                tc.strokeStyle = stroke; tc.lineWidth = 2; tc.stroke();
            }

            drawContinent([[70, -140], [72, -100], [70, -80], [60, -65], [45, -53], [35, -75], [25, -80], [20, -87], [15, -85], [10, -83], [8, -77], [10, -75], [5, -77], [0, -78], [-5, -80], [0, -78], [10, -75], [20, -105], [22, -110], [28, -115], [32, -117], [38, -123], [48, -124], [58, -137], [60, -145], [65, -168], [68, -166], [72, -157], [70, -140]], '#0e3060', '#1a6ab0');
            drawContinent([[10, -75], [5, -77], [0, -78], [-5, -80], [-10, -75], [-20, -70], [-35, -58], [-55, -65], [-55, -70], [-50, -73], [-45, -73], [-40, -72], [-30, -71], [-20, -70], [-10, -75], [0, -50], [5, -52], [10, -60], [10, -75]], '#0d2a58', '#1560a0');
            drawContinent([[72, 25], [68, 30], [60, 28], [55, 24], [50, 30], [45, 28], [44, 15], [43, 8], [44, 3], [48, -2], [52, -4], [58, -3], [60, 5], [60, 10], [55, 10], [55, 14], [58, 18], [62, 18], [65, 14], [70, 20], [72, 25]], '#102e62', '#1a70b8');
            drawContinent([[37, 10], [35, 12], [30, 32], [20, 38], [10, 42], [0, 42], [-10, 40], [-20, 35], [-30, 30], [-35, 20], [-34, 18], [-25, 15], [-15, 12], [-5, 10], [0, 8], [5, 2], [0, -5], [5, -10], [10, -15], [15, -17], [20, -17], [25, -15], [30, -10], [37, 10]], '#0c2850', '#14609a');
            drawContinent([[72, 25], [72, 60], [70, 80], [65, 100], [60, 120], [50, 140], [35, 140], [25, 122], [20, 110], [10, 105], [0, 104], [5, 100], [10, 98], [20, 92], [25, 85], [30, 78], [35, 72], [40, 60], [45, 50], [40, 40], [35, 37], [38, 30], [42, 28], [44, 28], [45, 38], [50, 30], [55, 24], [60, 28], [68, 30], [72, 25]], '#0e3268', '#1a72bb');
            drawContinent([[-15, 130], [-12, 136], [-14, 142], [-18, 148], [-28, 154], [-38, 148], [-38, 140], [-34, 136], [-32, 128], [-22, 114], [-18, 122], [-15, 130]], '#0c2a55', '#1560a2');
            drawContinent([[-6, 106], [-7, 110], [-8, 114], [-8, 116], [-9, 118], [-8, 115], [-8, 112], [-7, 108], [-6, 106]], '#1a4488', '#00e8ff'); // Indonesia

            // Grid
            tc.lineWidth = 1;
            for (let lat = -80; lat <= 80; lat += 20) {
                const y = (90 - lat) / 180 * (texSize / 2);
                tc.strokeStyle = 'rgba(0,120,220,0.1)';
                tc.beginPath(); tc.moveTo(0, y); tc.lineTo(texSize, y); tc.stroke();
            }
            for (let lon = -180; lon <= 180; lon += 20) {
                const x = (lon + 180) / 360 * texSize;
                tc.strokeStyle = 'rgba(0,120,220,0.1)';
                tc.beginPath(); tc.moveTo(x, 0); tc.lineTo(x, texSize / 2); tc.stroke();
            }
            // Equator highlight
            const eqY = (90 / 180) * (texSize / 2);
            tc.strokeStyle = 'rgba(0,200,255,0.2)';
            tc.lineWidth = 2;
            tc.beginPath(); tc.moveTo(0, eqY); tc.lineTo(texSize, eqY); tc.stroke();

            /* ─────────────────────────────────────────
               GLOBE MESH
            ───────────────────────────────────────── */
            const globeGroup = new THREE.Group();
            scene.add(globeGroup);

            const globeTex = new THREE.CanvasTexture(tc.canvas);
            globeGroup.add(new THREE.Mesh(
                new THREE.SphereGeometry(1, 64, 64),
                new THREE.MeshPhongMaterial({ map: globeTex, shininess: 60, specular: new THREE.Color(0x224488) })
            ));

            // Atmosphere
            globeGroup.add(new THREE.Mesh(
                new THREE.SphereGeometry(1.08, 64, 64),
                new THREE.MeshPhongMaterial({ color: 0x0044aa, transparent: true, opacity: 0.12, side: THREE.FrontSide, depthWrite: false })
            ));

            // Outer glow
            globeGroup.add(new THREE.Mesh(
                new THREE.SphereGeometry(1.15, 64, 64),
                new THREE.MeshPhongMaterial({ color: 0x0088ff, transparent: true, opacity: 0.04, side: THREE.BackSide, depthWrite: false })
            ));

            // Wireframe overlay
            globeGroup.add(new THREE.Mesh(
                new THREE.SphereGeometry(1.005, 32, 16),
                new THREE.MeshBasicMaterial({ color: 0x0055bb, wireframe: true, transparent: true, opacity: 0.07 })
            ));

            /* ─────────────────────────────────────────
               HELPER FUNCTIONS
            ───────────────────────────────────────── */
            function latLonTo3D(lat, lon, r = 1.02) {
                const phi = (90 - lat) * Math.PI / 180;
                const theta = (lon + 180) * Math.PI / 180;
                return new THREE.Vector3(
                    -r * Math.sin(phi) * Math.cos(theta),
                    r * Math.cos(phi),
                    r * Math.sin(phi) * Math.sin(theta)
                );
            }

            function makeCircle(radius, segments, color, opacity, rx = 0, rz = 0) {
                const pts = [];
                for (let i = 0; i <= segments; i++) {
                    const a = (i / segments) * Math.PI * 2;
                    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
                }
                const line = new THREE.Line(
                    new THREE.BufferGeometry().setFromPoints(pts),
                    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
                );
                line.rotation.x = rx; line.rotation.z = rz;
                return line;
            }

            // Equator & meridian rings
            globeGroup.add(makeCircle(1.03, 128, 0x0088ff, 0.35));
            globeGroup.add(makeCircle(1.03, 128, 0x005599, 0.18, Math.PI / 2));
            globeGroup.add(makeCircle(1.03, 128, 0x004488, 0.12, Math.PI / 4, Math.PI / 6));
            globeGroup.add(makeCircle(1.03, 128, 0x003366, 0.10, -Math.PI / 4, -Math.PI / 6));

            // Outer orbit ring
            const orbitRing = makeCircle(1.6, 128, 0x002255, 0.25);
            orbitRing.rotation.x = Math.PI / 3;
            scene.add(orbitRing);

            const orbitDot = new THREE.Mesh(
                new THREE.SphereGeometry(0.018, 8, 8),
                new THREE.MeshBasicMaterial({ color: 0x00aaff, transparent: true, opacity: 0.8 })
            );
            scene.add(orbitDot);
            let orbitAngle = 0;

            /* ─────────────────────────────────────────
               CITY NODES
            ───────────────────────────────────────── */
            const cities = [
                { name: 'Cilegon', lat: -6.0, lon: 106.0, color: 0x00ffff, size: 0.026, info: 'Politeknik Krakatau' },
                { name: 'Jakarta', lat: -6.2, lon: 106.8, color: 0x00e8ff, size: 0.018, info: 'Ibukota Indonesia' },
                { name: 'Surabaya', lat: -7.2, lon: 112.7, color: 0x0088ff, size: 0.015, info: 'Jawa Timur' },
                { name: 'Singapore', lat: 1.3, lon: 103.8, color: 0x00ddff, size: 0.016, info: 'Singapore' },
                { name: 'Tokyo', lat: 35.7, lon: 139.7, color: 0x0088ff, size: 0.016, info: 'Japan' },
                { name: 'Beijing', lat: 39.9, lon: 116.4, color: 0x0066ff, size: 0.015, info: 'China' },
                { name: 'Sydney', lat: -33.9, lon: 151.2, color: 0x0077ff, size: 0.014, info: 'Australia' },
                { name: 'London', lat: 51.5, lon: -0.1, color: 0x0066ff, size: 0.015, info: 'United Kingdom' },
                { name: 'New York', lat: 40.7, lon: -74.0, color: 0x0077ff, size: 0.016, info: 'USA' },
                { name: 'Dubai', lat: 25.2, lon: 55.3, color: 0xff8800, size: 0.014, info: 'UAE' },
                { name: 'Seoul', lat: 37.6, lon: 127.0, color: 0x0088ff, size: 0.014, info: 'South Korea' },
                { name: 'KL', lat: 3.1, lon: 101.7, color: 0x00bbff, size: 0.013, info: 'Kuala Lumpur' },
            ];

            const nodeGroup = new THREE.Group();
            globeGroup.add(nodeGroup);
            const nodeMeshes = [];

            cities.forEach(city => {
                const pos = latLonTo3D(city.lat, city.lon);

                // Outer pulsing ring
                const ring = new THREE.Mesh(
                    new THREE.RingGeometry(city.size * 1.6, city.size * 2.4, 24),
                    new THREE.MeshBasicMaterial({ color: city.color, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
                );
                ring.position.copy(pos); ring.lookAt(0, 0, 0);
                nodeGroup.add(ring);

                // Center dot
                const dot = new THREE.Mesh(
                    new THREE.CircleGeometry(city.size, 16),
                    new THREE.MeshBasicMaterial({ color: city.color, transparent: true, opacity: 0.95, side: THREE.DoubleSide })
                );
                dot.position.copy(pos); dot.lookAt(0, 0, 0);
                nodeGroup.add(dot);

                nodeMeshes.push({ mesh: dot, ring, city, pos });
            });

            /* ─────────────────────────────────────────
               ARC CONNECTIONS
            ───────────────────────────────────────── */
            const arcGroup = new THREE.Group();
            globeGroup.add(arcGroup);

            const connections = [
                [0, 1], [0, 2], [0, 3], [0, 7], [0, 8], [1, 3], [3, 4], [3, 5], [4, 6], [4, 10], [5, 9], [7, 8], [10, 11], [2, 11]
            ];

            function buildArc(p1, p2, color, opacity) {
                const pts = [];
                const dist = p1.distanceTo(p2);
                const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(1 + dist * 0.5);
                for (let t = 0; t <= 1; t += 0.02) {
                    const a = p1.clone().multiplyScalar((1 - t) * (1 - t));
                    const b = mid.clone().multiplyScalar(2 * t * (1 - t));
                    const c = p2.clone().multiplyScalar(t * t);
                    pts.push(a.add(b).add(c));
                }
                return new THREE.Line(
                    new THREE.BufferGeometry().setFromPoints(pts),
                    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
                );
            }

            connections.forEach(([i, j]) => {
                if (i >= cities.length || j >= cities.length) return;
                const p1 = latLonTo3D(cities[i].lat, cities[i].lon, 1.01);
                const p2 = latLonTo3D(cities[j].lat, cities[j].lon, 1.01);
                const fromCilegon = i === 0 || j === 0;
                arcGroup.add(buildArc(p1, p2, fromCilegon ? 0x00ffcc : 0x0055aa, fromCilegon ? 0.5 : 0.22));
            });

            /* ─────────────────────────────────────────
               PULSE PARTICLES (bergerak di atas arc)
            ───────────────────────────────────────── */
            const pulseGroup = new THREE.Group();
            scene.add(pulseGroup); // scene-level agar tidak ikut rotasi globeGroup

            const pulseParticles = [];
            const pulseGeoBase = new THREE.SphereGeometry(0.013, 6, 6);

            [0, 1, 2, 3, 7].forEach(ci => {
                const cj = (ci + 3) % cities.length;
                const mat = new THREE.MeshBasicMaterial({ color: ci === 0 ? 0x00ffcc : 0x00aaff, transparent: true, opacity: 0.9 });
                const mesh = new THREE.Mesh(pulseGeoBase, mat);
                pulseGroup.add(mesh);
                pulseParticles.push({
                    mesh,
                    from: latLonTo3D(cities[ci].lat, cities[ci].lon, 1.01),
                    to: latLonTo3D(cities[cj].lat, cities[cj].lon, 1.01),
                    t: Math.random(),
                    speed: 0.003 + Math.random() * 0.003
                });
            });

            /* ─────────────────────────────────────────
               MOUSE / TOUCH INTERACTION
               KUNCI: pakai rect dari canvas agar koordinat tepat
            ───────────────────────────────────────── */
            let isDragging = false;
            let autoRotate = true;
            let rotVelX = 0, rotVelY = 0;
            let prevMX = 0, prevMY = 0;

            const tooltip = document.getElementById('globe-tooltip');
            const tipCity = document.getElementById('tip-city');
            const tipInfo = document.getElementById('tip-info');
            const coordEl = document.getElementById('coord-display');
            const raycaster = new THREE.Raycaster();
            const mouse2D = new THREE.Vector2();

            function getMouseNDC(clientX, clientY) {
                // ← PERBAIKAN UTAMA: pakai getBoundingClientRect dari canvas
                const rect = globeCanvas.getBoundingClientRect();
                mouse2D.x = ((clientX - rect.left) / rect.width) * 2 - 1;
                mouse2D.y = -((clientY - rect.top) / rect.height) * 2 + 1;
            }

            function checkHover(clientX, clientY) {
                getMouseNDC(clientX, clientY);
                raycaster.setFromCamera(mouse2D, camera);
                const hits = raycaster.intersectObjects(nodeMeshes.map(n => n.mesh));
                if (hits.length > 0) {
                    const city = nodeMeshes[nodeMeshes.findIndex(n => n.mesh === hits[0].object)].city;
                    if (tipCity) tipCity.textContent = city.name;
                    if (tipInfo) tipInfo.textContent = city.info;
                    if (tooltip) {
                        // Posisi relatif terhadap container
                        const rect = globeCanvas.getBoundingClientRect();
                        tooltip.style.display = 'block';
                        tooltip.style.left = (clientX - rect.left + 14) + 'px';
                        tooltip.style.top = (clientY - rect.top - 10) + 'px';
                    }
                    globeCanvas.style.cursor = 'pointer';
                } else {
                    if (tooltip) tooltip.style.display = 'none';
                    globeCanvas.style.cursor = isDragging ? 'grabbing' : 'grab';
                }
            }

            globeCanvas.addEventListener('mousedown', e => {
                isDragging = true; autoRotate = false;
                rotVelX = rotVelY = 0;
                prevMX = e.clientX; prevMY = e.clientY;
            });
            window.addEventListener('mouseup', () => {
                isDragging = false;
                setTimeout(() => { autoRotate = true; }, 2500);
            });
            window.addEventListener('mousemove', e => {
                if (isDragging) {
                    const dx = e.clientX - prevMX;
                    const dy = e.clientY - prevMY;
                    globeGroup.rotation.y += dx * 0.005;
                    globeGroup.rotation.x += dy * 0.005;
                    globeGroup.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, globeGroup.rotation.x));
                    rotVelY = dx * 0.005; rotVelX = dy * 0.005;
                    prevMX = e.clientX; prevMY = e.clientY;
                } else {
                    checkHover(e.clientX, e.clientY);
                }
            });

            // Touch
            globeCanvas.addEventListener('touchstart', e => {
                isDragging = true; autoRotate = false;
                rotVelX = rotVelY = 0;
                prevMX = e.touches[0].clientX; prevMY = e.touches[0].clientY;
            });
            window.addEventListener('touchend', () => {
                isDragging = false;
                setTimeout(() => { autoRotate = true; }, 2500);
            });
            window.addEventListener('touchmove', e => {
                if (!isDragging) return;
                const dx = e.touches[0].clientX - prevMX;
                const dy = e.touches[0].clientY - prevMY;
                globeGroup.rotation.y += dx * 0.005;
                globeGroup.rotation.x += dy * 0.005;
                rotVelY = dx * 0.005; rotVelX = dy * 0.005;
                prevMX = e.touches[0].clientX; prevMY = e.touches[0].clientY;
            });

            // Scroll zoom
            globeCanvas.addEventListener('wheel', e => {
                camera.position.z = Math.max(1.6, Math.min(4.5, camera.position.z + e.deltaY * 0.003));
                e.preventDefault();
            }, { passive: false });

            // Click node → ping ripple
            globeCanvas.addEventListener('click', e => {
                getMouseNDC(e.clientX, e.clientY);
                raycaster.setFromCamera(mouse2D, camera);
                const hits = raycaster.intersectObjects(nodeMeshes.map(n => n.mesh));
                if (hits.length > 0) {
                    const node = nodeMeshes[nodeMeshes.findIndex(n => n.mesh === hits[0].object)];
                    let s = 1;
                    const id = setInterval(() => {
                        s += 0.07;
                        node.ring.scale.set(s, s, s);
                        node.ring.material.opacity = Math.max(0, 0.7 - (s - 1));
                        if (s > 3.5) { clearInterval(id); node.ring.scale.set(1, 1, 1); node.ring.material.opacity = 0.7; }
                    }, 16);
                }
            });

            /* ─────────────────────────────────────────
               ENTRANCE ANIMATION
            ───────────────────────────────────────── */
            globeGroup.scale.set(0.01, 0.01, 0.01);
            let scaleT = 0;
            function scaleUp() {
                scaleT += 0.035;
                const s = Math.min(1, scaleT);
                globeGroup.scale.set(s, s, s);
                if (s < 1) requestAnimationFrame(scaleUp);
            }
            scaleUp();

            /* ─────────────────────────────────────────
               RENDER LOOP
            ───────────────────────────────────────── */
            let frame = 0;
            function animate() {
                requestAnimationFrame(animate);
                frame++;

                if (autoRotate) {
                    globeGroup.rotation.y += 0.002;
                } else {
                    // Inertia
                    globeGroup.rotation.y += rotVelY;
                    globeGroup.rotation.x += rotVelX;
                    rotVelX *= 0.90; rotVelY *= 0.90;
                }

                // Orbit ring & dot
                orbitRing.rotation.z += 0.003;
                orbitAngle += 0.007;
                orbitDot.position.set(
                    Math.cos(orbitAngle) * 1.6,
                    Math.sin(orbitAngle) * 0.55,
                    Math.sin(orbitAngle) * 1.28
                );

                // Node ring pulse
                nodeMeshes.forEach((n, i) => {
                    const p = Math.sin(frame * 0.04 + i * 0.8) * 0.5 + 0.5;
                    n.ring.material.opacity = 0.25 + p * 0.45;
                    const sc = 1 + p * 0.18;
                    n.ring.scale.set(sc, sc, sc);
                });

                // Pulse particles — posisi di-transform manual sesuai globeGroup rotation
                pulseParticles.forEach(pp => {
                    pp.t += pp.speed;
                    if (pp.t > 1) pp.t = 0;
                    const t = pp.t;
                    const mid = pp.from.clone().add(pp.to).multiplyScalar(0.5)
                        .normalize().multiplyScalar(1 + pp.from.distanceTo(pp.to) * 0.5);
                    const pos = pp.from.clone().multiplyScalar((1 - t) * (1 - t))
                        .add(mid.clone().multiplyScalar(2 * t * (1 - t)))
                        .add(pp.to.clone().multiplyScalar(t * t));
                    // Apply globeGroup world transform
                    pos.applyEuler(globeGroup.rotation);
                    pp.mesh.position.copy(pos);
                    pp.mesh.material.opacity = Math.sin(t * Math.PI) * 0.85;
                });

                // Coord display
                if (coordEl) {
                    const lat = (-(globeGroup.rotation.x * 180 / Math.PI) % 90).toFixed(1);
                    const lon = ((globeGroup.rotation.y * 180 / Math.PI) % 360).toFixed(1);
                    coordEl.textContent = `LAT: ${lat}° · LON: ${lon}°`;
                }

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

            window.addEventListener('resize', () => {
                const { w, h } = getSize();
                renderer.setSize(w, h);
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
                resizeStarCanvas();
            });

        }); // DOMContentLoaded
    </script>
@endsection