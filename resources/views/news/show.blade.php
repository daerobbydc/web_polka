@extends('layouts.app')

@section('title', $newsItem->title . ' - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))
@section('description', $newsItem->excerpt ?? Str::limit(strip_tags($newsItem->content), 160))

@section('content')
{{-- Article Header --}}
<section class="relative py-16 md:py-20 bg-gradient-hero overflow-hidden">
    <div class="absolute inset-0 bg-grid-pattern opacity-30"></div>
    <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
    <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center reveal">
            <div class="flex items-center justify-center gap-4 mb-6 text-blue-200 text-sm flex-wrap">
                <span class="flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    {{ $newsItem->published_at->format('d M Y') }}
                </span>
                <span>•</span>
                <span class="badge badge-primary text-xs">BERITA</span>
            </div>
            <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">{{ $newsItem->title }}</h1>
            @if($newsItem->user)
            <div class="flex items-center justify-center gap-3 text-blue-200">
                <div class="icon-box icon-box-sm">
                    <span class="text-lg">👤</span>
                </div>
                <span>Ditulis oleh {{ $newsItem->user->name }}</span>
            </div>
            @endif
        </div>
    </div>
</section>

{{-- Article Content --}}
<section class="py-12 md:py-16 bg-slate-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {{-- Featured Image --}}
        @if($newsItem->image)
        <div class="rounded-2xl overflow-hidden shadow-xl mb-10 reveal">
            @if(Str::startsWith($newsItem->image, 'http://') || Str::startsWith($newsItem->image, 'https://'))
                <img src="{{ $newsItem->image }}" alt="{{ $newsItem->title }}" class="w-full h-auto">
            @else
                <img src="{{ asset('storage/' . $newsItem->image) }}" alt="{{ $newsItem->title }}" class="w-full h-auto">
            @endif
        </div>
        @endif

        {{-- Content --}}
        <article class="card-modern p-6 md:p-12 reveal">
            <div class="prose prose-lg max-w-none text-slate-700">
                {!! $newsItem->content !!}
            </div>

            {{-- Share Buttons --}}
            <div class="mt-10 pt-8 border-t border-slate-100">
                <h4 class="font-semibold text-slate-900 mb-4">Bagikan:</h4>
                <div class="flex gap-3">
                    <a href="https://www.facebook.com/sharer/sharer.php?u={{ urlencode(url()->current()) }}" target="_blank" class="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 hover:-translate-y-1 transition-all" data-tooltip="Facebook">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </a>
                    <a href="https://twitter.com/intent/tweet?url={{ urlencode(url()->current()) }}&text={{ urlencode($newsItem->title) }}" target="_blank" class="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 hover:-translate-y-1 transition-all" data-tooltip="Twitter">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                    </a>
                    <a href="https://wa.me/?text={{ urlencode($newsItem->title . ' ' . url()->current()) }}" target="_blank" class="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 hover:-translate-y-1 transition-all" data-tooltip="WhatsApp">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    </a>
                </div>
            </div>
        </article>

        {{-- Back Button --}}
        <div class="mt-8 reveal">
            <a href="{{ url('/news') }}" class="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium hover:gap-3 transition-all">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                Kembali ke Daftar Berita
            </a>
        </div>

        {{-- Related News --}}
        @if($relatedNews->count() > 0)
        <div class="mt-12 reveal">
            <h3 class="text-2xl font-bold text-slate-900 mb-6">Berita Terkait</h3>
            <div class="grid md:grid-cols-3 gap-6">
                @foreach($relatedNews as $related)
                <a href="{{ url('/news/' . $related->slug) }}" class="card-modern overflow-hidden hover-lift">
                    <div class="h-32 bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center overflow-hidden">
                        @if($related->image)
                            @if(Str::startsWith($related->image, 'http://') || Str::startsWith($related->image, 'https://'))
                                <img src="{{ $related->image }}" alt="{{ $related->title }}" class="w-full h-full object-cover">
                            @else
                                <img src="{{ asset('storage/' . $related->image) }}" alt="{{ $related->title }}" class="w-full h-full object-cover">
                            @endif
                        @else
                            <span class="text-4xl">📰</span>
                        @endif
                    </div>
                    <div class="p-4">
                        <p class="text-xs text-slate-500 mb-2">{{ $related->published_at->format('d M Y') }}</p>
                        <h4 class="font-semibold text-slate-900 line-clamp-2 hover:text-blue-600 transition-colors">{{ $related->title }}</h4>
                    </div>
                </a>
                @endforeach
            </div>
        </div>
        @endif
    </div>
</section>
@endsection
