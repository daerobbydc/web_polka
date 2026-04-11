@extends('admin.layout')

@section('title', 'Helpdesk Tickets - Politeknik Krakatau')
@section('page-title', 'Support Tickets')

@section('content')
<div class="space-y-8 animate-fade-in">
    {{-- Header --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 class="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Helpdesk Support</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1">Kelola aduan dan permintaan bantuan dari mahasiswa</p>
        </div>
        <div class="flex items-center gap-3">
            <div class="flex -space-x-2">
                @foreach($tickets->unique('assigned_admin_id')->take(3) as $t)
                    @if($t->assignedAdmin)
                        <div class="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-indigo-500 flex items-center justify-center text-white text-xs font-bold" title="{{ $t->assignedAdmin->name }}">
                            {{ substr($t->assignedAdmin->name, 0, 1) }}
                        </div>
                    @endif
                @endforeach
            </div>
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest hidden md:inline ml-2">Agents Assigned</span>
        </div>
    </div>

    {{-- Filters Card --}}
    <div class="card-premium">
        <form method="GET" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="space-y-2">
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Filter Status</label>
                <select name="status" class="input-premium py-2.5 text-sm font-bold">
                    <option value="">Semua Status</option>
                    <option value="open" {{ request('status') == 'open' ? 'selected' : '' }}>Terbuka</option>
                    <option value="in_progress" {{ request('status') == 'in_progress' ? 'selected' : '' }}>Diproses</option>
                    <option value="resolved" {{ request('status') == 'resolved' ? 'selected' : '' }}>Selesai</option>
                    <option value="closed" {{ request('status') == 'closed' ? 'selected' : '' }}>Ditutup</option>
                </select>
            </div>
            <div class="space-y-2">
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Prioritas</label>
                <select name="priority" class="input-premium py-2.5 text-sm font-bold">
                    <option value="">Semua Level</option>
                    <option value="low" {{ request('priority') == 'low' ? 'selected' : '' }}>Rendah</option>
                    <option value="medium" {{ request('priority') == 'medium' ? 'selected' : '' }}>Sedang</option>
                    <option value="high" {{ request('priority') == 'high' ? 'selected' : '' }}>Tinggi</option>
                    <option value="urgent" {{ request('priority') == 'urgent' ? 'selected' : '' }}>Mendesak</option>
                </select>
            </div>
            <div class="space-y-2">
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Kategori</label>
                <select name="category" class="input-premium py-2.5 text-sm font-bold">
                    <option value="">Semua Kategori</option>
                    <option value="academic" {{ request('category') == 'academic' ? 'selected' : '' }}>Akademik</option>
                    <option value="facility" {{ request('category') == 'facility' ? 'selected' : '' }}>Fasilitas</option>
                    <option value="financial" {{ request('category') == 'financial' ? 'selected' : '' }}>Keuangan</option>
                    <option value="technical" {{ request('category') == 'technical' ? 'selected' : '' }}>Teknis</option>
                </select>
            </div>
            <div class="space-y-2">
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Pencarian Cepat</label>
                <div class="relative">
                    <input type="text" name="search" value="{{ request('search') }}" placeholder="Cari judul/user..." class="input-premium py-2.5 text-sm pl-10">
                    <svg class="w-4 h-4 absolute left-3.5 top-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                </div>
            </div>
            <div class="md:col-span-4 flex justify-end gap-3 pt-2">
                <a href="{{ route('admin.tickets.index') }}" class="px-6 py-2.5 text-slate-500 font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-900/50 rounded-xl transition-all">Reset</a>
                <button type="submit" class="px-8 py-2.5 bg-slate-800 dark:bg-white dark:text-slate-900 text-white font-bold text-sm rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-slate-200 dark:shadow-none">Terapkan Filter</button>
            </div>
        </form>
    </div>

    {{-- Tickets List Card --}}
    <div class="card-premium overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Tiket & Informasi</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status & Prioritas</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">User / Pengaju</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Timeline</th>
                        <th class="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    @forelse($tickets as $ticket)
                        <tr class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-all duration-200">
                            <td class="px-6 py-4">
                                <div class="flex items-start gap-4">
                                    <div class="mt-1 w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-100 dark:border-indigo-800">
                                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                                    </div>
                                    <div class="flex flex-col max-w-sm">
                                        <span class="font-bold text-slate-800 dark:text-white leading-tight group-hover:text-indigo-600 transition-colors">{{ Str::limit($ticket->title, 60) }}</span>
                                        <span class="text-[11px] text-slate-400 mt-1 line-clamp-1 italic">{{ Str::limit($ticket->description, 100) }}</span>
                                        <span class="inline-flex items-center mt-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded w-max">
                                            {{ $ticket->category }}
                                        </span>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex flex-col gap-2">
                                    {{-- Status --}}
                                    @php
                                        $statusConfig = [
                                            'open' => ['bg' => 'bg-emerald-100', 'txt' => 'text-emerald-700', 'label' => 'OPEN'],
                                            'in_progress' => ['bg' => 'bg-blue-100', 'txt' => 'text-blue-700', 'label' => 'ON PROCESS'],
                                            'resolved' => ['bg' => 'bg-indigo-100', 'txt' => 'text-indigo-700', 'label' => 'RESOLVED'],
                                            'closed' => ['bg' => 'bg-slate-100', 'txt' => 'text-slate-700', 'label' => 'CLOSED'],
                                        ];
                                        $s = $statusConfig[$ticket->status] ?? ['bg' => 'bg-slate-100', 'txt' => 'text-slate-600', 'label' => strtoupper($ticket->status)];
                                    @endphp
                                    <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-black tracking-widest {{ $s['bg'] }} {{ $s['txt'] }} w-max">
                                        {{ $s['label'] }}
                                    </span>

                                    {{-- Priority --}}
                                    @php
                                        $prioConfig = [
                                            'urgent' => ['txt' => 'text-rose-600', 'icon' => 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'],
                                            'high' => ['txt' => 'text-amber-600', 'icon' => 'M13 10V3L4 14h7v7l9-11h-7z'],
                                            'medium' => ['txt' => 'text-blue-600', 'icon' => 'M5 13l4 4L19 7'],
                                            'low' => ['txt' => 'text-slate-400', 'icon' => 'M19 9l-7 7-7-7'],
                                        ];
                                        $p = $prioConfig[$ticket->priority] ?? ['txt' => 'text-slate-400', 'icon' => ''];
                                    @endphp
                                    <div class="flex items-center gap-1.5 {{ $p['txt'] }} text-[10px] font-bold uppercase tracking-widest">
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{{ $p['icon'] }}"/></svg>
                                        {{ $ticket->priority }}
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 font-bold border border-slate-200 dark:border-slate-600">
                                        {{ substr($ticket->user->name, 0, 1) }}
                                    </div>
                                    <div class="flex flex-col">
                                        <span class="text-sm font-bold text-slate-700 dark:text-slate-200">{{ $ticket->user->name }}</span>
                                        <span class="text-[10px] text-slate-400 font-medium">Asst: {{ $ticket->assignedAdmin ? $ticket->assignedAdmin->name : 'Unassigned' }}</span>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <span class="text-xs font-bold text-slate-500 dark:text-slate-400 block">{{ $ticket->created_at->format('d M, Y') }}</span>
                                <span class="text-[10px] text-slate-400 mt-0.5 block italic">{{ $ticket->created_at->diffForHumans() }}</span>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <a href="{{ route('admin.tickets.show', $ticket) }}" class="flex items-center px-4 py-2 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-xl transition-all font-bold text-xs ring-1 ring-indigo-200 group/btn">
                                        Tinjau Tiket
                                        <svg class="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                                    </a>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="5" class="px-6 py-24 text-center">
                                <div class="flex flex-col items-center">
                                    <div class="w-24 h-24 bg-slate-50 dark:bg-slate-900/50 rounded-full flex items-center justify-center mb-6 ring-8 ring-slate-100 dark:ring-slate-800 animate-pulse">
                                        <svg class="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2 2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
                                    </div>
                                    <h3 class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-widest">Inbox Kosong</h3>
                                    <p class="text-slate-500 mt-3 max-w-sm mx-auto">Semua tiket helpdesk telah ditangani atau belum ada aduan baru dari civitas akademik.</p>
                                </div>
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        {{-- Pagination --}}
        @if($tickets->hasPages())
            <div class="px-8 py-6 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800">
                {{ $tickets->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
