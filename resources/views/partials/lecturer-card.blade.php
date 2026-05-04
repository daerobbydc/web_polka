<div class="swiper-slide h-auto">
    <div class="reveal group relative bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-[2.5rem] p-8 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-[0_20px_50px_rgba(37,99,235,0.08)] transition-all duration-500 text-center h-full flex flex-col items-center">
        {{-- Photo --}}
        <div class="relative w-32 h-32 md:w-36 md:h-36 mb-6 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl group-hover:scale-105 transition-transform duration-500">
            <img src="{{ $lecturer->photo_url }}" class="w-full h-full object-cover" alt="{{ $lecturer->name }}" loading="lazy">
        </div>

        {{-- Name & Title --}}
        <div class="mb-4 flex-grow">
            <h3 class="font-bold text-slate-800 dark:text-white text-base md:text-lg leading-tight mb-2 min-h-[3rem] flex items-center justify-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {{ $lecturer->name }}
            </h3>
            <p class="text-[10px] font-black text-blue-500 dark:text-blue-400 uppercase tracking-widest">
                {{ $lecturer->position ?? 'Dosen Pengajar' }}
            </p>
        </div>

        {{-- Social/Academic Icons --}}
        <div class="flex items-center justify-center gap-3 mb-8 min-h-[2.5rem]">
            @php
                $hasLinks = $lecturer->scholar_url || $lecturer->sinta_url || $lecturer->scopus_url;
            @endphp

            @if($lecturer->scholar_url)
                <a href="{{ $lecturer->scholar_url }}" target="_blank" 
                   class="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-2 flex items-center justify-center hover:scale-110 hover:bg-blue-600 hover:text-white text-blue-600 dark:text-blue-400 transition-all shadow-sm"
                   title="Google Scholar">
                    <svg role="img" viewBox="0 0 24 24" fill="currentColor" class="w-full h-full"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.858 3.703c.027.301.115.73.332 1.29.187.483.437.89.75 1.22l.71 2.235h10.6l.76-2.4c.31-.33.56-.737.75-1.22.217-.56.305-.99.332-1.29L24 9.5 12 0z"/></svg>
                </a>
            @endif
            
            @if($lecturer->sinta_url)
                <a href="{{ $lecturer->sinta_url }}" target="_blank" 
                   class="w-9 h-9 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 p-2 flex items-center justify-center hover:scale-110 hover:bg-emerald-600 hover:text-white text-emerald-600 dark:text-emerald-400 transition-all shadow-sm"
                   title="SINTA">
                    <svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full"><path d="M12 2L1 21h22L12 2zm0 3.45l8.15 14.1H3.85L12 5.45zM11 10v2h2v-2h-2zm0 4v4h2v-4h-2z"/></svg>
                </a>
            @endif

            @if($lecturer->scopus_url)
                <a href="{{ $lecturer->scopus_url }}" target="_blank" 
                   class="w-9 h-9 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800 p-2 flex items-center justify-center hover:scale-110 hover:bg-orange-600 hover:text-white text-orange-600 dark:text-orange-400 transition-all shadow-sm"
                   title="Scopus">
                    <svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
                </a>
            @endif

            @if(!$hasLinks)
                <div class="flex flex-col items-center opacity-30">
                    <div class="w-8 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mb-1"></div>
                    <span class="text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Akademik</span>
                </div>
            @endif
        </div>

        {{-- Action Button --}}
        <a href="{{ $lecturer->sinta_url ?? url('/dosen/' . $lecturer->id) }}"
            @if($lecturer->sinta_url) target="_blank" @endif
            class="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300">
            Lihat Profil
        </a>
    </div>
</div>
