@props(['links' => []])

<nav class="flex mb-6 overflow-x-auto no-scrollbar" aria-label="Breadcrumb">
    <ol class="inline-flex items-center space-x-1 md:space-x-3 whitespace-nowrap">
        <li class="inline-flex items-center">
            <a href="{{ url('/') }}" class="inline-flex items-center text-sm font-medium text-blue-100 hover:text-white transition-colors">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
                Beranda
            </a>
        </li>
        @foreach($links as $link)
            <li>
                <div class="flex items-center">
                    <svg class="w-6 h-6 text-blue-300/50" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
                    @if($loop->last)
                        <span class="ml-1 text-sm font-bold text-white md:ml-2 truncate max-w-[200px] md:max-w-md" aria-current="page">{{ $link['title'] }}</span>
                    @else
                        <a href="{{ $link['url'] }}" class="ml-1 text-sm font-medium text-blue-100 hover:text-white md:ml-2 transition-colors">{{ $link['title'] }}</a>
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
