@extends('layouts.app')

@section('title', $page->meta_title ?? $page->title . ' - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))
@section('description', $page->meta_description ?? Str::limit(strip_tags($page->content), 160))

@if(!empty($page->custom_css))
@push('styles')
<style>
    {!! $page->custom_css !!}
</style>
@endpush
@endif

@section('content')
{{-- Page Header --}}
<section class="relative pt-8 pb-20 md:pt-12 md:pb-28 bg-gradient-hero overflow-hidden">
    <div class="absolute inset-0 bg-grid-pattern opacity-20"></div>

    {{-- Decorative Blobs --}}
    <div class="absolute -top-24 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
    <div class="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {{-- Breadcrumbs --}}
        <div class="reveal">
            <x-breadcrumbs :links="[['title' => $page->title, 'url' => '#']]" />
        </div>

        <div class="text-center mt-12 reveal">
            {{-- Badge --}}
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                <span class="text-[10px] font-black text-blue-200 uppercase tracking-[0.2em]">Informasi Halaman</span>
            </div>

            <h1 class="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight leading-tight">
                {{ $page->title }}
            </h1>

            @if(!empty($page->excerpt))
            <p class="text-blue-100/80 text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
                {{ $page->excerpt }}
            </p>
            @endif
        </div>
    </div>
</section>

{{-- Page Content --}}
<section class="py-16 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {{-- Featured Image --}}
        @if($page->featured_image)
        <div class="rounded-2xl overflow-hidden shadow-xl mb-10">
            <img src="{{ asset('storage/' . $page->featured_image) }}" alt="{{ $page->title }}" class="w-full h-auto">
        </div>
        @endif

        {{-- Content Wrapper --}}
        <article class="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl p-6 md:p-16 overflow-hidden border border-slate-100 dark:border-slate-800">
            <div class="jodit-content">
                {!! $page->content !!}
            </div>
        </article>

        {{-- Last Updated --}}
        <div class="mt-12 text-center text-sm text-slate-400 font-bold uppercase tracking-widest">
            Terakhir diperbarui: {{ $page->updated_at->format('d M Y') }}
        </div>
    </div>
</section>
@endsection
