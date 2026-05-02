<?php

use Livewire\Volt\Component;
use App\Models\News;
use Livewire\WithPagination;

new class extends Component {
    use WithPagination;

    public $search = '';

    public function updatingSearch()
    {
        $this->resetPage();
    }

    public function with()
    {
        return [
            'news' => News::where('is_published', true)
                ->where('title', 'like', '%' . $this->search . '%')
                ->orderBy('published_at', 'desc')
                ->paginate(9),
        ];
    }
}; ?>

<div>
    {{-- Search Bar --}}
    <div class="mb-12 relative max-w-xl mx-auto reveal">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
        </div>
        <input wire:model.live.debounce.300ms="search" 
               type="text" 
               class="block w-full pl-10 pr-3 py-4 border-none bg-white rounded-2xl shadow-premium focus:ring-2 focus:ring-blue-500 text-slate-900 placeholder-slate-400 sm:text-sm transition-all" 
               placeholder="Cari berita atau pengumuman...">
        
        <div wire:loading class="absolute inset-y-0 right-0 pr-3 flex items-center">
            <svg class="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
        </div>
    </div>

    @if($news->count() > 0)
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            @foreach($news as $newsItem)
            <article class="card-modern overflow-hidden flex flex-col reveal" style="transition-delay: {{ $loop->index * 50 }}ms;">
                {{-- Image --}}
                <div class="relative h-48 overflow-hidden group">
                    @if($newsItem->image)
                        <img src="{{ Str::startsWith($newsItem->image, 'http') ? $newsItem->image : asset('storage/' . $newsItem->image) }}" 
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
                        {{ $newsItem->published_at->translatedFormat('d M Y') }}
                    </div>
                    <h2 class="font-bold text-lg text-slate-900 mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
                        <a href="{{ url('/news/' . $newsItem->slug) }}">{{ $newsItem->title }}</a>
                    </h2>
                    <div class="text-slate-600 text-sm mb-4 line-clamp-3">
                        {!! $newsItem->excerpt ?? Str::limit(strip_tags($newsItem->content), 120) !!}
                    </div>
                    <a href="{{ url('/news/' . $newsItem->slug) }}" class="inline-flex items-center text-blue-600 font-semibold text-sm mt-auto hover:gap-2 transition-all">
                        Baca Selengkapnya
                        <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                    </a>
                </div>
            </article>
            @endforeach
        </div>

        {{-- Pagination --}}
        <div class="mt-12">
            {{ $news->links() }}
        </div>
    @else
        <div class="text-center py-20 bg-white rounded-3xl shadow-sm reveal">
            <div class="text-6xl mb-4">🔍</div>
            <h3 class="text-xl font-semibold text-slate-900 mb-2">Tidak ditemukan hasil untuk "{{ $search }}"</h3>
            <p class="text-slate-600">Coba gunakan kata kunci lain atau periksa ejaan Anda.</p>
            <button wire:click="$set('search', '')" class="mt-6 text-blue-600 font-semibold hover:underline">Tampilkan semua berita</button>
        </div>
    @endif
</div>
