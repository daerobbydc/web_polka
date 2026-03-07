@extends('layouts.app')

@section('title', $settings['site_name'] ?? 'Politeknik Krakatau')

@section('content')
{{-- Hero Section --}}
<section class="relative min-h-screen bg-gradient-hero pt-24 md:pt-28 overflow-hidden">
    {{-- Background Effects --}}
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute w-full h-full bg-grid-pattern opacity-50"></div>
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
    </div>

    {{-- Content --}}
    <div class="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 md:pt-20 md:pb-24">
        <div class="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            {{-- Left Content --}}
            <div class="text-center lg:text-left order-1">
                
                {{-- Main Heading --}}
                <div class="reveal reveal-delay-1">
                    <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-6 leading-tight">
                        <span class="block mb-0.5 md:mb-2">{{ $settings['hero_title_1'] ?? 'Bergabunglah' }}</span>
                        <span class="block mb-0.5 md:mb-2">{{ $settings['hero_title_2'] ?? 'Bersama' }}</span>
                        <span class="gradient-text">{{ $settings['app_name'] ?? 'Politeknik Krakatau' }}</span>
                    </h1>
                </div>

                {{-- Subtitle --}}
                <div class="reveal reveal-delay-2">
                    <p class="text-sm sm:text-base md:text-lg text-white/60 mb-4 md:mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                        {{ $settings['site_description'] ?? 'Raih masa depan gemilang dengan pendidikan vokasi berkualitas tinggi, fasilitas modern, dan jaringan industri yang luas.' }}
                    </p>
                </div>

                {{-- CTA Buttons --}}
                <div class="reveal reveal-delay-3">
                    <div class="flex flex-row gap-2 sm:gap-3 justify-center lg:justify-start">
                        <a href="{{ url('/program-studi') }}" class="btn btn-accent hover-lift text-xs sm:text-sm md:text-base px-4 py-2.5 sm:px-6 sm:py-3">
                            Daftar Sekarang
                            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                        </a>
                        <a href="{{ url('/profil') }}" class="btn btn-outline border-white/30 text-white hover:bg-white/10 text-xs sm:text-sm md:text-base px-4 py-2.5 sm:px-6 sm:py-3">
                            Profil Kampus
                        </a>
                    </div>
                </div>
            </div>

            {{-- Right Content - Globe - Shown on all screens --}}
            <div class="flex reveal reveal-delay-4 relative items-center justify-center order-2 mt-6 lg:mt-0">
                {{-- Globe Container --}}
                <div class="globe-container w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
                    <canvas id="stars-canvas" class="absolute inset-0 w-full h-full pointer-events-none"></canvas>
                    <canvas id="globe-canvas" class="absolute inset-0 w-full h-full cursor-grab"></canvas>
                    
                    {{-- UI Overlay --}}
                    <div class="absolute inset-0 pointer-events-none p-4 flex flex-col justify-between">
                        {{-- Top Bar --}}
                        <div class="flex justify-between items-start">
                            
                           
                        </div>
                        
                        {{-- Bottom Bar --}}
                        <div class="flex justify-between items-end">
                        </div>
                    </div>
                    
                    {{-- Tooltip --}}
                    <div id="globe-tooltip" class="absolute hidden bg-cyan-900/90 border border-cyan-400 px-3 py-2 rounded text-xs z-20 pointer-events-none">
                        <div class="font-orbitron text-cyan-400 font-bold" id="tip-city"></div>
                        <div class="text-white" id="tip-info"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    {{-- Scroll Indicator --}}
    <div class="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block">
        <a href="#news-section" class="flex flex-col items-center text-white/50 hover:text-white transition-colors animate-bounce">
            <span class="text-xs mb-1">Scroll</span>
            <div class="w-5 h-8 border-2 border-current rounded-full flex justify-center pt-1">
                <div class="w-0.5 h-1.5 bg-current rounded-full animate-pulse"></div>
            </div>
        </a>
    </div>
</section>

