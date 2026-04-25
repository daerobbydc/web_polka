<?php

use Livewire\Volt\Component;
use App\Models\Announcement;

new class extends Component {
    public function with()
    {
        return [
            'announcements' => Announcement::where('is_published', true)
                ->orderByRaw("CASE priority WHEN 'urgent' THEN 1 WHEN 'high' THEN 2 WHEN 'medium' THEN 3 WHEN 'low' THEN 4 ELSE 5 END")
                ->orderBy('published_at', 'desc')
                ->take(6)
                ->get(),
        ];
    }
}; ?>

<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    @foreach($announcements as $announcement)
    @php
        $isImportant = in_array($announcement->priority, ['high', 'urgent']);
    @endphp
    <div class="group bg-white rounded-3xl p-8 border border-slate-100 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(37,99,235,0.1)]">
        {{-- High Priority Accent --}}
        @if($isImportant)
        <div class="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-150"></div>
        @endif
        
        <div class="flex items-center justify-between gap-4 mb-6">
            @if($isImportant)
                <span class="inline-flex items-center px-3 py-1 bg-red-100 text-red-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-red-200">
                    <svg class="w-2.5 h-2.5 mr-1 animate-pulse" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>
                    Penting
                </span>
            @else
                <span class="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-100">Info</span>
            @endif
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">{{ $announcement->published_at->format('d M Y') }}</span>
        </div>
        
        <h3 class="font-black text-xl text-slate-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
            {{ $announcement->title }}
        </h3>
        
        <div class="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3">
            {!! $announcement->excerpt ?? Str::limit(strip_tags($announcement->content), 120) !!}
        </div>

        <a href="#" class="inline-flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 group-hover:gap-3 transition-all">
            Lihat Detail
            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </a>
    </div>
    @endforeach
</div>
