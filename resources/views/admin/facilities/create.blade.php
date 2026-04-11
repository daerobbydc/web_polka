@extends('admin.layout')

@section('title', 'Tambah Fasilitas - Politeknik Krakatau')
@section('page-title', 'Tambah Fasilitas Baru')



@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/40 rounded">Sarana</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Tambah Fasilitas</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">Tambah Fasilitas</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.facilities.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="facilityForm"
                class="relative px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Simpan Fasilitas
                </span>
            </button>
        </div>
    </div>

    <form id="facilityForm" method="POST" action="{{ route('admin.facilities.store') }}" class="space-y-8">
        @csrf

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Info --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Base Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <div class="md:col-span-3">
                            <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Fasilitas</label>
                            <input type="text" name="title" id="title" value="{{ old('title') }}" 
                                   class="input-premium text-lg font-bold" 
                                   placeholder="Contoh: Perpustakaan Digital" required>
                            @error('title') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div>
                            <label for="icon" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Icon Emoji</label>
                            <input type="text" name="icon" id="icon" value="{{ old('icon', '🏢') }}" 
                                   class="input-premium text-center text-2xl" 
                                   maxlength="5" required>
                        </div>
                    </div>

                    <div class="mb-6">
                        <label for="description" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Deskripsi Lengkap</label>
                        <textarea name="description" id="description" rows="4" 
                                  class="input-premium" 
                                  placeholder="Jelaskan detail dan peruntukan fasilitas ini..." required>{{ old('description') }}</textarea>
                        @error('description') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>

                    <div>
                        <label for="features" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Fitur & Layanan</label>
                        <textarea name="features" id="features" rows="3" 
                                  class="input-premium" 
                                  placeholder="WiFi, AC, Kapasitas 50 Orang, dsb (Pisahkan dengan koma)">{{ old('features') }}</textarea>
                        <p class="text-[10px] text-slate-400 dark:text-slate-500 mt-2 italic font-bold uppercase tracking-wider">Gunakan tanda koma (,) sebagai pembatas fitur</p>
                    </div>
                </div>

                {{-- Visual Styling Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-6 h-6 mr-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.172-1.172a4 4 0 115.656 5.656l-1.172 1.172m-3.536-3.536l-1.172-1.172m3.536 3.536l1.172 1.172m-3.536-3.536l1.172 1.172"/></svg>
                        Tema & Warna Visual
                    </h3>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label for="color" class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Warna Aksen (Gradient)</label>
                            <select name="color" id="color" class="input-premium" required>
                                <option value="from-blue-500 to-blue-600">Biru (Default)</option>
                                <option value="from-emerald-500 to-emerald-600">Emerald</option>
                                <option value="from-purple-500 to-purple-600">Purple</option>
                                <option value="from-rose-500 to-rose-600">Rose</option>
                                <option value="from-amber-500 to-orange-600">Amber</option>
                                <option value="from-indigo-500 to-indigo-600">Indigo</option>
                            </select>
                        </div>
                        <div>
                            <label for="bg_color" class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Warna Latar (Soft)</label>
                            <select name="bg_color" id="bg_color" class="input-premium" required>
                                <option value="from-blue-50 to-blue-100">Biru Muda</option>
                                <option value="from-emerald-50 to-emerald-100">Emerald Muda</option>
                                <option value="from-purple-50 to-purple-100">Purple Muda</option>
                                <option value="from-rose-50 to-rose-100">Rose Muda</option>
                                <option value="from-amber-50 to-orange-100">Amber Muda</option>
                                <option value="from-indigo-50 to-indigo-100">Indigo Muda</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Sidebar --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Status --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6">Administrasi</h3>
                    
                    <div class="space-y-6">
                        <div class="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                            <div>
                                <span class="block font-semibold text-emerald-900 dark:text-emerald-400">Status</span>
                                <span class="text-xs text-emerald-600">Terbitkan Sekarang</span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', true) ? 'checked' : '' }}>
                                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>

                        <div>
                            <label for="sort_order" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Urutan Tampilan</label>
                            <input type="number" name="sort_order" id="sort_order" value="{{ old('sort_order', 0) }}" 
                                   class="input-premium text-center">
                        </div>
                    </div>
                </div>

                {{-- Preview Card Mockup --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden relative">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                    <h3 class="font-bold text-slate-800 dark:text-white mb-4 relative">Live Preview</h3>
                    
                    <div class="p-6 rounded-[2rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 h-40 flex flex-col items-center justify-center text-center">
                        <div id="preview-icon" class="text-4xl mb-3">🏢</div>
                        <h4 id="preview-title" class="font-black text-slate-800 dark:text-white truncate w-full">Nama Fasilitas</h4>
                        <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Status: Aktif</p>
                    </div>
                </div>
            </div>
        </div>


    </form>
</div>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const titleInput = document.getElementById('title');
        const iconInput = document.getElementById('icon');
        const previewTitle = document.getElementById('preview-title');
        const previewIcon = document.getElementById('preview-icon');

        titleInput.addEventListener('input', (e) => {
            previewTitle.textContent = e.target.value || 'Nama Fasilitas';
        });

        iconInput.addEventListener('input', (e) => {
            previewIcon.textContent = e.target.value || '🏢';
        });

        // Prevention
        let formChanged = false;
        document.querySelector('form').addEventListener('input', () => formChanged = true);
        window.addEventListener('beforeunload', (e) => {
            if (formChanged) { e.preventDefault(); e.returnValue = ''; }
        });
        document.querySelector('form').addEventListener('submit', () => formChanged = false);
    });
</script>
@endpush