{{-- Statistics Section --}}
<section class="relative z-20 mt-6 md:mt-8 lg:mt-10 mb-8 md:mb-12 lg:mb-16 px-4 py-8 md:py-10 bg-slate-50">
    <div class="w-full max-w-6xl mx-auto">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            @foreach($statistics as $key => $stat)
            <div class="reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                <div class="bg-white rounded-3xl shadow-xl p-6 md:p-8 text-center border border-slate-100 hover-lift group relative">
                    <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-all duration-300">
                        @switch($key)
                            @case('mahasiswa') <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg> @break
                            @case('dosen') <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-10V4m0 10V4m-4 12h.01M15 16h.01m-4-12h.01M15 4h.01"/></svg> @break
                            @case('kepuasan') <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> @break
                            @case('mitra') <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> @break
                        @endswitch
                    </div>
                    <div class="text-2xl md:text-3xl font-bold text-slate-800 mb-1">
                        {{ $stat['value'] }}{{ $stat['suffix'] }}
                    </div>
                    <div class="text-xs md:text-sm font-medium text-slate-500 uppercase tracking-wider">{{ $stat['label'] }}</div>
                </div>
            </div>
            @endforeach
        </div>
    </div>
</section>

{{-- News Section --}}
<section id="news-section" class="py-12 md:py-20 bg-blue-50">
    <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8 md:mb-12 reveal">
            <span class="badge badge-primary mb-4">📰 Informasi Terkini</span>
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Berita & <span class="gradient-text">Pengumuman</span>
            </h2>
            <p class="text-slate-500 mx-auto max-w-lg">
                Tetap update dengan informasi terkini dari kegiatan akademik dan kemahasiswaan
            </p>
        </div>

        @if($news->count() > 0)
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                @foreach($news as $newsItem)
                <div class="reveal h-full" style="transition-delay: {{ $loop->index * 100 }}ms;">
                    <article class="card-modern h-full overflow-hidden group">
                        {{-- Image --}}
                        <div class="relative overflow-hidden h-48">
                            @if($newsItem->image)
                                <img src="{{ Str::startsWith($newsItem->image, 'http://') || Str::startsWith($newsItem->image, 'https://') ? $newsItem->image : asset('storage/' . $newsItem->image) }}" 
                                     alt="{{ $newsItem->title }}" 
                                     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                     loading="lazy">
                            @else
                                <div class="w-full h-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center">
                                    <span class="text-5xl">📰</span>
                                </div>
                            @endif
                            <div class="absolute top-3 left-3">
                                <span class="badge badge-primary text-xs">BERITA</span>
                            </div>
                        </div>

                        {{-- Content --}}
                        <div class="p-5">
                            <div class="flex items-center gap-2 mb-2 text-slate-500 text-xs">
                                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                {{ $newsItem->published_at->format('d M Y') }}
                            </div>
                            <h3 class="font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors text-sm md:text-base">
                                {{ $newsItem->title }}
                            </h3>
                                {!! $newsItem->excerpt ?? Str::limit(strip_tags($newsItem->content), 100) !!}
                            <a href="{{ url('/news/' . $newsItem->slug) }}" class="inline-flex items-center gap-1 font-semibold text-sm text-blue-600 hover:gap-2 transition-all">
                                Baca Selengkapnya
                                <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                            </a>
                        </div>
                    </article>
                </div>
                @endforeach
            </div>

            <div class="text-center mt-8 md:mt-12 reveal">
                <a href="{{ url('/news') }}" class="btn btn-primary">
                    Lihat Semua Berita
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </a>
            </div>
        @else
            <div class="text-center py-12 reveal">
                <div class="text-6xl mb-3">📭</div>
                <h4 class="text-slate-400">Belum ada berita</h4>
                <p class="text-slate-500">Berita terbaru akan segera ditampilkan di sini.</p>
            </div>
        @endif
    </div>
</section>

