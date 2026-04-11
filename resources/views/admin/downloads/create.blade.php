@extends('admin.layout')

@section('title', 'Tambah File - Politeknik Krakatau')
@section('page-title', 'Tambah File Baru')

@push('styles')
@endpush

@section('content')
<div class="max-w-4xl mx-auto pb-20">
    {{-- Breadcrumb & Back --}}
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Downloads</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Tambah File</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">Unggah Dokumen</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.downloads.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="downloadForm"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Simpan & Unggah
                </span>
            </button>
        </div>
    </div>

    <form id="downloadForm" method="POST" action="{{ route('admin.downloads.store') }}" enctype="multipart/form-data" class="space-y-8">
        @csrf

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Content Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Basic Info Card --}}
                <div class="card-premium">
                    <div class="space-y-6">
                        <div>
                            <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Judul File / Dokumen</label>
                            <input type="text" name="title" id="title" value="{{ old('title') }}" 
                                   class="input-premium" 
                                   placeholder="Contoh: Brosur Pendaftaran Mahasiswa Baru 2026" required>
                            @error('title') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div>
                            <label for="description" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Deskripsi Singkat</label>
                            <textarea name="description" id="description" rows="3" 
                                      class="input-premium resize-none" 
                                      placeholder="Berikan penjelasan singkat mengenai isi file ini...">{{ old('description') }}</textarea>
                            @error('description') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>
                    </div>
                </div>

                {{-- File Upload Card --}}
                <div class="card-premium">
                    <div class="flex items-center mb-6">
                        <div class="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3 text-blue-600">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
                        </div>
                        <h3 class="font-bold text-slate-800 dark:text-white text-lg">Unggah File</h3>
                    </div>

                    <div x-data="{ fileName: null }" class="space-y-4">
                        <input type="file" name="file" id="file" class="hidden" x-ref="fileInput"
                               @change="fileName = $event.target.files[0].name" required>
                        
                        <div @click="$refs.fileInput.click()" 
                             class="w-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-all text-center">
                            <div class="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-slate-400 group-hover:text-blue-500 transition-colors">
                                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                            </div>
                            <template x-if="!fileName">
                                <div>
                                    <p class="text-sm font-bold text-slate-700 dark:text-white mb-1">Klik untuk memilih file</p>
                                    <p class="text-xs text-slate-400">PDF, DOCX, XLSX, atau ZIP (Maks. 10MB)</p>
                                </div>
                            </template>
                            <template x-if="fileName">
                                <div class="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-100 dark:border-blue-800">
                                    <svg class="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
                                    <span class="text-sm font-bold text-blue-700 dark:text-blue-400" x-text="fileName"></span>
                                </div>
                            </template>
                        </div>
                        @error('file') <p class="text-red-500 text-xs mt-2 text-center">{{ $message }}</p> @enderror
                    </div>
                </div>
            </div>

            {{-- Sidebar Column --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Category Card --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>
                        Kategori & Label
                    </h3>
                    
                    <div>
                        <label for="category" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Kategori File</label>
                        <input type="text" name="category" id="category" value="{{ old('category') }}" 
                               class="input-premium py-2" 
                               placeholder="Contoh: Akademik" required>
                        @error('category') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>
                </div>

                {{-- Status Card --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        Status Publikasi
                    </h3>
                    
                    <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div>
                            <span class="block font-semibold text-slate-700 dark:text-slate-200">Aktif</span>
                            <span class="text-xs text-slate-500 italic">Muncul di halaman depan</span>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', true) ? 'checked' : '' }}>
                            <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                </div>
            </div>
        </div>


    </form>
</div>
@endsection

