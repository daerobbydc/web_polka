@extends('admin.layout')

@section('title', 'Edit Program Beasiswa - Politeknik Krakatau')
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
                <span class="text-slate-400">Sunting Beasiswa</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">Sunting: {{ $scholarship->title }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.scholarships.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="scholarshipForm"
                class="relative px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl transition-all shadow-xl shadow-indigo-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Simpan Perubahan
                </span>
            </button>
        </div>
    </div>

    <form id="scholarshipForm" method="POST" action="{{ route('admin.scholarships.update', $scholarship) }}" class="space-y-8 animate-fade-in">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-8">
                {{-- Content Card --}}
                <div class="card-premium">
                    <div class="space-y-6">
                        <div>
                            <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Program Beasiswa</label>
                            <input type="text" name="title" id="title" value="{{ old('title', $scholarship->title) }}" 
                                   class="input-premium text-lg font-bold" required>
                            @error('title') <p class="text-rose-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div class="pt-4 border-t border-slate-100 dark:border-slate-800">
                            <label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Persyaratan & Detail Program</label>
                            <textarea name="content" id="content" class="hidden">{!! old('content', $scholarship->content) !!}</textarea>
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
                                    <input type="radio" name="is_published" value="1" class="sr-only peer" {{ old('is_published', $scholarship->is_published) ? 'checked' : '' }}>
                                    <div class="py-2 text-center rounded-xl peer-checked:bg-white dark:peer-checked:bg-slate-800 peer-checked:text-emerald-600 peer-checked:shadow-sm transition-all text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-widest">
                                        Live
                                    </div>
                                </label>
                                <label class="cursor-pointer">
                                    <input type="radio" name="is_published" value="0" class="sr-only peer" {{ !old('is_published', $scholarship->is_published) ? 'checked' : '' }}>
                                    <div class="py-2 text-center rounded-xl peer-checked:bg-white dark:peer-checked:bg-slate-800 peer-checked:text-amber-600 peer-checked:shadow-sm transition-all text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-widest">
                                        Draf
                                    </div>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label for="priority" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 text-center">Prioritas Tampilan</label>
                            <input type="number" name="priority" id="priority" value="{{ old('priority', $scholarship->priority ?? 1) }}" 
                                   class="input-premium py-2.5 text-center font-bold" min="1" max="100">
                        </div>

                        <div class="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                            <div>
                                <label for="published_at" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Mulai Publikasi</label>
                                <input type="text" name="published_at" id="published_at" value="{{ old('published_at', $scholarship->published_at ? $scholarship->published_at->format('Y-m-d H:i') : '') }}" class="datetimepicker input-premium py-2.5 text-xs font-semibold text-slate-600">
                            </div>
                            <div>
                                <label for="expires_at" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Berakhir Pada</label>
                                <input type="text" name="expires_at" id="expires_at" value="{{ old('expires_at', $scholarship->expires_at ? $scholarship->expires_at->format('Y-m-d H:i') : '') }}" class="datetimepicker input-premium py-2.5 text-xs font-semibold text-rose-500">
                            </div>
                        </div>
                    </div>
                </div>

                {{-- Status --}}
                <div class="card-premium">
                    <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-2 text-center">Informasi Update</p>
                    <div class="flex items-center justify-center gap-3">
                        <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                            {{ substr($scholarship->updated_at->diffForHumans(), 0, 1) }}
                        </div>
                        <p class="text-[10px] font-black text-slate-800 dark:text-white uppercase">{{ $scholarship->updated_at->diffForHumans() }}</p>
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
                uploader: { insertImageAsBase64URI: true }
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