{{-- Services Section --}}
<section class="py-12 md:py-20 relative overflow-hidden bg-gradient-hero">
    <div class="absolute inset-0 bg-grid-pattern opacity-30"></div>

    <div class="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8 md:mb-12 reveal">
            <span class="badge glass text-blue-100 mb-4">🚀 Layanan Digital</span>
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Layanan <span class="text-blue-300">Unggulan</span>
            </h2>
            <p class="text-white/50 mx-auto max-w-lg">
                Akses berbagai layanan digital terintegrasi untuk mendukung kegiatan akademik Anda
            </p>
        </div>

        @if($services->count() > 0)
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                @foreach($services as $service)
                <div class="reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                    @if($service->href)
                    <a href="{{ $service->href }}" class="block glass p-4 md:p-5 rounded-2xl text-center hover-lift group h-full">
                    @else
                    <div class="glass p-4 md:p-5 rounded-2xl text-center hover-lift group h-full">
                    @endif
                        <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span class="text-2xl">{{ $service->icon }}</span>
                        </div>
                        <h3 class="font-bold text-white mb-1 text-sm md:text-base">{{ $service->title }}</h3>
                        <p class="text-xs md:text-sm text-white/50 leading-relaxed">{{ $service->description }}</p>
                    @if($service->href)
                    </a>
                    @else
                    </div>
                    @endif
                </div>
                @endforeach
            </div>
        @else
            <div class="text-center py-12 reveal">
                <p class="text-white/50">Layanan akan segera ditambahkan.</p>
            </div>
        @endif
    </div>
</section>

{{-- Facilities Section --}}
<section class="py-12 md:py-20 bg-white">
    <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8 md:mb-12 reveal">
            <span class="badge badge-primary mb-4">🏢 Fasilitas Modern</span>
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Fasilitas <span class="gradient-text">Kampus</span>
            </h2>
            <p class="text-slate-500 mx-auto max-w-lg">
                Nikmati fasilitas lengkap dan modern yang mendukung kegiatan belajar mengajar
            </p>
        </div>

        @if($facilities->count() > 0)
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                @foreach($facilities as $facility)
                <div class="reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                    <div class="card-gradient p-4 md:p-5 rounded-2xl flex gap-4 group h-full">
                        <div class="shrink-0">
                            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white group-hover:rotate-6 transition-transform">
                                <span class="text-xl">{{ $facility->icon }}</span>
                            </div>
                        </div>
                        <div>
                            <h3 class="font-bold text-slate-800 mb-1 text-sm md:text-base group-hover:text-blue-600 transition-colors">{{ $facility->title }}</h3>
                            <p class="text-xs md:text-sm text-slate-500 leading-relaxed">{{ $facility->description }}</p>
                        </div>
                    </div>
                </div>
                @endforeach
            </div>
        @else
            <div class="text-center py-12 reveal">
                <p class="text-slate-500">Fasilitas kampus akan segera ditambahkan.</p>
            </div>
        @endif
    </div>
</section>

{{-- Testimonials Section --}}
<section class="py-12 md:py-24 bg-slate-100 relative overflow-hidden">
    <div class="absolute inset-0 bg-grid-pattern opacity-10"></div>
    <div class="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8 md:mb-12 reveal">
            <span class="badge badge-primary mb-4">💬 Cerita Sukses</span>
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                Apa Kata <span class="gradient-text">Alumni</span> Kami?
            </h2>
            <p class="text-slate-500 mx-auto max-w-lg text-sm md:text-base">
                Kisah inspiratif dari alumni yang telah berkarir di berbagai industri nasional maupun internasional
            </p>
        </div>

        @if($testimonials->count() > 0)
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                @foreach($testimonials as $testimonial)
                <div class="reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                    <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 h-full flex flex-col hover-lift">
                        <div class="flex items-center gap-1 text-yellow-500 mb-4 text-xs">
                            @for($i=0; $i<5; $i++)
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                            @endfor
                        </div>
                        <p class="text-slate-600 italic mb-6 text-sm flex-grow">"{{ Str::limit($testimonial->message, 150) }}"</p>
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                                {{ strtoupper(substr($testimonial->name, 0, 1)) }}
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800 text-sm">{{ $testimonial->name }}</h4>
                                <div class="text-[10px] md:text-xs text-slate-500">{{ $testimonial->program }} • Lulus {{ $testimonial->graduation_year }}</div>
                            </div>
                        </div>
                    </div>
                </div>
                @endforeach
            </div>
            <div class="text-center mt-8 md:mt-12 reveal">
                <a href="{{ url('/testimonials') }}" class="btn btn-outline border-slate-300 text-slate-600 hover:bg-slate-100">
                    Lihat Semua Testimoni
                </a>
            </div>
        @else
            <div class="text-center py-12 reveal">
                <p class="text-slate-500 italic">Belum ada testimoni yang ditampilkan.</p>
            </div>
        @endif
    </div>
