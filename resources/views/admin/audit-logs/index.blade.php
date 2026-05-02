@extends('admin.layout')

@section('title', 'Audit Logs - Politeknik Krakatau')
@section('page-title', 'Audit Trail (Log Aktivitas)')

@section('content')
<div class="space-y-6 animate-fade-in">
    <!-- Filter Section -->
    <div class="card-premium">
        <form action="{{ route('admin.audit-logs.index') }}" method="GET" class="flex flex-col md:flex-row gap-4">
            <div class="flex-1 relative">
                <input type="text" name="search" value="{{ request('search') }}" placeholder="Cari email, aksi, atau modul..." 
                    class="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-sm font-medium">
                <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </div>
            <button type="submit" class="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all active:scale-95 shadow-lg shadow-indigo-500/20">
                Filter
            </button>
            @if(request()->has('search'))
                <a href="{{ route('admin.audit-logs.index') }}" class="px-8 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-black rounded-2xl transition-all text-center">
                    Reset
                </a>
            @endif
        </form>
    </div>

    <!-- Table Section -->
    <div class="card-premium !p-0 overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                        <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Waktu</th>
                        <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">User</th>
                        <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Aksi</th>
                        <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Modul</th>
                        <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                        <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">IP Address</th>
                        <th class="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Detail</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                    @forelse($logs as $log)
                        <tr class="group hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                            <td class="px-6 py-5">
                                <p class="text-sm font-bold text-slate-700 dark:text-slate-300">{{ $log->created_at->translatedFormat('d M Y') }}</p>
                                <p class="text-[10px] font-medium text-slate-400 uppercase mt-0.5">{{ $log->created_at->translatedFormat('H:i:s') }} WIB</p>
                            </td>
                            <td class="px-6 py-5">
                                <div class="flex items-center gap-3">
                                    <div class="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 font-black text-xs uppercase">
                                        {{ substr($log->user_email, 0, 1) }}
                                    </div>
                                    <div>
                                        <p class="text-sm font-black text-slate-800 dark:text-white">{{ $log->user->name ?? 'System' }}</p>
                                        <p class="text-[10px] font-bold text-slate-400">{{ $log->user_email }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-5">
                                <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider
                                    @if($log->action == 'created') bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400
                                    @elseif($log->action == 'updated') bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400
                                    @elseif($log->action == 'deleted') bg-rose-100 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400
                                    @else bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 @endif">
                                    {{ $log->action }}
                                </span>
                            </td>
                            <td class="px-6 py-5 text-sm font-bold text-slate-600 dark:text-slate-400">
                                {{ $log->model_type ?? '-' }}
                            </td>
                            <td class="px-6 py-5 text-sm font-bold {{ $log->status_code >= 400 ? 'text-rose-500' : 'text-emerald-500' }}">
                                {{ $log->status_code }}
                            </td>
                            <td class="px-6 py-5 text-[11px] font-mono text-slate-400">
                                {{ $log->ip_address }}
                            </td>
                            <td class="px-6 py-5 text-right">
                                <button type="button" onclick="showDetail({{ $log->id }})" class="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                </button>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="7" class="px-6 py-12 text-center text-slate-400 font-bold uppercase tracking-widest">Belum ada data aktivitas</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>

    <!-- Pagination -->
    <div class="mt-6">
        {{ $logs->links() }}
    </div>
</div>

<!-- Modal for details (simplified for now) -->
<div id="detailModal" class="fixed inset-0 z-[100] hidden">
    <div class="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onclick="closeModal()"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl px-4">
        <div class="card-premium !p-0 overflow-hidden shadow-2xl">
            <div class="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                <h3 class="text-xl font-black text-slate-800 dark:text-white">Detail Aktivitas</h3>
                <button onclick="closeModal()" class="text-slate-400 hover:text-rose-500 transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>
            <div class="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
                <div id="modalContent" class="space-y-4">
                    <!-- Dynamic content will be injected here -->
                </div>
            </div>
        </div>
    </div>
</div>

@push('scripts')
<script>
    const logs = @json($logs->items());
    
    function showDetail(id) {
        const log = logs.find(l => l.id === id);
        if (!log) return;

        const modal = document.getElementById('detailModal');
        const content = document.getElementById('modalContent');
        
        let detailHtml = `
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">URL</p>
                    <p class="text-sm font-bold text-slate-700 dark:text-slate-300 break-all">${log.url}</p>
                </div>
                <div>
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">User Agent</p>
                    <p class="text-xs font-medium text-slate-500 dark:text-slate-400">${log.user_agent}</p>
                </div>
            </div>
            <hr class="border-slate-200 dark:border-slate-800">
            <div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Data Terkirim (JSON)</p>
                <div class="bg-slate-900 rounded-xl p-4 overflow-x-auto">
                    <pre class="text-[11px] text-emerald-400 font-mono">${JSON.stringify(log.new_values, null, 4)}</pre>
                </div>
            </div>
        `;
        
        content.innerHTML = detailHtml;
        modal.classList.remove('hidden');
    }

    function closeModal() {
        document.getElementById('detailModal').classList.add('hidden');
    }
</script>
@endpush

@endsection
