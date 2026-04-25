@extends('admin.layout')

@section('title', 'Tambah Layanan - Politeknik Krakatau')
@section('page-title', 'Tambah Layanan Baru')

@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Header --}}
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Layanan</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Tambah Baru</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Tambah Layanan Kampus</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.services.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="serviceForm"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Simpan Layanan
                </span>
            </button>
        </div>
    </div>

    <form id="serviceForm" method="POST" action="{{ route('admin.services.store') }}" enctype="multipart/form-data" class="space-y-8" x-data="{ 
        title: '',
        imageUrl: ''
    }">
        @csrf

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Detail Layanan --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="mb-6">
                        <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Layanan</label>
                        <input type="text" name="title" id="title" x-model="title" 
                               class="input-premium text-lg font-bold" 
                               placeholder="Contoh: Sistem Informasi Akademik" required>
                        @error('title') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label for="href" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">URL / Link Tujuan</label>
                            <input type="url" name="href" id="href" value="{{ old('href') }}" 
                                   class="input-premium" placeholder="https://sia.poltekkrakatau.ac.id">
                        </div>
                        <div>
                            <label for="image" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Gambar Layanan</label>
                            <input type="file" name="image" id="image" accept="image/*"
                                   @change="const file = $event.target.files[0]; if(file) { const reader = new FileReader(); reader.onload = (e) => imageUrl = e.target.result; reader.readAsDataURL(file); }"
                                   class="input-premium text-xs" required>
                            @error('image') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>
                    </div>

                    <div>
                        <label for="description" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Keterangan Singkat</label>
                        <textarea name="description" id="description" rows="3" 
                                  class="input-premium leading-relaxed" placeholder="Jelaskan kegunaan layanan ini...">{{ old('description') }}</textarea>
                    </div>
                </div>

                {{-- Mockup Preview --}}
                <div class="bg-slate-100 dark:bg-slate-900/40 rounded-xl p-10 border border-slate-200 border-dashed dark:border-slate-700 flex flex-col items-center">
                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Preview Kartu Layanan</span>
                    
                    <div class="w-64 p-6 rounded-xl shadow-xl transition-all duration-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 shadow-sm overflow-hidden bg-slate-100 dark:bg-slate-900">
                            <template x-if="imageUrl">
                                <img :src="imageUrl" class="w-full h-full object-cover">
                            </template>
                            <template x-if="!imageUrl">
                                <svg class="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </template>
                        </div>
                        <h4 class="font-bold text-slate-800 dark:text-white mb-1" x-text="title || 'Judul Layanan'"></h4>
                        <p class="text-xs text-slate-600 line-clamp-2">Deskripsi layanan akan muncul di sini untuk memberikan informasi ringkas.</p>
                    </div>
                </div>
            </div>

            {{-- Sidebar --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Status Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 text-center">
                    <label for="sort_order" class="block text-xs font-bold text-slate-400 uppercase mb-2">Urutan Tampil</label>
                    <input type="number" name="sort_order" id="sort_order" value="0" class="input-premium text-center font-bold mb-4">
                    
                    <div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-xl">
                        <span class="text-xs font-bold text-slate-500">Status Aktif</span>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" name="is_active" value="1" class="sr-only peer" checked>
                            <div class="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    </form>
</div>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', () => {
        let formChanged = false;
        document.querySelector('form').addEventListener('input', () => formChanged = true);
        window.addEventListener('beforeunload', (e) => {
            if (formChanged) { e.preventDefault(); e.returnValue = ''; }
        });
        document.querySelector('form').addEventListener('submit', () => formChanged = false);
    });
</script>
@endpush
