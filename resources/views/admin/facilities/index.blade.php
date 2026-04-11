@extends('admin.layout')

@section('title', 'Manajemen Fasilitas - Politeknik Krakatau')
@section('page-title', 'Sarana & Prasarana')

@section('content')
<div class="space-y-8 animate-fade-in">
    {{-- Header & Actions --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 class="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Fasilitas Kampus</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1">Kelola sarana prasarana penunjang kegiatan akademis dan mahasiswa</p>
        </div>
        <div class="flex items-center gap-3">
            <a href="{{ route('admin.facilities.create') }}" class="group flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-lg shadow-indigo-500/25 active:scale-95">
                <svg class="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                <span class="font-bold">Tambah Fasilitas</span>
            </a>
        </div>
    </div>

    {{-- Stats Grid --}}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="card-premium p-6 flex items-center gap-5">
            <div class="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-inner">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
            </div>
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Fasilitas</p>
                <h4 class="text-2xl font-black text-slate-800 dark:text-white">{{ $facilities->total() }}</h4>
            </div>
        </div>
        <div class="card-premium p-6 flex items-center gap-5">
            <div class="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-inner">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">Berfungsi Baik</p>
                <h4 class="text-2xl font-black text-slate-800 dark:text-white">{{ $facilities->where('is_active', true)->count() }}</h4>
            </div>
        </div>
        <div class="card-premium p-6 flex items-center gap-5">
            <div class="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-inner">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z"/></svg>
            </div>
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">Fitur Unggulan</p>
                <h4 class="text-2xl font-black text-slate-800 dark:text-white">{{ $facilities->sum(fn($f) => count($f->features ?: [])) }}</h4>
            </div>
        </div>
    </div>

    {{-- Alert --}}
    @if(session('success'))
        <div class="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-xl flex items-center gap-3 animate-slide-up">
            <div class="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
            </div>
            <p class="text-sm font-bold text-emerald-800 dark:text-emerald-400">{{ session('success') }}</p>
        </div>
    @endif

    {{-- Main Table Card --}}
    <div class="card-premium overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Fasilitas & Deskripsi</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Icon & Style</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Fitur Utama</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    @forelse($facilities as $facility)
                        <tr class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-all duration-200">
                            <td class="px-6 py-4">
                                <div class="flex flex-col">
                                    <span class="font-bold text-slate-800 dark:text-white leading-tight capitalize">{{ strtolower($facility->title) }}</span>
                                    <span class="text-[10px] text-slate-400 font-medium mt-1 line-clamp-1 italic max-w-xs">{{ $facility->description }}</span>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 rounded-xl bg-gradient-to-br {{ $facility->bg_color ?: 'from-slate-100 to-slate-200' }} flex items-center justify-center text-xl shadow-sm border border-white dark:border-slate-700">
                                        {{ $facility->icon ?: '🏢' }}
                                    </div>
                                    <span class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{{ str_replace('from-', '', explode(' ', $facility->bg_color)[0] ?? 'default') }}</span>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                @if($facility->features && count($facility->features) > 0)
                                    <div class="flex flex-wrap gap-1.5 max-w-xs">
                                        @foreach(array_slice($facility->features, 0, 3) as $feature)
                                            <span class="inline-flex items-center px-1.5 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                                                {{ $feature }}
                                            </span>
                                        @endforeach
                                        @if(count($facility->features) > 3)
                                            <span class="text-[10px] font-bold text-slate-400">+{{ count($facility->features) - 3 }} lainnya</span>
                                        @endif
                                    </div>
                                @else
                                    <span class="text-xs italic text-slate-400">Belum ada fitur detail</span>
                                @endif
                            </td>
                            <td class="px-6 py-4">
                                @if($facility->is_active)
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 uppercase tracking-tighter ring-1 ring-emerald-200 dark:ring-emerald-800">
                                        Aktif
                                    </span>
                                @else
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400 uppercase tracking-tighter ring-1 ring-slate-200 dark:ring-slate-600">
                                        Maintenance
                                    </span>
                                @endif
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <a href="{{ route('admin.facilities.edit', $facility) }}" class="p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-xl transition-colors" title="Edit Fasilitas">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                    </a>
                                    <form action="{{ route('admin.facilities.destroy', $facility) }}" method="POST" class="inline-block" onsubmit="return confirm('Hapus fasilitas ini?')">
                                        @csrf @method('DELETE')
                                        <button type="submit" class="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-xl transition-colors" title="Hapus">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="5" class="px-6 py-20 text-center">
                                <div class="flex flex-col items-center">
                                    <div class="w-20 h-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-4 ring-8 ring-slate-100 dark:ring-slate-800">
                                        <svg class="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                                    </div>
                                    <h3 class="text-lg font-bold text-slate-800 dark:text-white">Belum Ada Fasilitas</h3>
                                    <p class="text-slate-500 max-w-xs mx-auto mt-2 italic font-medium">Data sarana prasarana kampus belum tersedia.</p>
                                    <a href="{{ route('admin.facilities.create') }}" class="mt-6 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-500/20">
                                        Tambah Fasilitas Pertama
                                    </a>
                                </div>
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        {{-- Pagination --}}
        @if($facilities->hasPages())
            <div class="px-8 py-6 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800">
                {{ $facilities->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
