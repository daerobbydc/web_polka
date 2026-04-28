@props(['type' => 'card', 'count' => 3])

<div class="skeleton-wrapper w-full">
    <div class="grid grid-cols-1 md:grid-cols-{{ $type === 'list' ? '1' : ($count > 2 ? '3' : $count) }} gap-8">
        @for($i = 0; $i < $count; $i++)
            @if($type === 'card')
                <div class="bg-white dark:bg-slate-800 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm animate-pulse">
                    <div class="h-64 bg-slate-100 dark:bg-slate-700/50"></div>
                    <div class="p-8 space-y-4">
                        <div class="h-3 w-1/4 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                        <div class="h-6 w-full bg-slate-100 dark:bg-slate-700 rounded-xl"></div>
                        <div class="h-4 w-5/6 bg-slate-50 dark:bg-slate-800 rounded-lg"></div>
                        <div class="pt-6 border-t border-slate-50 dark:border-slate-700/50 flex justify-between">
                            <div class="h-3 w-1/3 bg-slate-100 dark:bg-slate-700 rounded-full"></div>
                        </div>
                    </div>
                </div>
            @elseif($type === 'news')
                <div class="bg-white dark:bg-slate-800 rounded-[2.5rem] p-6 border border-slate-100 dark:border-slate-800 animate-pulse">
                    <div class="h-48 rounded-[1.5rem] bg-slate-100 dark:bg-slate-700/50 mb-6"></div>
                    <div class="space-y-3">
                        <div class="h-2 w-24 bg-blue-100 dark:bg-blue-900/30 rounded-full"></div>
                        <div class="h-5 w-full bg-slate-100 dark:bg-slate-700 rounded-lg"></div>
                        <div class="h-3 w-5/6 bg-slate-50 dark:bg-slate-800 rounded-lg"></div>
                    </div>
                </div>
            @elseif($type === 'list')
                <div class="flex items-center gap-6 p-6 animate-pulse">
                    <div class="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-2xl shrink-0"></div>
                    <div class="flex-grow space-y-3">
                        <div class="h-4 w-1/3 bg-slate-100 dark:bg-slate-700 rounded-lg"></div>
                        <div class="h-3 w-full bg-slate-50 dark:bg-slate-800 rounded-lg"></div>
                    </div>
                </div>
            @endif
        @endfor
    </div>
</div>

<style>
    .animate-pulse {
        animation: skeleton-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    @keyframes skeleton-pulse {
        0%, 100% { opacity: 1; filter: brightness(1); }
        50% { opacity: .7; filter: brightness(1.1); }
    }
</style>
