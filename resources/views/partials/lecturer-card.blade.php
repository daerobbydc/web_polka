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
                   class="w-9 h-9 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-2 flex items-center justify-center grayscale hover:grayscale-0 hover:bg-white dark:hover:bg-slate-700 hover:border-blue-200 dark:hover:border-blue-800 transition-all shadow-sm hover:shadow-md"
                   title="Google Scholar">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Scholar_logo.svg/1024px-Google_Scholar_logo.svg.png" class="w-full h-auto" alt="Scholar">
                </a>
            @endif
            
            @if($lecturer->sinta_url)
                <a href="{{ $lecturer->sinta_url }}" target="_blank" 
                   class="w-9 h-9 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-2 flex items-center justify-center grayscale hover:grayscale-0 hover:bg-white dark:hover:bg-slate-700 hover:border-blue-200 dark:hover:border-blue-800 transition-all shadow-sm hover:shadow-md"
                   title="SINTA">
                    <img src="https://idp-id.com/wp-content/uploads/2021/04/Sinta-Logo.png" class="w-full h-auto" alt="Sinta">
                </a>
            @endif

            @if($lecturer->scopus_url)
                <a href="{{ $lecturer->scopus_url }}" target="_blank" 
                   class="w-9 h-9 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-2 flex items-center justify-center grayscale hover:grayscale-0 hover:bg-white dark:hover:bg-slate-700 hover:border-blue-200 dark:hover:border-blue-800 transition-all shadow-sm hover:shadow-md"
                   title="Scopus">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Scopus_logo.svg/2560px-Scopus_logo.svg.png" class="w-full h-auto" alt="Scopus">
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
