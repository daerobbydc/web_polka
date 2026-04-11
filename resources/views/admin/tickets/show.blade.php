@extends('admin.layout')

@section('title', 'Ticket Details - Politeknik Krakatau')
@section('page-title', 'Helpdesk Analysis')

@section('content')
<div class="max-w-6xl mx-auto space-y-8 animate-fade-in pb-20">
    {{-- Breadcrumb & Actions --}}
    <div class="flex items-center justify-between">
        <div>
            <div class="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2">
                <span class="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/40 rounded">Support</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Analysis #{{ $ticket->id }}</span>
            </div>
            <h2 class="text-3xl font-bold text-slate-800 dark:text-white tracking-tight leading-tight">Detail Permintaan Bantuan</h2>
        </div>
        <div class="flex items-center gap-3">
             <a href="{{ route('admin.tickets.index') }}" class="flex items-center px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all font-medium text-sm">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                Kembali
            </a>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {{-- Main Ticket Column --}}
        <div class="lg:col-span-8 space-y-8">
            {{-- Ticket Body --}}
            <div class="card-premium">
                <div class="flex items-start justify-between mb-8">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                        </div>
                        <div>
                            <h3 class="text-xl font-bold text-slate-800 dark:text-white">{{ $ticket->title }}</h3>
                            <p class="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Kategori: <span class="text-indigo-500">{{ $ticket->category }}</span></p>
                        </div>
                    </div>
                    @php
                        $statusConfig = [
                            'open' => 'bg-emerald-100 text-emerald-700 ring-emerald-200',
                            'in_progress' => 'bg-blue-100 text-blue-700 ring-blue-200',
                            'resolved' => 'bg-indigo-100 text-indigo-700 ring-indigo-200',
                            'closed' => 'bg-slate-100 text-slate-600 ring-slate-200',
                        ];
                    @endphp
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black tracking-widest ring-1 {{ $statusConfig[$ticket->status] ?? 'bg-slate-100 text-slate-600 ring-slate-200' }} uppercase">
                        {{ $ticket->status }}
                    </span>
                </div>

                <div class="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 leading-relaxed text-slate-700 dark:text-slate-300">
                    {!! nl2br(e($ticket->description)) !!}
                </div>

                <div class="mt-8 grid grid-cols-2 gap-4">
                    <div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Diajukan Pada</p>
                        <p class="text-sm font-bold text-slate-700 dark:text-slate-200 italic">{{ $ticket->created_at->format('d M Y, H:i') }}</p>
                    </div>
                    <div class="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Update Terakhir</p>
                        <p class="text-sm font-bold text-slate-700 dark:text-slate-200 italic">{{ $ticket->updated_at->format('d M Y, H:i') }}</p>
                    </div>
                </div>
            </div>

            {{-- Activity / Response --}}
            <div class="card-premium">
                <h3 class="font-bold text-slate-800 dark:text-white mb-6 uppercase tracking-widest text-xs">Informasi Tambahan</h3>
                <div class="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 rounded-xl">
                    <div class="flex gap-4">
                        <div class="shrink-0 w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-amber-600">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                        </div>
                        <div>
                            <p class="text-sm font-bold text-amber-800 dark:text-amber-400">Prioritas: {{ strtoupper($ticket->priority) }}</p>
                            <p class="text-xs text-amber-600 dark:text-amber-500/80 mt-1 leading-relaxed italic">
                                Prioritas ini ditentukan berdasarkan kategori dan bobot masalah yang diajukan oleh pengguna.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {{-- Sidebar --}}
        <div class="lg:col-span-4 space-y-8">
            {{-- User Info --}}
            <div class="card-premium">
                <h3 class="font-bold text-slate-800 dark:text-white mb-6 text-xs uppercase tracking-widest">Pembuat Tiket</h3>
                <div class="text-center">
                    <div class="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-700 mx-auto flex items-center justify-center text-2xl font-black text-slate-500 border-4 border-white dark:border-slate-800 shadow-lg">
                        {{ substr($ticket->user->name, 0, 1) }}
                    </div>
                    <h4 class="text-lg font-bold text-slate-800 dark:text-white mt-4">{{ $ticket->user->name }}</h4>
                    <p class="text-xs text-slate-400 font-medium italic mt-1">{{ $ticket->user->email }}</p>
                </div>
            </div>

            {{-- Control Panel --}}
            <div class="card-premium">
                <h3 class="font-bold text-slate-800 dark:text-white mb-6 text-xs uppercase tracking-widest">Panel Kontrol</h3>
                <form method="POST" action="{{ route('admin.tickets.update', $ticket) }}" class="space-y-6">
                    @csrf @method('PUT')
                    
                    <div class="space-y-4">
                        <div>
                            <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Update Status</label>
                            <select name="status" class="input-premium py-2.5 text-xs font-bold">
                                <option value="open" {{ $ticket->status == 'open' ? 'selected' : '' }}>Terbuka (Open)</option>
                                <option value="in_progress" {{ $ticket->status == 'in_progress' ? 'selected' : '' }}>Diproses (Progress)</option>
                                <option value="resolved" {{ $ticket->status == 'resolved' ? 'selected' : '' }}>Selesai (Resolved)</option>
                                <option value="closed" {{ $ticket->status == 'closed' ? 'selected' : '' }}>Ditutup (Closed)</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Ditugaskan Ke</label>
                            <select name="assigned_to" class="input-premium py-2.5 text-xs font-bold">
                                <option value="">--- Pilih Admin ---</option>
                                @foreach($admins as $admin)
                                    <option value="{{ $admin->id }}" {{ $ticket->assigned_to == $admin->id ? 'selected' : '' }}>
                                        {{ $admin->name }}
                                    </option>
                                @endforeach
                            </select>
                        </div>

                        <button type="submit" class="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/20 active:scale-95 border-b-4 border-indigo-800 uppercase tracking-widest text-[10px]">
                            Simpan Perubahan
                        </button>
                    </div>
                </form>

                <div class="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                    <form method="POST" action="{{ route('admin.tickets.destroy', $ticket) }}" onsubmit="return confirm('Hapus tiket ini secara permanen?')">
                        @csrf @method('DELETE')
                        <button type="submit" class="w-full py-3 text-rose-500 font-bold text-[10px] uppercase tracking-widest border-2 border-rose-100 dark:border-rose-900/30 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all">
                            Hapus Tiket
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
