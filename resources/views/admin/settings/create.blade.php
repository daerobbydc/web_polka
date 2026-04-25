@extends('admin.layout')

@section('title', 'Tambah Pengaturan - Admin Panel')
@section('page-title', 'Tambah Pengaturan Baru')

@section('content')
<div class="animate-fade-in max-w-4xl mx-auto pb-20">
    {{-- Header Section --}}
    <div class="flex items-center justify-between mb-8">
        <div>
            <h2 class="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Tambah Setting</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1">Definisikan variabel konfigurasi baru untuk sistem</p>
        </div>
        <a href="{{ route('admin.settings.index') }}" class="flex items-center text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">
            <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            Kembali
        </a>
    </div>

    {{-- Alert --}}
    

    <div class="card-premium p-8">
        <form action="{{ route('admin.settings.store') }}" method="POST" enctype="multipart/form-data" class="space-y-8">
            @csrf

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                {{-- Key --}}
                <div class="space-y-2">
                    <label for="key" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Key Konfigurasi <span class="text-rose-500">*</span></label>
                    <input type="text" id="key" name="key" value="{{ old('key') }}" placeholder="e.g. site_tagline" 
                           class="input-premium font-bold @error('key') border-rose-500 @enderror" required>
                    <p class="text-[10px] text-slate-400 italic">Gunakan format snake_case (huruf kecil dan garis bawah)</p>
                    @error('key') <p class="text-[10px] font-bold text-rose-500 uppercase mt-1">{{ $message }}</p> @enderror
                </div>

                {{-- Label --}}
                <div class="space-y-2">
                    <label for="label" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Label Tampilan <span class="text-rose-500">*</span></label>
                    <input type="text" id="label" name="label" value="{{ old('label') }}" placeholder="e.g. Tagline Situs" 
                           class="input-premium font-bold @error('label') border-rose-500 @enderror" required>
                    @error('label') <p class="text-[10px] font-bold text-rose-500 uppercase mt-1">{{ $message }}</p> @enderror
                </div>

                {{-- Type --}}
                <div class="space-y-2">
                    <label for="type" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Tipe Data <span class="text-rose-500">*</span></label>
                    <select id="type" name="type" class="input-premium font-bold" required>
                        @foreach($types as $type)
                            <option value="{{ $type }}" {{ old('type') == $type ? 'selected' : '' }}>{{ ucfirst($type) }}</option>
                        @endforeach
                    </select>
                </div>

                {{-- Group --}}
                <div class="space-y-2">
                    <label for="group" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Grup <span class="text-rose-500">*</span></label>
                    <div class="flex gap-2">
                        <select id="group" name="group" class="input-premium font-bold flex-1">
                            @foreach($groups as $g)
                                <option value="{{ $g }}" {{ old('group', 'general') == $g ? 'selected' : '' }}>{{ ucfirst($g) }}</option>
                            @endforeach
                        </select>
                        <input type="text" id="new_group" name="new_group" placeholder="Grup baru..." class="input-premium font-bold flex-1">
                    </div>
                </div>
            </div>

            {{-- Description --}}
            <div class="space-y-2">
                <label for="description" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Deskripsi Penggunaan</label>
                <textarea id="description" name="description" rows="2" placeholder="Jelaskan fungsi variabel ini..." class="input-premium font-medium">{{ old('description') }}</textarea>
            </div>

            {{-- Value Area --}}
            <div id="value-container" class="pt-6 border-t border-slate-100 dark:border-slate-800">
                <label class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4 text-center">Inisialisasi Nilai</label>
                
                {{-- Text --}}
                <div id="text-input" class="value-type">
                    <input type="text" name="value" value="{{ old('value') }}" class="input-premium font-medium text-center">
                </div>

                {{-- Textarea --}}
                <div id="textarea-input" class="value-type hidden">
                    <textarea name="value" rows="4" class="input-premium font-medium">{{ old('value') }}</textarea>
                </div>

                {{-- Number --}}
                <div id="number-input" class="value-type hidden">
                    <input type="number" name="value" value="{{ old('value') }}" step="any" class="input-premium font-bold w-48 mx-auto text-center">
                </div>

                {{-- Boolean --}}
                <div id="boolean-input" class="value-type hidden flex justify-center">
                    <label class="relative inline-flex items-center cursor-pointer group/toggle">
                        <input type="hidden" name="boolean_value" value="0">
                        <input type="checkbox" id="value-boolean" name="boolean_value" value="1" {{ old('boolean_value') ? 'checked' : '' }} class="sr-only peer">
                        <div class="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 shadow-inner"></div>
                        <span class="ml-4 text-[10px] font-black text-slate-400 uppercase tracking-widest peer-checked:text-blue-600 transition-colors">Enabled</span>
                    </label>
                </div>

                {{-- Image --}}
                <div id="image-input" class="value-type hidden">
                    <label for="value-image" class="block w-full h-40 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all group/upload relative overflow-hidden">
                        <div class="absolute inset-0 flex flex-col items-center justify-center space-y-3 z-10">
                            <svg class="w-10 h-10 text-slate-300 group-hover/upload:text-blue-500 group-hover/upload:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                            <span class="text-[10px] font-black uppercase tracking-widest text-slate-400">Pilih File Gambar</span>
                        </div>
                        <img id="preview-img" class="absolute inset-0 w-full h-full object-contain p-4 hidden">
                        <input id="value-image" name="value" type="file" class="hidden" accept="image/*">
                    </label>
                </div>
            </div>

            {{-- Submit --}}
            <div class="flex items-center justify-center pt-8">
                <button type="submit" class="group flex items-center px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-xl shadow-blue-500/25 active:scale-95 border-b-4 border-blue-800">
                    <svg class="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                    <span class="font-black uppercase tracking-[0.2em] text-sm">Draft Pengaturan Baru</span>
                </button>
            </div>
        </form>
    </div>
