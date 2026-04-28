@props(['links' => []])

<nav class="flex mb-6 overflow-x-auto no-scrollbar py-2" aria-label="Breadcrumb">
    <ol class="inline-flex items-center gap-2 md:gap-3 whitespace-nowrap">
        <li class="inline-flex items-center">
            <a href="{{ url('/') }}" class="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-blue-200/70 uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all duration-300 backdrop-blur-md shadow-lg">
                <svg class="w-3 h-3 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
                Beranda
            </a>
        </li>
        @foreach($links as $link)
            <li class="flex items-center gap-2 md:gap-3">
                <span class="text-white/20 font-light text-xl">&rsaquo;</span>
                <div class="flex items-center">
                    @if($loop->last)
                        <span class="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-black text-blue-400 uppercase tracking-widest backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.15)]" aria-current="page">
                            {{ $link['title'] }}
                        </span>
                    @else
                        <a href="{{ $link['url'] }}" class="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-blue-200/70 uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all duration-300 backdrop-blur-md shadow-lg">
                            {{ $link['title'] }}
                        </a>
                    @endif
                </div>
            </li>
        @endforeach
    </ol>
</nav>

<style>
    .no-scrollbar::-webkit-scrollbar {
        display: none;
    }
    .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
</style>
