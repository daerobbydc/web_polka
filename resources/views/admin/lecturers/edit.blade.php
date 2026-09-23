@extends('admin.layout')

@section('title', 'Edit Dosen - Politeknik Krakatau')
@section('page-title', 'Edit Data Dosen')

@push('styles')
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.css" />
<style>
    .cropper-view-box, .cropper-face { border-radius: 50%; }
    .cropper-container { border-radius: 1rem; overflow: hidden; }
</style>
@endpush


@section('content')
    <div class="max-w-6xl mx-auto pb-20">
        {{-- Sticky Top Header --}}
        <div class="sticky-header flex items-center justify-between" id="topHeader">
            <div>
                <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                    <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Akademik</span>
                    <span class="text-slate-300">/</span>
                    <span class="text-slate-400">Sunting Profil Dosen</span>
                </div>
                <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Sunting: {{ $lecturer->name }}</h2>
            </div>
            
            <div class="flex items-center gap-4">
                <a href="{{ route('admin.lecturers.index') }}"
                    class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                    Batalkan
                </a>
                
                <button type="submit" form="lecturerForm" id="submitBtn"
                    class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                    <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                    <span class="relative flex items-center gap-2 text-sm" id="btnContent">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" id="btnIcon">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        <span id="btnText">Simpan Perubahan</span>
                    </span>
                </button>
            </div>
        </div>

        <form id="lecturerForm" method="POST" action="{{ route('admin.lecturers.update', $lecturer) }}" enctype="multipart/form-data"
            class="space-y-8">
            @csrf
            @method('PUT')
            <input type="hidden" name="cropped_image" id="cropped_image">

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {{-- Personal & Academic Column --}}
                <div class="lg:col-span-8 space-y-6">
                    {{-- Biodata Card --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="flex items-center mb-6">
                            <div
                                class="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3 text-blue-600">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-bold text-slate-800 dark:text-white">Biodata Personal</h3>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="md:col-span-2">
                                <label for="name"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Lengkap
                                    & Gelar</label>
                                <input type="text" name="name" id="name" value="{{ old('name', $lecturer->name) }}"
                                    class="input-premium text-lg font-bold" required>
                            </div>

                            <div>
                                <label for="nip"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">NIP /
                                    NIDN</label>
                                <input type="text" name="nip" id="nip" value="{{ old('nip', $lecturer->nip) }}"
                                    class="input-premium font-mono" required>
                            </div>

                            <div>
                                <label for="gender"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Jenis
                                    Kelamin</label>
                                <select name="gender" id="gender" class="input-premium" required>
                                    <option value="L" {{ old('gender', $lecturer->gender) == 'L' ? 'selected' : '' }}>
                                        Laki-laki</option>
                                    <option value="P" {{ old('gender', $lecturer->gender) == 'P' ? 'selected' : '' }}>
                                        Perempuan</option>
                                </select>
                            </div>

                            <div class="md:col-span-2">
                                <label for="birth_date"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Tanggal
                                    Lahir</label>
                                <input type="text" name="birth_date" id="birth_date"
                                    value="{{ old('birth_date', $lecturer->birth_date ? $lecturer->birth_date->format('Y-m-d') : '') }}"
                                    class="datepicker input-premium" placeholder="Pilih tanggal lahir...">
                            </div>
                        </div>
                    </div>

                    {{-- Contact & Affiliation Card --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="flex items-center mb-6">
                            <div
                                class="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mr-3 text-indigo-600">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-bold text-slate-800 dark:text-white">Kontak & Institusi</h3>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label for="email"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Email
                                    Institusi</label>
                                <input type="email" name="email" id="email" value="{{ old('email', $lecturer->email) }}"
                                    class="input-premium" required>
                            </div>
                            <div>
                                <label for="phone"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nomor
                                    Telepon</label>
                                <input type="text" name="phone" id="phone" value="{{ old('phone', $lecturer->phone) }}"
                                    class="input-premium">
                            </div>
                            <div>
                                <label for="program_id"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Homebase
                                    Prodi</label>
                                <select name="program_id" id="program_id" class="input-premium" required>
                                    @foreach($programs as $program)
                                        <option value="{{ $program->id }}" {{ old('program_id', $lecturer->program_id) == $program->id ? 'selected' : '' }}>
                                            {{ $program->name }}
                                        </option>
                                    @endforeach
                                </select>
                            </div>
                            <div>
                                <label for="position"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Jabatan
                                    Fungsional</label>
                                <input type="text" name="position" id="position"
                                    value="{{ old('position', $lecturer->position) }}" class="input-premium">
                            </div>
                        </div>
                    </div>

                    {{-- Background --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="space-y-6">
                             <div>
                                 <label for="education"
                                     class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Riwayat Pendidikan (Gunakan baris baru untuk S1, S2, S3)</label>
                                 <textarea name="education" id="education" rows="3"
                                     class="input-premium" placeholder="Contoh: &#10;S3 - Universitas Indonesia&#10;S2 - ITB&#10;S1 - UGM">{{ old('education', $lecturer->education) }}</textarea>
                             </div>
                            <div>
                                <label for="bio"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Biografi</label>
                                <textarea name="bio" id="bio" rows="4"
                                    class="input-premium">{{ old('bio', $lecturer->bio) }}</textarea>
                            </div>
                            <div>
                                <label for="address"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Alamat
                                    Dominisili</label>
                                <textarea name="address" id="address" rows="2"
                                    class="input-premium">{{ old('address', $lecturer->address) }}</textarea>
                            </div>
                        </div>
                    </div>

                    {{-- Academic Profiles --}}
                    <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="flex items-center mb-6">
                            <div class="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center mr-3 text-amber-600">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5s3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253"/></svg>
                            </div>
                            <h3 class="text-xl font-bold text-slate-800 dark:text-white">Profil Akademik (URL)</h3>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label for="sinta_url" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">SINTA Profile URL</label>
                                <input type="url" name="sinta_url" id="sinta_url" value="{{ old('sinta_url', $lecturer->sinta_url) }}" 
                                       class="input-premium" placeholder="https://sinta.kemdikbud.go.id/authors/detail/...">
                                @error('sinta_url') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                            </div>

                            <div>
                                <label for="scholar_url" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Google Scholar URL</label>
                                <input type="url" name="scholar_url" id="scholar_url" value="{{ old('scholar_url', $lecturer->scholar_url) }}" 
                                       class="input-premium" placeholder="https://scholar.google.com/citations?user=...">
                                @error('scholar_url') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                            </div>

                            <div class="md:col-span-2">
                                <label for="scopus_url" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Scopus Profile URL</label>
                                <input type="url" name="scopus_url" id="scopus_url" value="{{ old('scopus_url', $lecturer->scopus_url) }}" 
                                       class="input-premium" placeholder="https://www.scopus.com/authid/detail.uri?authorId=...">
                                @error('scopus_url') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                            </div>

                            <div class="md:col-span-2">
                                <label for="linkedin_url" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">LinkedIn Profile URL</label>
                                <input type="url" name="linkedin_url" id="linkedin_url" value="{{ old('linkedin_url', $lecturer->linkedin_url) }}" 
                                       class="input-premium" placeholder="https://www.linkedin.com/in/...">
                                @error('linkedin_url') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                            </div>

                            <div class="md:col-span-2">
                                <label for="industry_exp" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Pengalaman Industri (Gunakan baris baru untuk setiap poin)</label>
                                <textarea name="industry_exp" id="industry_exp" rows="4" class="input-premium" placeholder="Contoh: &#10;Senior Engineer at PT. Krakatau Steel (2015-2020)&#10;Consultant at Ministry of Industry">{{ old('industry_exp', $lecturer->industry_exp) }}</textarea>
                                @error('industry_exp') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                            </div>
                        </div>
                    </div>
                </div>

                {{-- Sidebar --}}
                <div class="lg:col-span-4 space-y-6">
                    {{-- Photo --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <h3 class="font-bold text-slate-800 dark:text-white mb-4">Pas Foto</h3>

                        <div x-data="{ photoPreview: '{{ $lecturer->photo_url }}' }" class="space-y-4">
                            <input type="file" name="photo" id="photo" class="hidden" x-ref="photo" @change="
                                        const reader = new FileReader();
                                        reader.onload = (e) => { photoPreview = e.target.result; };
                                        reader.readAsDataURL($event.target.files[0]);
                                   ">

                            <div class="relative w-full aspect-square group">
                                <div x-show="!photoPreview" @click="$refs.photo.click()"
                                    class="w-full h-full rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-all overflow-hidden bg-slate-50 dark:bg-slate-900/10">
                                    <svg class="w-12 h-12 text-slate-300 mb-2" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pilih
                                        Foto</span>
                                </div>

                                <div x-show="photoPreview"
                                    class="w-full h-full rounded-xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl relative bg-slate-100">
                                    <img :src="photoPreview" class="w-full h-full object-cover">
                                    <div
                                        class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button type="button" @click="$refs.photo.click()"
                                            class="bg-white text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">Ubah
                                            Foto</button>
                                    </div>
                                </div>
                            </div>
                            @error('photo')
                                <p class="text-red-500 text-[10px] font-bold mt-2 text-center">{{ $message }}</p>
                            @enderror
                            <p class="text-[10px] text-slate-400 text-center leading-relaxed">Klik gambar untuk mengganti
                                pas foto dosen.</p>
                        </div>

                    </div>

                    {{-- Status --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <h3 class="font-bold text-slate-800 dark:text-white mb-6">Status Keaktifan</h3>

                        <div
                            class="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                            <div>
                                <span class="block font-semibold text-emerald-900 dark:text-emerald-400">Status</span>
                                <span class="text-xs text-emerald-600 font-bold uppercase tracking-widest">
                                    {{ $lecturer->is_active ? 'Aktif' : 'Non-Aktif' }}
                                </span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', $lecturer->is_active) ? 'checked' : '' }}>
                                <div
                                    class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Actions moved to Top Header --}}

        </form>
    </div>

    {{-- Cropper Modal --}}
    <div id="cropperModal" class="fixed inset-0 z-[100] hidden overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="flex items-center justify-center min-h-screen p-4 text-center sm:p-0">
            <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" aria-hidden="true"></div>
            
            <div class="relative inline-block align-middle bg-white dark:bg-slate-800 rounded-[2.5rem] text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:max-w-2xl sm:w-full border border-white/20">
                <div class="bg-white dark:bg-slate-800 px-6 pt-8 pb-4 sm:px-10">
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <h3 class="text-xl font-black text-slate-800 dark:text-white tracking-tight">Sesuaikan Posisi Foto</h3>
                            <p class="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Geser dan perbesar untuk posisi terbaik</p>
                        </div>
                        <button type="button" onclick="closeCropper()" class="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>
                    <div class="relative w-full aspect-square bg-slate-100 dark:bg-slate-900 rounded-[2rem] overflow-hidden border-2 border-slate-100 dark:border-slate-700">
                        <img id="cropperImage" class="max-w-full block">
                    </div>
                </div>
                <div class="bg-slate-50/50 dark:bg-slate-900/40 px-6 py-8 sm:px-10 flex flex-col sm:flex-row-reverse gap-4">
                    <button type="button" onclick="cropImage()" class="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-500/25 active:scale-95 text-sm">
                        Terapkan & Simpan Foto
                    </button>
                    <button type="button" onclick="closeCropper()" class="px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all text-sm">
                        Batalkan
                    </button>
                </div>
            </div>
        </div>
    </div>
@endsection

@push('scripts')
<script src="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.13/cropper.min.js"></script>
<script>
(function() {
    let cropper = null;
    const photoInput = document.getElementById('photo');
    const cropperModal = document.getElementById('cropperModal');
    const cropperImage = document.getElementById('cropperImage');
    const croppedInput = document.getElementById('cropped_image');
    
    // Find buttons
    const btnCrop = document.querySelector('button[onclick="cropImage()"]') || document.querySelector('#cropperModal button.bg-blue-600');
    const btnClose = document.querySelectorAll('button[onclick="closeCropper()"]');

    // Remove inline onclick to avoid conflicts
    if (btnCrop) btnCrop.removeAttribute('onclick');
    btnClose.forEach(btn => btn.removeAttribute('onclick'));

    photoInput.addEventListener('change', function(e) {
        const files = e.target.files;
        if (files && files.length > 0) {
            const reader = new FileReader();
            reader.onload = function(event) {
                // Set image source
                cropperImage.src = event.target.result;
                
                // Show modal
                cropperModal.classList.remove('hidden');
                
                // Initialize cropper after image loads
                cropperImage.onload = function() {
                    if (cropper) {
                        cropper.destroy();
                    }
                    
                    cropper = new Cropper(cropperImage, {
                        aspectRatio: 1,
                        viewMode: 1,
                        dragMode: 'move',
                        autoCropArea: 1,
                        restore: false,
                        guides: true,
                        center: true,
                        highlight: false,
                        cropBoxMovable: true,
                        cropBoxResizable: true,
                        toggleDragModeOnDblclick: false,
                        ready: function() {
                            console.log('Cropper ready');
                        }
                    });
                };
            };
            reader.readAsDataURL(files[0]);
        }
    });

    function closeCropper() {
        cropperModal.classList.add('hidden');
        if (cropper) {
            cropper.destroy();
            cropper = null;
        }
        photoInput.value = '';
    }

    function cropImage() {
        console.log('Attempting to crop...');
        if (!cropper) {
            console.error('Cropper not initialized');
            return;
        }

        const canvas = cropper.getCroppedCanvas({
            width: 800,
            height: 800,
            imageSmoothingQuality: 'high'
        });
        
        if (!canvas) {
            alert('Gagal mengambil data gambar. Silakan coba lagi.');
            return;
        }

        const base64Image = canvas.toDataURL('image/png');
        if (croppedInput) {
            croppedInput.value = base64Image;
        }
        
        // Update Alpine/Preview
        const alpineEl = document.querySelector('[x-data]');
        if (alpineEl) {
            if (window.Alpine && Alpine.$data) {
                Alpine.$data(alpineEl).photoPreview = base64Image;
            } else if (alpineEl.__x) {
                alpineEl.__x.$data.photoPreview = base64Image;
            } else {
                const previewImg = alpineEl.querySelector('img');
                if (previewImg) previewImg.src = base64Image;
            }
        }

        closeCropper();
        console.log('Crop successful');
    }

    // Attach events
    if (btnCrop) btnCrop.addEventListener('click', cropImage);
    btnClose.forEach(btn => btn.addEventListener('click', closeCropper));

    // Expose to window just in case
    window.cropImage = cropImage;
    window.closeCropper = closeCropper;
})();

document.addEventListener('DOMContentLoaded', () => {
    let formChanged = false;
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('input', () => formChanged = true);
        window.addEventListener('beforeunload', (e) => {
            if (formChanged) { e.preventDefault(); e.returnValue = ''; }
        });
        form.addEventListener('submit', () => {
            formChanged = false;
            
            // Disable button to prevent double submission
            const submitBtn = document.getElementById('submitBtn');
            const btnText = document.getElementById('btnText');
            const btnIcon = document.getElementById('btnIcon');
            
            if (submitBtn) {
                submitBtn.disabled = true;
                if (btnText) btnText.innerText = 'Memproses...';
                if (btnIcon) {
                    btnIcon.innerHTML = '<path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>';
                    btnIcon.classList.add('animate-spin');
                    btnIcon.setAttribute('viewBox', '0 0 24 24');
                }
            }
        });
    }
});
</script>
@endpush