</div>
@endsection

@push('scripts')
<script>
    const typeSelect = document.getElementById('type');
    const valueContainers = document.querySelectorAll('.value-type');
    const groupSelect = document.getElementById('group');
    const newGroupInput = document.getElementById('new_group');

    // Handle type change
    typeSelect.addEventListener('change', function() {
        const selectedType = this.value;
        
        valueContainers.forEach(container => {
            container.classList.add('hidden');
        });

        const containerMap = {
            'text': 'text-input',
            'textarea': 'textarea-input',
            'number': 'number-input',
            'boolean': 'boolean-input',
            'image': 'image-input'
        };

        const activeContainer = document.getElementById(containerMap[selectedType]);
        if (activeContainer) {
            activeContainer.classList.remove('hidden');
        }
    });

    // Handle group selection
    newGroupInput.addEventListener('input', function() {
        if (this.value) {
            groupSelect.disabled = true;
            groupSelect.classList.add('bg-gray-100');
        } else {
            groupSelect.disabled = false;
            groupSelect.classList.remove('bg-gray-100');
        }
    });

    groupSelect.addEventListener('change', function() {
        if (this.value) {
            newGroupInput.disabled = true;
            newGroupInput.classList.add('bg-gray-100');
        } else {
            newGroupInput.disabled = false;
            newGroupInput.classList.remove('bg-gray-100');
        }
    });

    // Image preview
    const imageInput = document.getElementById('value-image');
    const imagePreview = document.getElementById('image-preview');
    const previewImg = imagePreview.querySelector('img');

    imageInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                previewImg.src = e.target.result;
                imagePreview.classList.remove('hidden');
            }
            reader.readAsDataURL(file);
        }
    });

    // Initialize on page load
    document.addEventListener('DOMContentLoaded', function() {
        typeSelect.dispatchEvent(new Event('change'));
    });
</script>
@endpush

