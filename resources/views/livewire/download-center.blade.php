<?php

use Livewire\Volt\Component;
use App\Models\Download;

new class extends Component {
    public $search = '';
    public $activeCategory = 'all';

    public function with()
    {
        $query = Download::where('is_active', true);

        if ($this->search) {
            $query->where(function($q) {
                $q->where('title', 'like', '%' . $this->search . '%')
                  ->orWhere('description', 'like', '%' . $this->search . '%');
            });
        }

        if ($this->activeCategory !== 'all') {
            $query->where('category', $this->activeCategory);
        }

        $downloads = $query->orderBy('category')->orderBy('title')->get();
        $categories = Download::where('is_active', true)->select('category')->distinct()->pluck('category');

        return [
            'downloadsGrouped' => $downloads->groupBy('category'),
            'categories' => $categories,
        ];
    }
}; ?>

<div class="animate-fadeIn">
    {{-- Search & Tab Navigation --}}
    <div class="mb-16 flex flex-col md:flex-row gap-6 md:items-end justify-between">
        <div class="flex-grow max-w-xl">
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3 ml-1">Pencarian Dokumen</label>
            <div class="relative">
                <input wire:model.live.debounce.300ms="search" 
                       type="text" 
                       class="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-blue-500 text-slate-900 font-medium transition-all"
                       placeholder="Cari file panduan, formulir, atau dokumen...">
                <div class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                </div>
            </div>
        </div>

        <div class="flex flex-wrap gap-2">
            <button wire:click="$set('activeCategory', 'all')" 
                    class="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                    :class="'{{ $activeCategory }}' === 'all' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white text-slate-400 hover:text-slate-600 border border-slate-100'">
                Semua
            </button>
            @foreach($categories as $category)
                <button wire:click="$set('activeCategory', '{{ $category }}')" 
                        class="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                        :class="'{{ $activeCategory }}' === '{{ $category }}' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white text-slate-400 hover:text-slate-600 border border-slate-100'">
                    {{ $category }}
                </button>
            @endforeach
        </div>
    </div>

    {{-- Main List --}}
    @if($downloadsGrouped->count() > 0)
        <div class="space-y-20">
            @foreach($downloadsGrouped as $category => $items)
                <div class="scroll-mt-32 reveal">
                    <div class="flex items-center gap-6 mb-10">
                        <h2 class="text-2xl font-black text-slate-900 leading-none">{{ $category }}</h2>
                        <span class="h-px flex-grow bg-slate-200"></span>
                        <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">{{ $items->count() }} Files</span>
                    </div>
                    
                    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        @foreach($items as $download)
                            <div class="group bg-white p-7 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 hover:-translate-y-2 flex flex-col relative overflow-hidden">
                                {{-- Background Accent --}}
                                <div class="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
                                
                                <div class="flex items-start gap-5 mb-6 relative z-10">
                                    <div class="w-14 h-14 shrink-0 rounded-[1.5rem] bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                                        @if(Str::contains($download->file_type, 'pdf'))
                                            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                                        @else
                                            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                                        @endif
                                    </div>
                                    <div class="flex-grow pt-1">
                                        <h3 class="font-black text-slate-900 group-hover:text-blue-600 transition-colors mb-2 leading-tight">
                                            {{ $download->title }}
                                        </h3>
                                        <p class="text-xs text-slate-400 font-medium leading-relaxed">{{ $download->description }}</p>
                                    </div>
                                </div>
                                <div class="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between relative z-10">
                                    <div class="flex flex-col">
                                        <span class="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Ukuran File</span>
                                        <span class="text-[10px] font-black text-slate-900 group-hover:text-blue-600 transition-colors">{{ $download->file_size ?? 'Unknown' }}</span>
                                    </div>
                                    <a href="{{ asset('storage/' . $download->file_path) }}" 
                                       download 
                                       class="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all hover:scale-105">
                                       Unduh
                                       <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
                                    </a>
                                </div>
                            </div>
                        @endforeach
                    </div>
                </div>
            @endforeach
        </div>
    @else
        <div class="text-center py-32 bg-white rounded-[4rem] shadow-xl shadow-blue-900/5 reveal">
            <div class="text-8xl mb-8">📥</div>
            <h3 class="text-2xl font-black text-slate-900 mb-2">Tidak Ada Dokumen</h3>
            <p class="text-slate-500 max-w-sm mx-auto">Tidak ditemukan dokumen untuk kata kunci "{{ $search }}".</p>
            <button wire:click="$set('search', ''); $set('activeCategory', 'all');" class="mt-8 text-blue-600 font-black uppercase tracking-widest text-xs hover:underline">Reset Semua Filter</button>
        </div>
    @endif
</div>
