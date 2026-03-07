@extends('layouts.app')

@section('title', 'Berita & Pengumuman - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))

@section('content')
{{-- Header Section --}}
<section class="relative py-16 md:py-20 bg-gradient-hero overflow-hidden">
    <div class="absolute inset-0 bg-grid-pattern opacity-30"></div>
    <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
    <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center reveal">
            <span class="badge glass text-white mb-4">📰 Update Terkini</span>
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Berita & Pengumuman</h1>
            <p class="text-blue-100 text-lg max-w-2xl mx-auto">
                Informasi terbaru seputar kegiatan akademik, kemahasiswaan, dan pengumuman penting kampus
            </p>
        </div>
    </div>
</section>

{{-- News Grid --}}
<section class="py-12 md:py-16 bg-slate-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        @if($news->count() > 0)
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                @foreach($news as $newsItem)
                <article class="card-modern overflow-hidden flex flex-col reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                    {{-- Image --}}
                    <div class="relative h-48 overflow-hidden group">
                        @if($newsItem->image)
                            <img data-src="{{ Str::startsWith($newsItem->image, 'http://') || Str::startsWith($newsItem->image, 'https://') ? $newsItem->image : asset('storage/' . $newsItem->image) }}" 
                                 alt="{{ $newsItem->title }}" 
                                 class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                        @else
                            <div class="w-full h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center">
                                <span class="text-5xl">📰</span>
                            </div>
                        @endif
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        <div class="absolute top-4 left-4">
                            <span class="badge badge-primary text-xs">BERITA</span>
                        </div>
                    </div>

                    {{-- Content --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <div class="flex items-center gap-2 text-sm text-slate-500 mb-3">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                            {{ $newsItem->published_at->format('d M Y') }}
                        </div>
                        <h2 class="font-bold text-lg text-slate-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
                            <a href="{{ url('/news/' . $newsItem->slug) }}">{{ $newsItem->title }}</a>
                        </h2>
                            {!! $newsItem->excerpt ?? Str::limit(strip_tags($newsItem->content), 150) !!}
                        <a href="{{ url('/news/' . $newsItem->slug) }}" class="inline-flex items-center text-blue-600 font-semibold text-sm hover:gap-2 transition-all">
                            Baca Selengkapnya
                            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                        </a>
                    </div>
                </article>
                @endforeach
            </div>

            {{-- Pagination --}}
            <div class="mt-12 reveal">
                {{ $news->links() }}
            </div>
        @else
            <div class="text-center py-16 reveal">
                <div class="text-6xl mb-4">📭</div>
                <h3 class="text-xl font-semibold text-slate-900 mb-2">Belum Ada Berita</h3>
                <p class="text-slate-600">Berita dan pengumuman akan segera ditambahkan.</p>
            </div>
        @endif
    </div>
</section>
@endsection
