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
        <article class="bg-white rounded-[3rem] shadow-2xl p-6 md:p-16 overflow-hidden border border-slate-100">
            <div class="jodit-content">
                {!! $page->content !!}
            </div>
        </article>

        {{-- Tailwind Runtime for CMS Content (Ensures 100% Sync with Editor) --}}
        <script src="https://cdn.tailwindcss.com"></script>
        <script>
            tailwind.config = {
                theme: {
                    extend: {
                        fontFamily: {
                            sans: ['Plus Jakarta Sans', 'sans-serif'],
                            outfit: ['Outfit', 'sans-serif'],
                        }
                    }
                }
            }
        </script>

        <style type="text/tailwindcss">
            @layer base {
                .jodit-content {
                    @apply text-slate-600 leading-relaxed font-medium;
                    font-size: 1.125rem;
                }
                .jodit-content h1, .jodit-content h2, .jodit-content h3 {
                    @apply font-black tracking-tighter text-slate-900 mb-6 mt-12;
                    font-family: 'Outfit', sans-serif !important;
                }
                .jodit-content p {
                    @apply mb-6;
                }
                .jodit-content ul {
                    @apply list-disc pl-6 mb-6 space-y-2;
                }
                .jodit-content ol {
                    @apply list-decimal pl-6 mb-6 space-y-2;
                }
                .jodit-content img {
                    @apply rounded-[2rem] shadow-xl my-8 max-w-full h-auto;
                }
                /* Force Grid to behave like Jodit */
                .jodit-content .grid {
                    @apply gap-6 md:gap-8 !important;
                }
            }

        </style>

        {{-- Last Updated --}}
        <div class="mt-12 text-center text-sm text-slate-400 font-bold uppercase tracking-widest">
            Terakhir diperbarui: {{ $page->updated_at->format('d M Y') }}
        </div>
    </div>
</section>
@endsection
