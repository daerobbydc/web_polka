@extends('admin.layout')

@section('title', 'Tambah Program Beasiswa - Politeknik Krakatau')
@section('page-title', 'Peluang Beasiswa')

@prepend('styles')
<link rel="stylesheet" href="{{ asset('assets/jodit.css') }}">
<style>
    .jodit-container {
        border-radius: 20px !important;
        border: 1px solid #e2e8f0 !important;
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0,0,0,0.02) !important;
    }
    .dark .jodit-container {
        border-color: #334155 !important;
        background: #0f172a !important;
    }
</style>
@endprepend

@section('content')
<div class="max-w-6xl mx-auto pb-24">
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/40 rounded">Akademik</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Tambah Beasiswa</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Program Beasiswa Baru</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.scholarships.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="scholarshipForm"
                class="relative px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Simpan Program
                </span>
            </button>
        </div>
    </div>

    <form id="scholarshipForm" method="POST" action="{{ route('admin.scholarships.store') }}" class="space-y-8 animate-fade-in">
        @csrf

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-8">
                {{-- Content Card --}}
                <div class="card-premium">
                    <div class="space-y-6">
                        <div>
                            <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Program Beasiswa</label>
                            <input type="text" name="title" id="title" value="{{ old('title') }}" 
                                   class="input-premium text-lg font-bold" 
                                   placeholder="Contoh: Beasiswa Prestasi Yayasan 2024" required>
                            @error('title') <p class="text-rose-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div class="pt-4 border-t border-slate-100 dark:border-slate-800">
                            <label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Persyaratan & Detail Program</label>
                            <textarea name="content" id="content" class="hidden">{{ old('content') }}</textarea>
                            @error('content') <p class="text-rose-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>
                    </div>
                </div>
            </div>

            {{-- Sidebar --}}
            <div class="lg:col-span-4 space-y-8">
                {{-- Publication --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        Pengaturan
                    </h3>
                    
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 text-center">Status Publikasi</label>
                            <div class="grid grid-cols-2 gap-2 p-1 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                <label class="cursor-pointer">
                                    <input type="radio" name="is_published" value="1" class="sr-only peer" checked>
                                    <div class="py-2 text-center rounded-xl peer-checked:bg-white dark:peer-checked:bg-slate-800 peer-checked:text-emerald-600 peer-checked:shadow-sm transition-all text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-widest">
                                        Live
                                    </div>
                                </label>
                                <label class="cursor-pointer">
                                    <input type="radio" name="is_published" value="0" class="sr-only peer">
                                    <div class="py-2 text-center rounded-xl peer-checked:bg-white dark:peer-checked:bg-slate-800 peer-checked:text-amber-600 peer-checked:shadow-sm transition-all text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-widest">
                                        Draf
                                    </div>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label for="priority" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 text-center">Prioritas Tampilan</label>
                            <input type="number" name="priority" id="priority" value="{{ old('priority', 1) }}" 
                                   class="input-premium py-2.5 text-center font-bold" min="1" max="100">
                            <p class="text-[10px] text-slate-400 mt-2 text-center italic">Angka lebih tinggi = tampil di atas.</p>
                        </div>

                        <div class="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                            <div>
                                <label for="published_at" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Mulai Publikasi</label>
                                <input type="text" name="published_at" id="published_at" value="{{ old('published_at', now()->format('Y-m-d H:i')) }}" class="datetimepicker input-premium py-2.5 text-xs font-semibold text-slate-600">
                            </div>
                            <div>
                                <label for="expires_at" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Berakhir Pada</label>
                                <input type="text" name="expires_at" id="expires_at" value="{{ old('expires_at') }}" class="datetimepicker input-premium py-2.5 text-xs font-semibold text-rose-500" placeholder="Pilih tanggal berakhir...">
                            </div>
                        </div>
                    </div>
                </div>

                {{-- Tips --}}
                <div class="bg-indigo-600 rounded-xl p-6 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden group">
                    <div class="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
                    <div class="relative">
                        <div class="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        </div>
                        <h4 class="font-bold text-sm mb-2 uppercase tracking-wider">Tips Manajemen</h4>
                        <p class="text-xs text-indigo-100 leading-relaxed italic opacity-90 font-medium">
                            "Berikan rincian berkas persyaratan sewajarnya. Gunakan format PDF untuk memudahkan tim verifikasi nantinya."
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </form>
</div>
@endsection

@push('scripts')
<script src="{{ asset('assets/jodit.js') }}"></script>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        if (typeof Jodit !== 'undefined') {
            const editor = new Jodit('#content', {
                height: 500,
                language: 'id',
                theme: document.body.classList.contains('dark') ? 'dark' : 'default',
                buttons: ['bold', 'italic', 'underline', 'strikethrough', '|', 'font', 'fontsize', 'brush', 'paragraph', '|', 'ul', 'ol', '|', 'align', '|', 'link', 'image', 'table', '|', 'undo', 'redo', '|', 'source', 'fullsize'],
                uploader: { insertImageAsBase64URI: true },
                placeholder: 'Berikan detail program, persyaratan, dan cara pendaftaran...'
            });
        }

        // Form Dirty Check
        let formChanged = false;
        const mainForm = document.querySelector('form');
        if (mainForm) {
            mainForm.addEventListener('input', () => formChanged = true);
            window.addEventListener('beforeunload', (e) => {
                if (formChanged) {
                    e.preventDefault();
                    e.returnValue = '';
                }
            });
            mainForm.addEventListener('submit', () => formChanged = false);
        }
    });
</script>
@endpush
