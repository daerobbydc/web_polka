@extends('admin.layout')

@section('title', 'Manajemen Pesan Kontak - Politeknik Krakatau')
@section('page-title', 'Inquiry & Feedback')

@section('content')
<div class="space-y-8 animate-fade-in">
    {{-- Header --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 class="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Kotak Masuk Pesan</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1">Kelola aspirasi, keluhan, dan informasi dari pengunjung publik</p>
        </div>
        <div class="flex items-center gap-3">
            <div class="px-4 py-2 bg-slate-800 text-white dark:bg-white dark:text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-slate-900/10">
                Live Feed
            </div>
        </div>
    </div>

    {{-- Stats Grid --}}
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="card-premium p-6 flex items-center gap-5">
            <div class="w-14 h-14 bg-indigo-50 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-inner">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">Pesan Masuk</p>
                <h4 class="text-2xl font-black text-slate-800 dark:text-white">{{ $contacts->total() }}</h4>
            </div>
        </div>
        <div class="card-premium p-6 flex items-center gap-5">
            <div class="w-14 h-14 bg-rose-50 dark:bg-rose-900/40 rounded-xl flex items-center justify-center text-rose-600 dark:text-rose-400 shadow-inner">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">Belum Dibaca</p>
                <h4 class="text-2xl font-black text-slate-800 dark:text-white">{{ $contacts->where('is_read', false)->count() }}</h4>
            </div>
        </div>
        <div class="card-premium p-6 flex items-center gap-5">
            <div class="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-inner">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
            </div>
            <div>
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">Pesan Selesai</p>
                <h4 class="text-2xl font-black text-slate-800 dark:text-white">{{ $contacts->where('is_read', true)->count() }}</h4>
            </div>
        </div>
    </div>

    {{-- Main Table Card --}}
    <div class="card-premium overflow-hidden">
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Sumber Informasi</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Subjek Inquiry</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                        <th class="px-6 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Waktu Masuk</th>
                        <th class="px-6 py-5 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    @forelse($contacts as $contact)
                        <tr class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-all duration-200 {{ !$contact->is_read ? 'bg-indigo-50/10 dark:bg-indigo-900/5' : '' }}">
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center font-black text-slate-400 border border-slate-200 dark:border-slate-600 uppercase text-xs">
                                        {{ substr($contact->first_name, 0, 1) }}{{ substr($contact->last_name, 0, 1) }}
                                    </div>
                                    <div class="flex flex-col">
                                        <span class="font-bold text-slate-800 dark:text-white leading-tight capitalize">
                                            {{ strtolower($contact->first_name) }} {{ strtolower($contact->last_name) }}
                                            @if(!$contact->is_read)
                                                <span class="w-1.5 h-1.5 bg-indigo-500 rounded-full inline-block mb-1 ml-0.5 animate-pulse"></span>
                                            @endif
                                        </span>
                                        <span class="text-[10px] text-slate-400 font-medium mt-0.5 tracking-tighter">{{ strtolower($contact->email) }}</span>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <span class="inline-flex items-center px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border
                                    @if($contact->subject === 'admission') bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800
                                    @elseif($contact->subject === 'academic') bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-800
                                    @elseif($contact->subject === 'technical') bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-900/20 dark:border-indigo-800
                                    @elseif($contact->subject === 'complaint') bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/20 dark:border-rose-800
                                    @else bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-700 dark:border-slate-600
                                    @endif">
                                    {{ $contact->subject }}
                                </span>
                            </td>
                            <td class="px-6 py-4">
                                @if($contact->is_read)
                                    <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400 uppercase tracking-tighter ring-1 ring-slate-200 dark:ring-slate-600">
                                        Selesai
                                    </span>
                                @else
                                    <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 uppercase tracking-tighter ring-1 ring-indigo-200 dark:ring-indigo-800">
                                        Pesan Baru
                                    </span>
                                @endif
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap">
                                <span class="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-tight block">
                                    {{ $contact->created_at->diffForHumans() }}
                                </span>
                                <span class="text-[9px] text-slate-400 uppercase font-black tracking-widest">{{ $contact->created_at->format('d M, H:i') }}</span>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <a href="{{ route('admin.contacts.show', $contact) }}" class="p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-xl transition-colors" title="Baca Pesan">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                                    </a>
                                    <form action="{{ route('admin.contacts.destroy', $contact) }}" method="POST" class="inline-block" onsubmit="return confirm('Hapus pesan ini secara permanen?')">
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
                                        <svg class="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                    </div>
                                    <h3 class="text-lg font-bold text-slate-800 dark:text-white">Kotak Masuk Kosong</h3>
                                    <p class="text-slate-500 max-w-xs mx-auto mt-2 italic font-medium">Belum ada pesan baru dari pengunjung website saat ini.</p>
                                </div>
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        {{-- Pagination --}}
        @if($contacts->hasPages())
            <div class="px-8 py-6 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800">
                {{ $contacts->links() }}
            </div>
        @endif
    </div>
</div>
@endsection
