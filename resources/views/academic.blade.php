@extends('layouts.app')

@section('title', 'Akademik - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))

@section('content')
{{-- Header Section --}}
<section class="relative pt-8 pb-20 md:pt-12 md:pb-28 bg-gradient-hero overflow-hidden">
    <div class="absolute inset-0 bg-grid-pattern opacity-20"></div>
    
    {{-- Decorative Blobs --}}
    <div class="absolute -top-24 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
    <div class="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {{-- Breadcrumbs --}}
        <div class="reveal">
            <x-breadcrumbs :links="[
                ['title' => 'Akademik', 'url' => '#']
            ]" />
        </div>

        <div class="text-center mt-12 reveal">
            <span class="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                📚 Informasi Akademik
            </span>
            <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">Akademik</h1>
            <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Pusat kendali informasi akademik, kalender perkuliahan, dan pengumuman penting mahasiswa.
            </p>
        </div>
    </div>
</section>

{{-- Academic Calendar --}}
<section class="py-24 bg-slate-50 relative overflow-hidden">
    {{-- Background accents --}}
    <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="mb-12">
            <h4 class="text-blue-600 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Timeline Pendidikan</h4>
            <h2 class="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Kalender Akademik</h2>
        </div>

        <livewire:academic-calendar />
    </div>
</section>

{{-- Announcements --}}
<section class="py-24 bg-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
                <h4 class="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Berita Terbaru</h4>
                <h2 class="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Pengumuman Terkini</h2>
            </div>
            <a href="{{ url('/news') }}" class="inline-flex items-center text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors">
                Lihat Semua Pengumuman
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
        </div>

        <livewire:announcements-grid />
    </div>
</section>

{{-- Quick Links --}}
<section class="py-16 bg-gradient-to-br from-blue-600 to-indigo-600">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-white mb-4">Layanan Akademik</h2>
            <p class="text-blue-100">Akses layanan akademik yang Anda butuhkan</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            @foreach($services as $service)
            <a href="{{ $service->href }}" class="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center hover:bg-white/20 transition-colors">
                <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span class="text-3xl">{{ $service->icon }}</span>
                </div>
                <h3 class="font-bold text-white mb-2">{{ $service->title }}</h3>
                <p class="text-blue-100 text-sm">{{ $service->description }}</p>
            </a>
            @endforeach
        </div>
    </div>
</section>
@endsection
