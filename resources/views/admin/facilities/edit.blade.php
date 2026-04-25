@extends('admin.layout')

@section('title', 'Edit Fasilitas - Politeknik Krakatau')
@section('page-title', 'Edit Fasilitas')

@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/40 rounded">Sarana</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Sunting Fasilitas</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">Sunting: {{ $facility->title }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.facilities.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="facilityForm"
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

    <form id="facilityForm" method="POST" action="{{ route('admin.facilities.update', $facility) }}" enctype="multipart/form-data" class="space-y-8">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Base Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Fasilitas</label>
                            <input type="text" name="title" id="title" value="{{ old('title', $facility->title) }}" 
                                   class="input-premium text-lg font-bold" required>
                        </div>
                        <div>
                            <label for="image" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Gambar Baru (Opsional)</label>
                            <input type="file" name="image" id="image" accept="image/*"
                                   class="input-premium text-xs">
                            @error('image') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>
                    </div>

                    <div class="mb-6">
                        <label for="description" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Deskripsi</label>
                        <textarea name="description" id="description" rows="4" class="input-premium" required>{{ old('description', $facility->description) }}</textarea>
                    </div>

                    <div>
                        <label for="features" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Fitur & Layanan</label>
                        <textarea name="features" id="features" rows="3" class="input-premium" placeholder="WiFi, AC, Kapasitas 50 Orang...">{{ old('features', $facility->features ? implode(', ', $facility->features) : '') }}</textarea>
                    </div>
                </div>

                {{-- Map & Visual Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="text-lg font-black text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                        <svg class="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        Pengaturan Peta & Visual
                    </h3>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div>
                            <label for="latitude" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Latitude</label>
                            <input type="text" name="latitude" id="latitude" value="{{ old('latitude', $facility->latitude) }}" class="input-premium" placeholder="-5.99xx">
                        </div>
                        <div>
                            <label for="longitude" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Longitude</label>
                            <input type="text" name="longitude" id="longitude" value="{{ old('longitude', $facility->longitude) }}" class="input-premium" placeholder="106.02xx">
                        </div>
                        <div>
                            <label for="location_name" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Lokasi</label>
                            <input type="text" name="location_name" id="location_name" value="{{ old('location_name', $facility->location_name) }}" class="input-premium" placeholder="Sayap Barat, Lt. 2">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <label for="icon" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Icon Class (FontAwesome)</label>
                            <input type="text" name="icon" id="icon" value="{{ old('icon', $facility->icon) }}" class="input-premium" placeholder="fas fa-university">
                        </div>
                        <div>
                            <label for="color" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Warna Utama</label>
                            <div class="flex gap-2">
                                <input type="color" name="color" id="color" value="{{ old('color', $facility->color ?? '#3b82f6') }}" class="h-12 w-12 rounded-lg border-2 border-slate-200 dark:border-slate-700 cursor-pointer">
                                <input type="text" value="{{ old('color', $facility->color ?? '#3b82f6') }}" class="input-premium flex-1 font-mono text-sm uppercase" readonly>
                            </div>
                        </div>
                        <div>
                            <label for="bg_color" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Warna Latar (Soft)</label>
                            <div class="flex gap-2">
                                <input type="color" name="bg_color" id="bg_color" value="{{ old('bg_color', $facility->bg_color ?? '#eff6ff') }}" class="h-12 w-12 rounded-lg border-2 border-slate-200 dark:border-slate-700 cursor-pointer">
                                <input type="text" value="{{ old('bg_color', $facility->bg_color ?? '#eff6ff') }}" class="input-premium flex-1 font-mono text-sm uppercase" readonly>
                            </div>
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
                                <span class="block font-semibold text-emerald-900 dark:text-emerald-400">Aktif</span>
                                <span class="text-xs text-emerald-600 italic">Terlihat oleh publik</span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', $facility->is_active) ? 'checked' : '' }}>
                                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>

                        <div>
                            <label for="sort_order" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Urutan Tampilan</label>
                            <input type="number" name="sort_order" id="sort_order" value="{{ old('sort_order', $facility->sort_order) }}" class="input-premium text-center">
                        </div>
                    </div>
                </div>

                {{-- Live Preview Mockup --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 text-center relative overflow-hidden h-64 flex flex-col items-center justify-center">
                    <div class="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-12 -mt-12 blur-2xl"></div>
                    <div id="preview-icon" class="w-20 h-20 rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center mb-4 overflow-hidden border-4 border-white dark:border-slate-700 shadow-xl transition-all duration-500">
                        @if($facility->image)
                            <img src="{{ asset('storage/' . $facility->image) }}" class="w-full h-full object-cover">
                        @else
                            <i class="{{ $facility->icon ?? 'fas fa-building' }} text-2xl text-slate-400"></i>
                        @endif
                    </div>
                    <h4 id="preview-title" class="font-black text-slate-800 dark:text-white text-lg truncate w-full px-4">{{ $facility->title }}</h4>
                    <p id="preview-loc" class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{{ $facility->location_name ?? 'Lokasi belum diatur' }}</p>
                    <div class="mt-4 flex gap-2">
                        <div id="color-dot" class="w-3 h-3 rounded-full" style="background: {{ $facility->color ?? '#3b82f6' }}"></div>
                        <div id="bg-dot" class="w-3 h-3 rounded-full" style="background: {{ $facility->bg_color ?? '#eff6ff' }}"></div>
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
        const imageInput = document.getElementById('image');
        const iconInput = document.getElementById('icon');
        const locInput = document.getElementById('location_name');
        const colorInput = document.getElementById('color');
        const bgColorInput = document.getElementById('bg_color');

        const previewTitle = document.getElementById('preview-title');
        const previewIcon = document.getElementById('preview-icon');
        const previewLoc = document.getElementById('preview-loc');
        const colorDot = document.getElementById('color-dot');
        const bgDot = document.getElementById('bg-dot');

        titleInput.addEventListener('input', (e) => previewTitle.textContent = e.target.value || 'Nama Fasilitas');
        locInput.addEventListener('input', (e) => previewLoc.textContent = e.target.value || 'Lokasi belum diatur');
        
        iconInput.addEventListener('input', (e) => {
            if (!imageInput.files[0]) {
                previewIcon.innerHTML = `<i class="${e.target.value || 'fas fa-building'} text-2xl text-slate-400"></i>`;
            }
        });

        colorInput.addEventListener('input', (e) => {
            colorDot.style.background = e.target.value;
            e.target.nextElementSibling.value = e.target.value;
        });

        bgColorInput.addEventListener('input', (e) => {
            bgDot.style.background = e.target.value;
            e.target.nextElementSibling.value = e.target.value;
        });

        imageInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewIcon.innerHTML = `<img src="${e.target.result}" class="w-full h-full object-cover rounded-xl">`;
                }
                reader.readAsDataURL(file);
            }
        });

        let formChanged = false;
        document.querySelector('form').addEventListener('input', () => formChanged = true);
        window.addEventListener('beforeunload', (e) => {
            if (formChanged) { e.preventDefault(); e.returnValue = ''; }
        });
        document.querySelector('form').addEventListener('submit', () => formChanged = false);
    });
</script>
@endpush
