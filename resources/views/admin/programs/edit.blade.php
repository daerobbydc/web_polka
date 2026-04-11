@extends('admin.layout')

@section('title', 'Edit Program Studi - Politeknik Krakatau')
@section('page-title', 'Edit Program Studi')

@push('styles')
    .gallery-item:hover .gallery-overlay {
        opacity: 1;
    }
@endpush

@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Header Section --}}
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Akademik</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Edit Program</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Sunting: {{ $program->name }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.programs.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="main-form"
                class="relative px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl transition-all shadow-xl shadow-indigo-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Perbarui Program
                </span>
            </button>
        </div>
    </div>

    <form id="main-form" method="POST" action="{{ route('admin.programs.update', $program) }}" enctype="multipart/form-data" class="space-y-12">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Base Info --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div class="md:col-span-2">
                            <label for="name" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Program Studi</label>
                            <input type="text" name="name" id="name" value="{{ old('name', $program->name) }}" 
                                   class="input-premium text-lg font-bold" required>
                            @error('name') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div>
                            <label for="slug" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Slug URL</label>
                            <input type="text" name="slug" id="slug" value="{{ old('slug', $program->slug) }}" 
                                   class="input-premium text-sm bg-slate-50 dark:bg-slate-900" required>
                            @error('slug') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div>
                            <label for="degree" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Gelar / Jenjang</label>
                            <select name="degree" id="degree" class="input-premium" required>
                                <option value="D3" {{ old('degree', $program->degree) == 'D3' ? 'selected' : '' }}>D3 (Diploma 3)</option>
                                <option value="D4" {{ old('degree', $program->degree) == 'D4' ? 'selected' : '' }}>D4 (Diploma 4)</option>
                                <option value="S1" {{ old('degree', $program->degree) == 'S1' ? 'selected' : '' }}>S1 (Sarjana)</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label for="description" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Deskripsi</label>
                        <textarea name="description" id="description" rows="5" class="input-premium" required>{{ old('description', $program->description) }}</textarea>
                    </div>
                </div>

                {{-- Curriculum & Career --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="space-y-6">
                        <div>
                            <label for="curriculum" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Fokus Kurikulum</label>
                            <textarea name="curriculum" id="curriculum" rows="3" class="input-premium" placeholder="Pisahkan dengan koma...">{{ old('curriculum', $program->curriculum) }}</textarea>
                        </div>

                        <div>
                            <label for="career_prospects" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Prospek Karir</label>
                            <textarea name="career_prospects" id="career_prospects" rows="3" class="input-premium" placeholder="Pisahkan dengan koma...">{{ old('career_prospects', $program->career_prospects) }}</textarea>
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
                        <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                            <div>
                                <span class="block font-semibold text-slate-700 dark:text-slate-200">Status</span>
                                <span class="text-xs {{ $program->is_active ? 'text-emerald-500' : 'text-slate-400' }} font-bold uppercase tracking-tighter">
                                    {{ $program->is_active ? 'Aktif' : 'Non-Aktif' }}
                                </span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', $program->is_active) ? 'checked' : '' }}>
                                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                        </div>

                        <div>
                            <label for="duration_years" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Durasi (Tahun)</label>
                            <input type="number" name="duration_years" id="duration_years" value="{{ old('duration_years', $program->duration_years) }}" 
                                   class="input-premium text-center">
                        </div>
                    </div>
                </div>

                {{-- Hero Image --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-4">Gambar Utama</h3>
                    
                    <div x-data="{ photoPreview: '{{ $program->image ? asset('storage/' . $program->image) : '' }}' }" class="space-y-4">
                        <input type="file" name="image" id="image" class="hidden" x-ref="photo"
                               @change="
                                    const reader = new FileReader();
                                    reader.onload = (e) => { photoPreview = e.target.result; };
                                    reader.readAsDataURL($event.target.files[0]);
                               ">
                        
                        <div class="relative group">
                            <div x-show="!photoPreview" @click="$refs.photo.click()" 
                                 class="aspect-[4/3] w-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all">
                                <svg class="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                            </div>

                            <div x-show="photoPreview" class="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 relative">
                                <img :src="photoPreview" class="w-full h-full object-cover">
                                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button type="button" @click="$refs.photo.click()" class="bg-white text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">Ubah</button>
                                </div>
                            </div>
                        </div>
                        @error('image') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>
                </div>
            </div>
        </div>
    </form>

    {{-- Gallery Management --}}
    <div class="bg-white dark:bg-slate-800 rounded-[3rem] p-10 shadow-xl border border-slate-200 dark:border-slate-700 transition-all duration-500 mt-12 mb-12">
        <div class="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div class="relative">
                <h3 class="text-3xl font-black text-slate-800 dark:text-white flex items-center">
                    <span class="w-1.5 h-8 bg-blue-600 rounded-full mr-4"></span>
                    Galeri Kegiatan
                </h3>
                <p class="text-slate-400 font-medium ml-6 mt-1 tracking-tight">Kelola dokumentasi foto dan video untuk program studi ini</p>
            </div>
            <div class="px-5 py-2 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-500">
                <span class="text-blue-600 mr-1">{{ $program->galleries->count() }}</span> Item Tersimpan
            </div>
        </div>

        {{-- Gallery Upload Area --}}
        <div class="mb-12">
            <div class="p-1.5 bg-slate-100 dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-200 dark:border-slate-700">
                <form action="{{ route('admin.programs.gallery.store', $program) }}" method="POST" enctype="multipart/form-data" class="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
                    @csrf
                    <div class="flex-grow flex items-center gap-4 bg-white dark:bg-slate-800 px-6 py-4 rounded-[2rem] border border-slate-200/50 dark:border-slate-700/50 shadow-sm relative overflow-hidden group">
                        <div class="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                        </div>
                        <div class="flex-grow">
                            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Unggah Media Baru</label>
                            <input type="file" name="files[]" multiple accept="image/*,video/*" required class="w-full text-sm font-bold text-slate-700 dark:text-slate-200 file:hidden cursor-pointer hover:text-blue-600 transition-colors">
                        </div>
                    </div>
                    <button type="submit" class="lg:shrink-0 bg-blue-600 hover:bg-blue-700 text-white font-black px-12 py-5 rounded-[2rem] transition-all transform active:scale-95 shadow-xl shadow-blue-500/20 text-sm uppercase tracking-widest border-b-4 border-blue-800">
                        Simpan ke Galeri
                    </button>
                </form>
            </div>
        </div>

        {{-- Gallery Grid --}}
        @if($program->galleries->count() > 0)
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                @foreach($program->galleries as $item)
                    <div class="gallery-item group relative aspect-[4/5] sm:aspect-square rounded-xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-500">
                        @if($item->type == 'image')
                            <img src="{{ $item->file_url }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                        @else
                            <div class="w-full h-full bg-slate-900 flex items-center justify-center">
                                <video src="{{ $item->file_url }}" class="w-full h-full object-cover opacity-60"></video>
                                <div class="absolute inset-0 flex items-center justify-center">
                                    <div class="w-14 h-14 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 text-white">
                                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7 6v12l10-6z"/></svg>
                                    </div>
                                </div>
                            </div>
                        @endif

                        <div class="gallery-overlay absolute inset-0 bg-gradient-to-t from-slate-900/90 tracking-widest opacity-0 transition-opacity p-6 flex flex-col justify-end">
                            <form action="{{ route('admin.programs.gallery.destroy', $item) }}" method="POST" onsubmit="return confirm('Hapus media ini?')">
                                @csrf @method('DELETE')
                                <button type="submit" class="w-full py-3 bg-red-500 hover:bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg transition-all">
                                    Hapus Media
                                </button>
                            </form>
                        </div>
                    </div>
                @endforeach
            </div>
        @endif
    </div>


</div>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const nameInput = document.getElementById('name');
        const slugInput = document.getElementById('slug');

        nameInput.addEventListener('input', function() {
            const name = this.value;
            const slug = name.toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .trim('-');
            slugInput.value = slug;
        });

        // Prevention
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
