@extends('admin.layout')

@section('title', 'Edit Partner - Politeknik Krakatau')
@section('page-title', 'Edit Partner')

@push('styles')
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.css">
    <style>
        #cropperModal {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 50;
            background: rgba(15, 23, 42, 0.8);
            backdrop-filter: blur(8px);
            align-items: center;
            justify-content: center;
            padding: 1rem;
        }
    </style>
 @endpush

@section('content')
    <div class="max-w-6xl mx-auto pb-20">
        {{-- Sticky Top Header --}}
        <div class="sticky-header flex items-center justify-between" id="topHeader">
            <div>
                <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                    <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Relasi</span>
                    <span class="text-slate-300">/</span>
                    <span class="text-slate-400">Sunting Partner</span>
                </div>
                <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Sunting: {{ $partner->name }}</h2>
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
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Simpan Perubahan
                    </span>
                </button>
            </div>
        </div>

        <form id="partnerForm" method="POST" action="{{ route('admin.partners.update', $partner) }}" enctype="multipart/form-data"
            class="space-y-8">
            @csrf
            @method('PUT')

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {{-- Main Column --}}
                <div class="lg:col-span-8 space-y-6">
                    {{-- Data Card --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="mb-6">
                            <label for="name"
                                class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama
                                Partner</label>
                            <input type="text" name="name" id="name" value="{{ old('name', $partner->name) }}"
                                class="input-premium text-lg font-bold" required>
                        </div>

                        <div class="mb-6">
                            <label for="website"
                                class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Alamat
                                Website</label>
                            <input type="url" name="website" id="website" value="{{ old('website', $partner->website) }}"
                                class="input-premium" placeholder="https://...">
                        </div>

                        <div>
                            <label for="description"
                                class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Deskripsi</label>
                            <textarea name="description" id="description" rows="4"
                                class="input-premium">{{ old('description', $partner->description) }}</textarea>
                        </div>
                    </div>
                </div>

                {{-- Sidebar --}}
                <div class="lg:col-span-4 space-y-6">
                    {{-- Logo Management --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <h3 class="font-bold text-slate-800 dark:text-white mb-4">Logo Partner</h3>

                        <div id="logo-uploader-container" class="space-y-4">
                            <input type="file" name="logo_input" id="logo_input" class="hidden" accept="image/*">
                            <input type="hidden" name="cropped_image" id="cropped_image">

                            <div class="relative w-full aspect-video group">
                                <div id="preview-wrapper"
                                    class="w-full h-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 relative flex items-center justify-center">
                                    <img id="logo-preview" 
                                        src="{{ $partner->logo ? asset('storage/' . $partner->logo) : 'https://placehold.co/400x200?text=No+Logo' }}" 
                                        class="w-full h-full object-contain">
                                    
                                    <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                        <button type="button" onclick="document.getElementById('logo_input').click()"
                                            class="bg-white text-slate-800 px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-black/20 transform hover:scale-105 transition-all">
                                            Ubah Logo
                                        </button>
                                    {{-- Re-crop removed by user request --}}
                                    </div>
                                </div>
                            </div>
                            <p class="text-[10px] text-slate-400 text-center italic leading-relaxed font-medium">Klik "Ubah Logo" untuk mengganti gambar.</p>
                        </div>
                    </div>

                    {{-- Status & Order --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="space-y-6">
                            <div>
                                <label for="sort_order"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Urutan
                                    Tampilan</label>
                                <input type="number" name="sort_order" id="sort_order"
                                    value="{{ old('sort_order', $partner->sort_order) }}"
                                    class="input-premium text-center font-bold">
                            </div>

                            <div
                                class="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                                <div>
                                    <span
                                        class="block font-semibold text-emerald-900 dark:text-emerald-400 text-sm">Status</span>
                                    <span class="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">
                                        {{ $partner->is_active ? 'AKTIF' : 'NON-AKTIF' }}
                                    </span>
                                </div>
                                <label class="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', $partner->is_active) ? 'checked' : '' }}>
                                    <div
                                        class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500">
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Footer Removed --}}

        </form>
    </div>

    {{-- Cropper Modal --}}
    <div id="cropperModal">
        <div class="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
            <div class="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/50">
                <h3 class="text-xl font-bold text-slate-800 dark:text-white">Sesuaikan Posisi Logo</h3>
                <button type="button" onclick="closeCropper()" class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>
            
            <div class="p-8">
                <div class="aspect-video w-full bg-slate-100 dark:bg-slate-900 rounded-2xl overflow-hidden relative" style="max-height: 480px;">
                    <img id="cropperImage" class="max-w-full">
                </div>
                
                <div class="flex items-center gap-4 mt-8">
                    <div class="flex-grow flex items-center gap-2">
                        <button type="button" onclick="cropper.rotate(-90)" class="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl hover:bg-slate-200 transition-all">
                            <svg class="w-5 h-5 text-slate-700 dark:text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                        </button>
                        <button type="button" onclick="cropper.rotate(90)" class="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl hover:bg-slate-200 transition-all">
                            <svg class="w-5 h-5 text-slate-700 dark:text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 4v5h-.582m-15.356 2A8.001 8.001 0 0019.418 9m0 0H15m-11 11v-5h.581m0 0a8.003 8.003 0 0115.357-2m-15.357 2H9"/></svg>
                        </button>
                        <button type="button" onclick="cropper.zoom(0.1)" class="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl hover:bg-slate-200 transition-all">
                            <svg class="w-5 h-5 text-slate-700 dark:text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
                        </button>
                    </div>
                    <button type="button" onclick="applyCrop()" class="px-10 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 active:scale-95 transition-all">
                        Terapkan Potongan
                    </button>
                </div>
            </div>
        </div>
    </div>
@endsection

@push('scripts')
    <script src="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.js"></script>
    <script>
        let cropper;
        const modal = document.getElementById('cropperModal');
        const input = document.getElementById('logo_input');
        const image = document.getElementById('cropperImage');
        const preview = document.getElementById('logo-preview');
        const croppedInput = document.getElementById('cropped_image');
        const reCropBtn = document.getElementById('re-crop-btn');

        input.onchange = function(e) {
            const files = e.target.files;
            if (files && files.length > 0) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    image.src = event.target.result;
                    openCropper();
                };
                reader.readAsDataURL(files[0]);
            }
        };

        function openCropper() {
            modal.style.display = 'flex';
            setTimeout(() => {
                if (cropper) cropper.destroy();
                cropper = new Cropper(image, {
                    aspectRatio: NaN,
                    viewMode: 1,
                    dragMode: 'crop',
                    background: true,
                    responsive: true,
                    autoCropArea: 0.8,
                    restore: false,
                    guides: true,
                    center: true,
                    highlight: true,
                    cropBoxMovable: true,
                    cropBoxResizable: true,
                    toggleDragModeOnDblclick: false,
                });
            }, 100);
        }

        function closeCropper() {
            modal.style.display = 'none';
            input.value = '';
        }

        function applyCrop() {
            const canvas = cropper.getCroppedCanvas({
                fillColor: 'transparent',
                imageSmoothingEnabled: true,
                imageSmoothingQuality: 'high',
            });
            
            const base64 = canvas.toDataURL('image/png');
            preview.src = base64;
            croppedInput.value = base64;
            modal.style.display = 'none';
            input.value = '';
        }

        // Re-crop removed

        // Form prompt
        let formChanged = false;
        document.querySelector('form').addEventListener('input', () => formChanged = true);
        window.addEventListener('beforeunload', (e) => {
            if (formChanged) { e.preventDefault(); e.returnValue = ''; }
        });
        document.querySelector('form').addEventListener('submit', () => formChanged = false);
    </script>
@endpush