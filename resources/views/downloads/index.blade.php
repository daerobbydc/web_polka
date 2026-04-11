@extends('layouts.app')

@section('title', 'Download Center - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))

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
                ['title' => 'Download Center', 'url' => '#']
            ]" />
        </div>

        <div class="text-center mt-12 reveal">
            <span class="inline-flex items-center px-4 py-1.5 bg-white/10 backdrop-blur-md text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20 mb-6">📥 Pusat Unduhan</span>
            <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">Download Center</h1>
            <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Akses cepat dokumen penting, formulir pendaftaran, dan panduan akademik kami dalam satu tempat.
            </p>
        </div>
    </div>
</section>

{{-- Content Section --}}
<section class="py-24 bg-slate-50 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <livewire:download-center />
    </div>
</section>
@endsection
