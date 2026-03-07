@extends('layouts.app')

@section('title', $page->meta_title ?? $page->title . ' - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))
@section('description', $page->meta_description ?? Str::limit(strip_tags($page->content), 160))

@section('content')
{{-- Page Header --}}
<section class="relative py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 overflow-hidden">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
    </div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center">
            <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">{{ $page->title }}</h1>
            @if($page->excerpt)
            <p class="text-blue-100 text-lg max-w-2xl mx-auto">{{ $page->excerpt }}</p>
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

        {{-- Content --}}
        <article class="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div class="prose prose-lg max-w-none text-gray-700">
                {!! $page->content !!}
            </div>
        </article>

        {{-- Last Updated --}}
        <div class="mt-8 text-center text-sm text-gray-500">
            Terakhir diperbarui: {{ $page->updated_at->format('d M Y') }}
        </div>
    </div>
</section>
@endsection