</section>

{{-- Partners Section - Parallax Logo Slider --}}
<section class="py-16 md:py-24 bg-slate-50 overflow-hidden">
    <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 md:mb-16 reveal">
            <span class="badge badge-primary mb-4">🤝 Kerjasama</span>
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Mitra Strategis Kami</h2>
            <p class="text-slate-500 max-w-2xl mx-auto">Membangun kolaborasi kuat dengan ekosistem industri untuk melahirkan lulusan unggul yang siap berkontribusi secara nyata.</p>
        </div>

        @if($partners->count() > 0)
            <div class="reveal partner-slider-mask">
                <div class="flex animate-scroll gap-8 md:gap-12 py-10 md:py-12">
                    @foreach($partners as $partner)
                        @if($partner->logo)
                        <div class="partner-card">
                            <img src="{{ asset('storage/' . $partner->logo) }}" alt="{{ $partner->name }}" class="partners-logo" title="{{ $partner->name }}" loading="lazy">
                        </div>
                        @endif
                    @endforeach
                    {{-- Duplicate for seamless loop --}}
                    @foreach($partners as $partner)
                        @if($partner->logo)
                        <div class="partner-card">
                            <img src="{{ asset('storage/' . $partner->logo) }}" alt="{{ $partner->name }}" class="partners-logo" title="{{ $partner->name }}" loading="lazy">
                        </div>
                        @endif
                    @endforeach
                </div>
            </div>
        @else
            <div class="text-center py-12 reveal">
                <p class="text-slate-500 italic">Daftar mitra kolaborasi sedang diperbarui.</p>
            </div>
        @endif
    </div>
</section>

{{-- CTA Section --}}
<section class="py-12 md:py-20 relative overflow-hidden bg-gradient-hero">
    <div class="absolute inset-0">
        <div class="blob blob-1 opacity-30"></div>
        <div class="blob blob-2 opacity-30"></div>
    </div>

    <div class="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="reveal">
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Siap Memulai Perjalanan Anda?
            </h2>
            <p class="text-white/50 mb-8 mx-auto max-w-lg leading-relaxed">
                {{ $settings['cta_description'] ?? 'Bergabunglah dengan ribuan mahasiswa yang telah sukses melalui pendidikan vokasi di ' . ($settings['site_name'] ?? 'Politeknik Krakatau') }}
            </p>
            <div class="flex flex-row gap-2 sm:gap-3 justify-center">
                <a href="{{ url('/kontak') }}" class="btn btn-accent hover-lift text-xs sm:text-sm md:text-base px-4 py-2.5 sm:px-6 sm:py-3">
                    Hubungi Kami
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </a>
                <a href="{{ url('/program-studi') }}" class="btn btn-outline border-white/30 text-white hover:bg-white/10 text-xs sm:text-sm md:text-base px-4 py-2.5 sm:px-6 sm:py-3">
                    Program Studi
                </a>
            </div>
        </div>
    </div>
</section>

