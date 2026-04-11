@extends('admin.layout')

@section('title', 'Edit Halaman - Politeknik Krakatau')
@section('page-title', 'Halaman Statis')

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
    .jodit-toolbar__box {
        background-color: #f8fafc !important;
        border-bottom: 1px solid #e2e8f0 !important;
    }
    .dark .jodit-toolbar__box {
        background-color: #1e293b !important;
        border-bottom: 1px solid #334155 !important;
    }
</style>
@endprepend

@section('content')
<div class="max-w-6xl mx-auto pb-24">
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/40 rounded">Konten</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Sunting Halaman</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">Sunting: {{ $page->title }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ url($page->slug) }}" target="_blank" class="flex items-center px-4 py-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-xl transition-all font-bold text-sm group">
                <svg class="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                Pratinjau
            </a>

            <a href="{{ route('admin.pages.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="pageForm"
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

    <form id="pageForm" method="POST" action="{{ route('admin.pages.update', $page) }}" class="space-y-8 animate-fade-in">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-8">
                {{-- Content Card --}}
                <div class="card-premium">
                    <div class="space-y-6">
                        <div>
                            <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Judul Halaman</label>
                            <input type="text" name="title" id="title" value="{{ old('title', $page->title) }}" 
                                   class="input-premium text-lg font-bold" required>
                            @error('title') <p class="text-rose-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div class="space-y-2" x-data="{ showSlug: false }">
                            <div class="flex items-center justify-between">
                                <label for="slug" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">URL Permalink</label>
                                <button type="button" @click="showSlug = !showSlug" class="text-[10px] text-indigo-600 font-bold hover:underline">Ubah Manual</button>
                            </div>
                            <div class="relative group">
                                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <span class="text-slate-400 text-xs font-medium">poltekkrakatau.ac.id/</span>
                                </div>
                                <input type="text" name="slug" id="slug" value="{{ old('slug', $page->slug) }}" 
                                       :readonly="!showSlug"
                                       :class="!showSlug ? 'bg-slate-50 dark:bg-slate-900/50 cursor-not-allowed border-dashed' : ''"
                                       class="input-premium pl-[140px] text-xs font-semibold tracking-tight">
                            </div>
                            @error('slug') <p class="text-rose-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div class="pt-4 border-t border-slate-100 dark:border-slate-800">
                            <label class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Konten Halaman</label>
                            <textarea name="content" id="content" class="hidden">{!! old('content', $page->content) !!}</textarea>
                            @error('content') <p class="text-rose-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>
                    </div>
                </div>

                {{-- SEO Card --}}
                <div class="card-premium">
                    <div class="flex items-center gap-3 mb-8">
                        <div class="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center text-amber-600">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                        </div>
                        <div>
                            <h3 class="font-bold text-slate-800 dark:text-white">Optimasi SEO</h3>
                            <p class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Search Engine Optimization</p>
                        </div>
                    </div>

                    <div class="space-y-6">
                        <div>
                            <label for="meta_title" class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Meta Title</label>
                            <input type="text" name="meta_title" id="meta_title" value="{{ old('meta_title', $page->meta_title) }}" 
                                   class="input-premium py-2.5 text-sm" placeholder="Judul pencarian Google...">
                        </div>

                        <div>
                            <label for="meta_description" class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Meta Description</label>
                            <textarea name="meta_description" id="meta_description" rows="3" 
                                      class="input-premium text-sm leading-relaxed" placeholder="Deskripsi singkat untuk hasil pencarian (Max 160 karakter)">{{ old('meta_description', $page->meta_description) }}</textarea>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Sidebar --}}
            <div class="lg:col-span-4 space-y-8">
                {{-- Status & Visibility --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        Publikasi
                    </h3>
                    
                    <div class="space-y-6">
                        <div>
                            <label for="status" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 text-center">Status Halaman</label>
                            <select name="status" id="status" class="input-premium py-2.5 text-center font-bold">
                                <option value="draft" {{ old('status', $page->status) == 'draft' ? 'selected' : '' }}>Draf (Private)</option>
                                <option value="published" {{ old('status', $page->status) == 'published' ? 'selected' : '' }}>Publikasi (Live)</option>
                            </select>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 transition-colors">
                            <div class="flex items-center gap-3">
                                <div class="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
                                </div>
                                <div>
                                    <span class="block font-bold text-slate-700 dark:text-slate-200 text-xs">Jadikan Beranda</span>
                                </div>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_homepage" value="1" class="sr-only peer" {{ old('is_homepage', $page->is_homepage) ? 'checked' : '' }}>
                                <div class="w-10 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600 shadow-inner"></div>
                            </label>
                        </div>

                        <div>
                            <label for="sort_order" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 text-center">Urutan Tampilan</label>
                            <input type="number" name="sort_order" id="sort_order" value="{{ old('sort_order', $page->sort_order) }}" 
                                   class="input-premium py-2.5 text-center font-bold">
                        </div>
                    </div>
                </div>

                {{-- Visual Elements --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6">Elemen Visual</h3>
                    <div class="space-y-4">
                        <div>
                            <label for="featured_image" class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">URL Gambar / Icon</label>
                            <input type="text" name="featured_image" id="featured_image" value="{{ old('featured_image', $page->featured_image) }}" 
                                   class="input-premium py-2 text-xs italic" placeholder="https://path-ke-gambar.jpg">
                        </div>
                        @if($page->featured_image)
                            <div class="relative group aspect-video rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-inner bg-slate-50 dark:bg-slate-900">
                                <img src="{{ $page->featured_image }}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.src='https://placehold.co/600x400?text=Invalid+Image+URL'">
                                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                            </div>
                        @endif
                        <div class="p-4 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
                            <p class="text-[10px] text-indigo-600 dark:text-indigo-400 leading-relaxed italic font-medium">
                                "Gambar ini akan muncul sebagai pratinjau saat halaman dibagikan atau digunakan di bagian tertentu."
                            </p>
                        </div>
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
        // Jodit Initialization
        if (typeof Jodit !== 'undefined') {
            const editor = new Jodit('#content', {
                height: 500,
                language: 'id',
                theme: document.body.classList.contains('dark') ? 'dark' : 'default',
                buttons: ['bold', 'italic', 'underline', 'strikethrough', '|', 'font', 'fontsize', 'brush', 'paragraph', '|', 'ul', 'ol', '|', 'align', '|', 'link', 'image', 'table', '|', 'undo', 'redo', '|', 'source', 'fullsize'],
                uploader: { insertImageAsBase64URI: true },
                placeholder: 'Mulai menulis konten...'
            });
        }

        // Auto Slug (Only if explicitly enabled or new)
        const titleInput = document.getElementById('title');
        const slugInput = document.getElementById('slug');
        if (titleInput && slugInput) {
            titleInput.addEventListener('input', function() {
                if (slugInput.readOnly) {
                    const slug = this.value.toLowerCase()
                                    .replace(/[^a-z0-9\s-]/g, '')
                                    .replace(/\s+/g, '-')
                                    .replace(/-+/g, '-')
                                    .trim('-');
                    slugInput.value = slug;
                }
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
