@extends('admin.layout')

@section('title', 'Tambah Pengumuman - Politeknik Krakatau')
@section('page-title', 'Tambah Pengumuman Baru')

@push('styles')
<link rel="stylesheet" href="{{ asset('assets/jodit.css') }}">
<style>
    .jodit-wysiwyg img { max-width: 100%; height: auto; }
</style>
@endpush

@section('content')
<div class="max-w-6xl mx-auto pb-24"> {{-- Added padding for sticky footer --}}
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Pengumuman</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Tambah Baru</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leadining-tight">Buat Pengumuman Baru</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.announcements.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="announcementForm"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4" />
                    </svg>
                    Simpan Pengumuman
                </span>
            </button>
        </div>
    </div>

    <div class="bg-white dark:bg-slate-800 rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] overflow-hidden border border-slate-100 dark:border-slate-700">
        {{-- Elegant Header (Secondary) --}}
        <div class="px-10 py-8 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-md">
            <div class="flex items-center">
                <div class="w-14 h-14 bg-blue-600 rounded-[1.25rem] flex items-center justify-center mr-5 shadow-lg shadow-blue-500/20">
                    <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                </div>
                <div>
                    <h3 class="text-2xl font-black text-slate-900 dark:text-white leading-none mb-2">Form Data</h3>
                    <p class="text-sm font-medium text-slate-500 dark:text-slate-400">Lengkapi detail konten dan jadwal publikasi.</p>
                </div>
            </div>
        </div>

        <form id="announcementForm" method="POST" action="{{ route('admin.announcements.store') }}">
            @csrf

            <div class="p-10">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <!-- Left Column: Controls & Settings -->
                    <div class="lg:col-span-4 space-y-8">
                        <div>
                            <h4 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">🏷️ Detail Pengumuman</h4>
                            
                            <!-- Title -->
                            <div class="form-group mb-8">
                                <label for="title" class="text-xs font-black text-slate-700 uppercase tracking-widest mb-3 block">Judul Pengumuman</label>
                                <input type="text" name="title" id="title" value="{{ old('title') }}"
                                       class="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-5 py-4 text-slate-900 font-bold focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                                       placeholder="Tulis judul yang menarik..." required>
                                @error('title')
                                    <p class="mt-2 text-xs font-bold text-red-500 flex items-center">
                                        <span class="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span> {{ $message }}
                                    </p>
                                @enderror
                            </div>

                            <!-- Published At -->
                            <div class="form-group mb-8">
                                <label for="published_at" class="text-xs font-black text-slate-700 uppercase tracking-widest mb-3 block">Jadwal Publikasi</label>
                                <input type="datetime-local" name="published_at" id="published_at" value="{{ old('published_at') }}"
                                       class="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-5 py-4 text-slate-900 font-bold focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none">
                                <p class="mt-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider italic">Kosongkan jika ingin segera tayang</p>
                            </div>

                            <!-- Settings Card -->
                            <div class="bg-blue-50/50 rounded-xl p-6 border border-blue-100/50">
                                <div class="flex items-center space-x-3 mb-4">
                                    <div class="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center text-white shadow-md">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                    </div>
                                    <span class="text-xs font-black text-blue-900 uppercase tracking-widest">Opsi Tambahan</span>
                                </div>
                                
                                <label class="flex items-center cursor-pointer group">
                                    <div class="relative">
                                        <input type="checkbox" name="is_published" id="is_published" value="1" {{ old('is_published') ? 'checked' : '' }} class="sr-only peer">
                                        <div class="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 shadow-inner"></div>
                                    </div>
                                    <span class="ml-3 text-xs font-black text-slate-700 uppercase tracking-widest group-hover:text-blue-600 transition-colors">Tandai sebagai Diterbitkan</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column: Editor -->
                    <div class="lg:col-span-8 flex flex-col">
                        <div class="flex items-center justify-between mb-6">
                            <h4 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">📝 Konten Utama</h4>
                            <span class="text-[10px] font-black text-white bg-indigo-500 px-3 py-1 rounded-full uppercase tracking-widest">Visual Editor</span>
                        </div>
                        
                        <div class="form-group flex-grow">
                            <textarea name="content" id="content" class="hidden">{{ old('content') }}</textarea>
                            @error('content')
                                <p class="mt-2 text-xs font-bold text-red-500 flex items-center">
                                    <span class="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span> {{ $message }}
                                </p>
                            @enderror
                        </div>
                    </div>
                </div>
            </div>


        </form>
    </div>
</div>
@endsection

@push('scripts')
<script src="{{ asset('assets/jodit.js') }}"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        // Initialize Jodit Editor
        if (typeof Jodit !== 'undefined') {
            const editor = new Jodit('#content', {
                height: 500,
                language: 'id',
                toolbar: true,
                buttons: [
                    'source', '|', 'bold', 'italic', 'underline', 'strikethrough', '|',
                    'ul', 'ol', '|', 'font', 'fontsize', 'brush', 'paragraph', '|',
                    'image', 'table', 'link', '|', 'align', 'undo', 'redo', '|', 'hr', 'eraser'
                ]
            });
        }

        // Loading state
        const form = document.querySelector('form');
        form.addEventListener('submit', function() {
            const btn = this.querySelector('button[type="submit"]');
            btn.innerHTML = `<svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`;
            btn.disabled = true;
        });
    });
</script>
@endpush
