@props(['type' => 'card', 'count' => 3])

<div class="skeleton-wrapper">
    @for($i = 0; $i < $count; $i++)
        @if($type === 'card')
            <div class="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 animate-pulse">
                <div class="h-48 bg-slate-200 dark:bg-slate-700"></div>
                <div class="p-5 space-y-3">
                    <div class="h-4 w-1/4 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                    <div class="h-6 w-full bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                    <div class="h-4 w-5/6 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                    <div class="pt-4 flex justify-between">
                        <div class="h-4 w-1/3 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                    </div>
                </div>
            </div>
        @elseif($type === 'list')
            <div class="flex items-center gap-4 p-4 animate-pulse">
                <div class="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl shrink-0"></div>
                <div class="flex-grow space-y-2">
                    <div class="h-4 w-1/3 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                    <div class="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-lg"></div>
                </div>
            </div>
        @endif
    @endfor
</div>

<style>
    .animate-pulse {
        animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: .5; }
    }
</style>