{{-- Globe Styles --}}
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;500;700&display=swap" rel="stylesheet">
<style>
#stars-canvas, #globe-canvas {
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
#stars-canvas, #globe-canvas {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
}
#stars-canvas { z-index: 1; pointer-events: none; }
#globe-canvas  { z-index: 2; cursor: grab; }
#globe-canvas:active { cursor: grabbing; }
.font-orbitron { font-family: 'Orbitron', monospace; }
#globe-tooltip {
    position: absolute;
    display: none;
    background: rgba(0,20,50,0.92);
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
#tip-info { font-size: 0.7rem; color: #e0f0ff; }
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
    const starCanvas  = document.getElementById('stars-canvas');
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
        starCanvas.width  = container.offsetWidth;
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

    const scene  = new THREE.Scene();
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
    og.addColorStop(0,   '#010e22');
    og.addColorStop(0.5, '#020f28');
    og.addColorStop(1,   '#011020');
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
        tc.fillStyle = fill;   tc.fill();
        tc.strokeStyle = stroke; tc.lineWidth = 2; tc.stroke();
    }

    drawContinent([[70,-140],[72,-100],[70,-80],[60,-65],[45,-53],[35,-75],[25,-80],[20,-87],[15,-85],[10,-83],[8,-77],[10,-75],[5,-77],[0,-78],[-5,-80],[0,-78],[10,-75],[20,-105],[22,-110],[28,-115],[32,-117],[38,-123],[48,-124],[58,-137],[60,-145],[65,-168],[68,-166],[72,-157],[70,-140]], '#0e3060','#1a6ab0');
    drawContinent([[10,-75],[5,-77],[0,-78],[-5,-80],[-10,-75],[-20,-70],[-35,-58],[-55,-65],[-55,-70],[-50,-73],[-45,-73],[-40,-72],[-30,-71],[-20,-70],[-10,-75],[0,-50],[5,-52],[10,-60],[10,-75]], '#0d2a58','#1560a0');
    drawContinent([[72,25],[68,30],[60,28],[55,24],[50,30],[45,28],[44,15],[43,8],[44,3],[48,-2],[52,-4],[58,-3],[60,5],[60,10],[55,10],[55,14],[58,18],[62,18],[65,14],[70,20],[72,25]], '#102e62','#1a70b8');
    drawContinent([[37,10],[35,12],[30,32],[20,38],[10,42],[0,42],[-10,40],[-20,35],[-30,30],[-35,20],[-34,18],[-25,15],[-15,12],[-5,10],[0,8],[5,2],[0,-5],[5,-10],[10,-15],[15,-17],[20,-17],[25,-15],[30,-10],[37,10]], '#0c2850','#14609a');
    drawContinent([[72,25],[72,60],[70,80],[65,100],[60,120],[50,140],[35,140],[25,122],[20,110],[10,105],[0,104],[5,100],[10,98],[20,92],[25,85],[30,78],[35,72],[40,60],[45,50],[40,40],[35,37],[38,30],[42,28],[44,28],[45,38],[50,30],[55,24],[60,28],[68,30],[72,25]], '#0e3268','#1a72bb');
    drawContinent([[-15,130],[-12,136],[-14,142],[-18,148],[-28,154],[-38,148],[-38,140],[-34,136],[-32,128],[-22,114],[-18,122],[-15,130]], '#0c2a55','#1560a2');
    drawContinent([[-6,106],[-7,110],[-8,114],[-8,116],[-9,118],[-8,115],[-8,112],[-7,108],[-6,106]], '#1a4488','#00e8ff'); // Indonesia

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
        const phi   = (90 - lat)  * Math.PI / 180;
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
    globeGroup.add(makeCircle(1.03, 128, 0x004488, 0.12, Math.PI / 4,  Math.PI / 6));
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
        { name: 'Cilegon',   lat: -6.0,  lon: 106.0, color: 0x00ffff, size: 0.026, info: 'Politeknik Krakatau' },
        { name: 'Jakarta',   lat: -6.2,  lon: 106.8, color: 0x00e8ff, size: 0.018, info: 'Ibukota Indonesia' },
        { name: 'Surabaya',  lat: -7.2,  lon: 112.7, color: 0x0088ff, size: 0.015, info: 'Jawa Timur' },
        { name: 'Singapore', lat:  1.3,  lon: 103.8, color: 0x00ddff, size: 0.016, info: 'Singapore' },
        { name: 'Tokyo',     lat: 35.7,  lon: 139.7, color: 0x0088ff, size: 0.016, info: 'Japan' },
        { name: 'Beijing',   lat: 39.9,  lon: 116.4, color: 0x0066ff, size: 0.015, info: 'China' },
        { name: 'Sydney',    lat:-33.9,  lon: 151.2, color: 0x0077ff, size: 0.014, info: 'Australia' },
        { name: 'London',    lat: 51.5,  lon:  -0.1, color: 0x0066ff, size: 0.015, info: 'United Kingdom' },
        { name: 'New York',  lat: 40.7,  lon: -74.0, color: 0x0077ff, size: 0.016, info: 'USA' },
        { name: 'Dubai',     lat: 25.2,  lon:  55.3, color: 0xff8800, size: 0.014, info: 'UAE' },
        { name: 'Seoul',     lat: 37.6,  lon: 127.0, color: 0x0088ff, size: 0.014, info: 'South Korea' },
        { name: 'KL',        lat:  3.1,  lon: 101.7, color: 0x00bbff, size: 0.013, info: 'Kuala Lumpur' },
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
        [0,1],[0,2],[0,3],[0,7],[0,8],[1,3],[3,4],[3,5],[4,6],[4,10],[5,9],[7,8],[10,11],[2,11]
    ];

    function buildArc(p1, p2, color, opacity) {
        const pts = [];
        const dist = p1.distanceTo(p2);
        const mid  = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(1 + dist * 0.5);
        for (let t = 0; t <= 1; t += 0.02) {
            const a = p1.clone().multiplyScalar((1-t)*(1-t));
            const b = mid.clone().multiplyScalar(2*t*(1-t));
            const c = p2.clone().multiplyScalar(t*t);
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
            to:   latLonTo3D(cities[cj].lat, cities[cj].lon, 1.01),
            t:    Math.random(),
            speed: 0.003 + Math.random() * 0.003
        });
    });

    /* ─────────────────────────────────────────
       MOUSE / TOUCH INTERACTION
       KUNCI: pakai rect dari canvas agar koordinat tepat
    ───────────────────────────────────────── */
    let isDragging  = false;
    let autoRotate  = true;
    let rotVelX = 0, rotVelY = 0;
    let prevMX = 0, prevMY = 0;

    const tooltip  = document.getElementById('globe-tooltip');
    const tipCity  = document.getElementById('tip-city');
    const tipInfo  = document.getElementById('tip-info');
    const coordEl  = document.getElementById('coord-display');
    const raycaster = new THREE.Raycaster();
    const mouse2D  = new THREE.Vector2();

    function getMouseNDC(clientX, clientY) {
        // ← PERBAIKAN UTAMA: pakai getBoundingClientRect dari canvas
        const rect = globeCanvas.getBoundingClientRect();
        mouse2D.x =  ((clientX - rect.left) / rect.width)  * 2 - 1;
        mouse2D.y = -((clientY - rect.top)  / rect.height) * 2 + 1;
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
                tooltip.style.top  = (clientY - rect.top  - 10) + 'px';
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
            globeGroup.rotation.x = Math.max(-Math.PI/2, Math.min(Math.PI/2, globeGroup.rotation.x));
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
                if (s > 3.5) { clearInterval(id); node.ring.scale.set(1,1,1); node.ring.material.opacity = 0.7; }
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
            const t   = pp.t;
            const mid = pp.from.clone().add(pp.to).multiplyScalar(0.5)
                            .normalize().multiplyScalar(1 + pp.from.distanceTo(pp.to) * 0.5);
            const pos = pp.from.clone().multiplyScalar((1-t)*(1-t))
                            .add(mid.clone().multiplyScalar(2*t*(1-t)))
                            .add(pp.to.clone().multiplyScalar(t*t));
            // Apply globeGroup world transform
            pos.applyEuler(globeGroup.rotation);
            pp.mesh.position.copy(pos);
            pp.mesh.material.opacity = Math.sin(t * Math.PI) * 0.85;
        });

        // Coord display
        if (coordEl) {
            const lat = (-(globeGroup.rotation.x * 180 / Math.PI) % 90).toFixed(1);
            const lon = ( (globeGroup.rotation.y * 180 / Math.PI) % 360).toFixed(1);
            coordEl.textContent = `LAT: ${lat}° · LON: ${lon}°`;
        }

        renderer.render(scene, camera);
    }
    animate();

    /* ─────────────────────────────────────────
       RESIZE
    ───────────────────────────────────────── */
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


