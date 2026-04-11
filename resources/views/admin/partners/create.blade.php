@extends('admin.layout')

@section('title', 'Tambah Partner - Politeknik Krakatau')
@section('page-title', 'Tambah Partner Baru')



@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Header --}}
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Relasi</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Tambah Partner</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Tambah Partner Institusi</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.partners.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="partnerForm"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Simpan Partner
                </span>
            </button>
        </div>
    </div>

    <form id="partnerForm" method="POST" action="{{ route('admin.partners.store') }}" enctype="multipart/form-data" class="space-y-8">
        @csrf

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Data Perusahaan --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="mb-6">
                        <label for="name" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Partner / Perusahaan</label>
                        <input type="text" name="name" id="name" value="{{ old('name') }}" 
                               class="input-premium text-lg font-bold" 
                               placeholder="Contoh: PT. Krakatau Steel" required>
                        @error('name') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>

                    <div class="mb-6">
                        <label for="website" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Website Resmi (URL)</label>
                        <div class="relative">
                            <input type="url" name="website" id="website" value="{{ old('website') }}" 
                                   class="input-premium pl-4" placeholder="https://www.example.com">
                        </div>
                    </div>

                    <div>
                        <label for="description" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Deskripsi Kerjasama</label>
                        <textarea name="description" id="description" rows="4" 
                                  class="input-premium" placeholder="Jelaskan bentuk kerjasama atau profil singkat partner...">{{ old('description') }}</textarea>
                    </div>
                </div>
            </div>

            {{-- Sidebar --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Logo --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-4">Logo Partner</h3>
                    
                    <div x-data="{ photoPreview: null }" class="space-y-4">
                        <input type="file" name="logo" id="logo" class="hidden" x-ref="logo" required
                               @change="
                                    const reader = new FileReader();
                                    reader.onload = (e) => { photoPreview = e.target.result; };
                                    reader.readAsDataURL($event.target.files[0]);
                               ">
                        
                        <div class="relative w-full aspect-video group">
                            <div x-show="!photoPreview" @click="$refs.logo.click()" 
                                 class="w-full h-full rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-all">
                                <svg class="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Unggah Logo</span>
                            </div>

                            <div x-show="photoPreview" class="w-full h-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 relative">
                                <img :src="photoPreview" class="w-full h-full object-contain">
                                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button type="button" @click="$refs.logo.click()" class="bg-white text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">Ubah</button>
                                </div>
                            </div>
                        </div>
                        <p class="text-[10px] text-slate-400 text-center italic">Saran: Background transparan (PNG/SVG)</p>
                    </div>
                </div>

                {{-- Order --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="space-y-6">
                        <div>
                            <label for="sort_order" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Urutan Tampilan</label>
                            <input type="number" name="sort_order" id="sort_order" value="{{ old('sort_order', 0) }}" 
                                   class="input-premium text-center font-bold">
                        </div>

                        <div class="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                            <div>
                                <span class="block font-semibold text-emerald-900 dark:text-emerald-400 text-sm">Status</span>
                                <span class="text-[10px] text-emerald-600 font-bold">AKTIF</span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" class="sr-only peer" checked>
                                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>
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
