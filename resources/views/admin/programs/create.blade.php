@extends('admin.layout')

@section('title', 'Tambah Program Studi - Politeknik Krakatau')
@section('page-title', 'Tambah Program Studi Baru')



@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Header Section --}}
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Akademik</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Tambah Program Studi</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Tambah Program Studi Baru</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.programs.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="programForm"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Simpan Program
                </span>
            </button>
        </div>
    </div>

    <form id="programForm" method="POST" action="{{ route('admin.programs.store') }}" enctype="multipart/form-data" class="space-y-8">
        @csrf

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Info Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Base Information Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div class="md:col-span-2">
                            <label for="name" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Program Studi</label>
                            <input type="text" name="name" id="name" value="{{ old('name') }}" 
                                   class="input-premium text-lg font-bold" 
                                   placeholder="Contoh: Teknik Informatika" required>
                            @error('name') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div>
                            <label for="slug" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Slug URL</label>
                            <input type="text" name="slug" id="slug" value="{{ old('slug') }}" 
                                   class="input-premium text-sm bg-slate-50 dark:bg-slate-900" 
                                   placeholder="teknik-informatika" required>
                            @error('slug') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div>
                            <label for="degree" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Gelar / Jenjang</label>
                            <select name="degree" id="degree" class="input-premium" required>
                                <option value="">Pilih Jenjang</option>
                                <option value="D3" {{ old('degree') == 'D3' ? 'selected' : '' }}>D3 (Diploma 3)</option>
                                <option value="D4" {{ old('degree') == 'D4' ? 'selected' : '' }}>D4 (Diploma 4)</option>
                                <option value="S1" {{ old('degree') == 'S1' ? 'selected' : '' }}>S1 (Sarjana)</option>
                            </select>
                            @error('degree') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>
                    </div>

                    <div>
                        <label for="description" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Deskripsi Program Studi</label>
                        <textarea name="description" id="description" rows="5" 
                                  class="input-premium" 
                                  placeholder="Jelaskan visi dan fokus pengajaran prodi ini..." required>{{ old('description') }}</textarea>
                        @error('description') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>
                </div>

                {{-- Academic Details Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="flex items-center mb-6">
                        <div class="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mr-3 text-indigo-600">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
                        </div>
                        <h3 class="text-xl font-bold text-slate-800 dark:text-white">Detail Akademik</h3>
                    </div>

                    <div class="space-y-6">
                        <div>
                            <label for="curriculum" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Fokus Kurikulum</label>
                            <textarea name="curriculum" id="curriculum" rows="3" 
                                      class="input-premium" 
                                      placeholder="Contoh: Web Dev, Mobile App, Cloud Computing (Pisahkan dengan koma)">{{ old('curriculum') }}</textarea>
                            <p class="text-xs text-slate-400 mt-2 italic">* Pisahkan mata kuliah unggulan dengan tanda koma (,)</p>
                        </div>

                        <div>
                            <label for="career_prospects" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Prospek Karir Lulusan</label>
                            <textarea name="career_prospects" id="career_prospects" rows="3" 
                                      class="input-premium" 
                                      placeholder="Contoh: Software Engineer, System Analyst, Entrepreneur">{{ old('career_prospects') }}</textarea>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Sidebar Column --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Status Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6">Status Keaktifan</h3>
                    
                    <div class="space-y-6">
                        <div class="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                            <div>
                                <span class="block font-semibold text-emerald-900 dark:text-emerald-400">Aktif</span>
                                <span class="text-xs text-emerald-600">Terlihat di Website</span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', true) ? 'checked' : '' }}>
                                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>

                        <div>
                            <label for="duration_years" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Durasi Studi (Tahun)</label>
                            <div class="flex items-center gap-3">
                                <input type="number" name="duration_years" id="duration_years" value="{{ old('duration_years', 4) }}" 
                                       class="input-premium text-center w-24">
                                <span class="text-slate-500 font-medium">Tahun Akademik</span>
                            </div>
                        </div>
                    </div>
                </div>

                {{-- Hero Image Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-4">Gambar Sampul</h3>
                    
                    <div x-data="{ photoPreview: null }" class="space-y-4">
                        <input type="file" name="image" id="image" class="hidden" x-ref="photo"
                               @change="
                                    const reader = new FileReader();
                                    reader.onload = (e) => { photoPreview = e.target.result; };
                                    reader.readAsDataURL($event.target.files[0]);
                               ">
                        
                        <div class="relative group">
                            <div x-show="!photoPreview" @click="$refs.photo.click()" 
                                 class="aspect-[4/3] w-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 bg-slate-50 dark:bg-slate-900/30 transition-all">
                                <svg class="w-10 h-10 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Klik Unggah</span>
                            </div>

                            <div x-show="photoPreview" class="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 relative">
                                <img :src="photoPreview" class="w-full h-full object-cover">
                                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button type="button" @click="$refs.photo.click()" class="bg-white text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">Ganti</button>
                                </div>
                            </div>
                        </div>
                        <p class="text-[10px] text-slate-400 text-center">Rasio 4:3 direkomendasikan</p>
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
        const nameInput = document.getElementById('name');
        const slugInput = document.getElementById('slug');

        // Auto-slug generation
        nameInput.addEventListener('input', function() {
            const name = this.value;
            const slug = name.toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .trim('-');
            slugInput.value = slug;
        });

        // Form change protection
        let formChanged = false;
        const form = document.querySelector('form');
        form.addEventListener('input', () => formChanged = true);
        window.addEventListener('beforeunload', (e) => {
            if (formChanged) {
                e.preventDefault();
                e.returnValue = '';
            }
        });
        form.addEventListener('submit', () => formChanged = false);
    });
</script>
@endpush
