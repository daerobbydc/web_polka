@extends('admin.layout')

@section('title', 'Kalender Akademik - Politeknik Krakatau')
@section('page-title', 'Kalender Akademik')

@section('content')
<div class="space-y-8 animate-fade-in">
    {{-- Header Section --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 class="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Jadwal Akademik</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1">Kelola siklus perkuliahan, ujian, dan kegiatan kampus</p>
        </div>
        <a href="{{ route('admin.academic-calendars.create') }}" class="flex items-center justify-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25 active:scale-95 group">
            <svg class="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            Tambah Event Baru
        </a>
    </div>

    {{-- Stats Cards (Premium feel) --}}
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="card-premium p-6">
            <div class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Event</div>
            <div class="text-3xl font-black text-slate-800 dark:text-white">{{ $events->total() }}</div>
        </div>
        <div class="card-premium p-6">
            <div class="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">Pendaftaran</div>
            <div class="text-3xl font-black text-slate-800 dark:text-white">{{ $events->where('event_type', 'registration')->count() }}</div>
        </div>
        <div class="card-premium p-6">
            <div class="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2">Perkuliahan</div>
            <div class="text-3xl font-black text-slate-800 dark:text-white">{{ $events->where('event_type', 'lecture')->count() }}</div>
        </div>
        <div class="card-premium p-6">
            <div class="text-xs font-bold text-rose-500 uppercase tracking-widest mb-2">Ujian (UTS/UAS)</div>
            <div class="text-3xl font-black text-slate-800 dark:text-white">{{ $events->whereIn('event_type', ['mid_exam', 'final_exam'])->count() }}</div>
        </div>
    </div>

    @if(session('success'))
        <div class="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 p-4 rounded-xl flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
            </div>
            <p class="text-emerald-800 dark:text-emerald-400 font-semibold">{{ session('success') }}</p>
        </div>
    @endif

    {{-- Main Table --}}
    <div class="card-premium overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-50 dark:bg-slate-900/50">
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Detail Kegiatan</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Tipe Event</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Periode Jadwal</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Semester</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center text-red-500">Status</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                    @forelse($events as $event)
                        <tr class="group hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-colors">
                            <td class="px-6 py-4">
                                <div class="font-bold text-slate-700 dark:text-white text-base">
                                    {{ $event->title }}
                                </div>
                                <div class="text-xs text-slate-400 mt-0.5">{{ $event->academic_year }}</div>
                            </td>
                            <td class="px-6 py-4">
                                @php
                                    $typeStyles = [
                                        'registration' => 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
                                        'lecture' => 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
                                        'mid_exam' => 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
                                        'final_exam' => 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400',
                                        'holiday' => 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
                                        'graduation' => 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
                                    ];
                                    $typeLabels = [
                                        'registration' => 'Pendaftaran',
                                        'lecture' => 'Perkuliahan',
                                        'mid_exam' => 'UTS',
                                        'final_exam' => 'UAS',
                                        'holiday' => 'Libur',
                                        'graduation' => 'Wisuda',
                                    ];
                                @endphp
                                <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest {{ $typeStyles[$event->event_type] ?? 'bg-slate-100 text-slate-800' }}">
                                    {{ $typeLabels[$event->event_type] ?? 'Lainnya' }}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-center">
                                <div class="inline-flex flex-col items-center">
                                    <span class="text-sm font-bold text-slate-700 dark:text-white">
                                        {{ $event->start_date->format('d M Y') }}
                                    </span>
                                    @if($event->start_date != $event->end_date)
                                        <span class="text-[10px] text-slate-400 uppercase font-black tracking-tighter">— s/d —</span>
                                        <span class="text-sm font-bold text-slate-700 dark:text-white">
                                            {{ $event->end_date->format('d M Y') }}
                                        </span>
                                    @endif
                                </div>
                            </td>
                            <td class="px-6 py-4 text-center">
                                <span class="text-sm font-medium text-slate-500 dark:text-slate-400 italic">
                                    {{ ucfirst($event->semester) }}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-center">
                                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium {{ $event->is_active ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-400' }}">
                                    {{ $event->is_active ? 'Aktif' : 'Non-Aktif' }}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <div class="flex items-center justify-end gap-2">
                                    <a href="{{ route('admin.academic-calendars.edit', $event) }}" class="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors" title="Edit">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                    </a>
                                    <form action="{{ route('admin.academic-calendars.destroy', $event) }}" method="POST" class="inline-block" onsubmit="return confirm('Apakah Anda yakin ingin menghapus event ini?')">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors" title="Hapus">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="px-6 py-20 text-center">
                                <div class="flex flex-col items-center">
                                    <div class="w-20 h-20 rounded-full bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center text-slate-300 mb-4">
                                        <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                    </div>
                                    <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-1">Belum Ada Jadwal</h3>
                                    <p class="text-slate-500 dark:text-slate-400 mb-6 max-w-xs mx-auto">Kalender akademik Anda masih kosong. Mari tambahkan kegiatan akademik pertama kampus.</p>
                                    <a href="{{ route('admin.academic-calendars.create') }}" class="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25">
                                        Buat Event Pertama
                                    </a>
                                </div>
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
        
        @if($events->hasPages())
            <div class="px-6 py-4 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-700">
                {{ $events->links() }}
            </div>
        @endif
    </div>
</div>
@endsection

