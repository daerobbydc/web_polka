<?php

use Livewire\Volt\Component;

new class extends Component {
    public $statistics = [];

    public function mount($statistics)
    {
        $this->statistics = $statistics;
    }
}; ?>

<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
    @foreach($statistics as $key => $stat)
    <div x-data="{ 
            count: 0, 
            target: {{ (int)$stat['value'] }},
            duration: 2000,
            start() {
                let startTime = null;
                const step = (timestamp) => {
                    if (!startTime) startTime = timestamp;
                    const progress = Math.min((timestamp - startTime) / this.duration, 1);
                    this.count = Math.floor(progress * this.target);
                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    }
                };
                window.requestAnimationFrame(step);
            }
         }" 
         x-intersect.once="start()"
         class="reveal" 
         style="transition-delay: {{ $loop->index * 150 }}ms;">
        <div class="bg-white rounded-[2.5rem] shadow-premium p-8 text-center border border-slate-50 hover-lift group relative overflow-hidden transition-all duration-500">
            {{-- Accent --}}
            <div class="absolute -top-12 -right-12 w-24 h-24 bg-blue-500/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            
            <div class="w-16 h-16 mx-auto mb-6 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-inner">
                @switch($key)
                    @case('mahasiswa') <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg> @break
                    @case('dosen') <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-10V4m0 10V4m-4 12h.01M15 16h.01m-4-12h.01M15 4h.01"/></svg> @break
                    @case('kepuasan') <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> @break
                    @case('mitra') <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> @break
                @endswitch
            </div>
            <div class="text-4xl md:text-5xl font-black text-slate-900 mb-2 tracking-tighter">
                <span x-text="count">0</span>{{ $stat['suffix'] }}
            </div>
            <div class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] pl-1">{{ $stat['label'] }}</div>
        </div>
    </div>
    @endforeach
</div>
