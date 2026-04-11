@extends('admin.layout')

@section('title', 'Edit Pengaturan - Admin Panel')
@section('page-title', 'Edit Pengaturan')

@section('content')
<div class="animate-fade-in max-w-4xl mx-auto pb-20">
    {{-- Header Section --}}
    <div class="flex items-center justify-between mb-8">
        <div>
            <div class="flex items-center gap-3 mb-1">
                <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg text-[10px] font-black uppercase tracking-widest">{{ $setting->group }}</span>
                <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-widest">{{ $setting->type }}</span>
            </div>
            <h2 class="text-3xl font-black text-slate-800 dark:text-white tracking-tight">Edit <span class="text-blue-600">Setting</span></h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1 italic">Modifikasi struktur data: <span class="font-bold text-slate-700 dark:text-slate-200 uppercase tracking-tighter">{{ $setting->key }}</span></p>
        </div>
        <a href="{{ route('admin.settings.index', ['group' => $setting->group]) }}" class="flex items-center text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">
            <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            Kembali
        </a>
    </div>

    <div class="card-premium p-8">
        <form action="{{ route('admin.settings.update', $setting) }}" method="POST" enctype="multipart/form-data" class="space-y-8">
            @csrf
            @method('PUT')

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                {{-- Key (Readonly) --}}
                <div class="space-y-2">
                    <label class="block text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Key Konfigurasi (Internal)</label>
                    <div class="input-premium bg-slate-50 dark:bg-slate-900/50 text-slate-400 font-black cursor-not-allowed">
                        {{ $setting->key }}
                    </div>
                    <p class="text-[9px] text-slate-400">Key tidak dapat diubah setelah didefinisikan</p>
                </div>

                {{-- Label --}}
                <div class="space-y-2">
                    <label for="label" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Label Tampilan <span class="text-rose-500">*</span></label>
                    <input type="text" id="label" name="label" value="{{ old('label', $setting->label) }}" 
                           class="input-premium font-bold @error('label') border-rose-500 @enderror" required>
                    @error('label') <p class="text-[10px] font-bold text-rose-500 uppercase mt-1">{{ $message }}</p> @enderror
                </div>

                {{-- Type --}}
                <div class="space-y-2">
                    <label for="type" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Tipe Data <span class="text-rose-500">*</span></label>
                    <select id="type" name="type" class="input-premium font-bold" required>
                        @foreach($types as $type)
                            <option value="{{ $type }}" {{ old('type', $setting->type) == $type ? 'selected' : '' }}>{{ ucfirst($type) }}</option>
                        @endforeach
                    </select>
                </div>

                {{-- Group --}}
                <div class="space-y-2">
                    <label for="group" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Grup <span class="text-rose-500">*</span></label>
                    <div class="flex gap-2">
                        <select id="group" name="group" class="input-premium font-bold flex-1">
                            @foreach($groups as $g)
                                <option value="{{ $g }}" {{ old('group', $setting->group) == $g ? 'selected' : '' }}>{{ ucfirst($g) }}</option>
                            @endforeach
                        </select>
                        <input type="text" id="new_group" name="new_group" placeholder="Grup baru..." class="input-premium font-bold flex-1">
                    </div>
                </div>
            </div>

            {{-- Description --}}
            <div class="space-y-2">
                <label for="description" class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Deskripsi Penggunaan</label>
                <textarea id="description" name="description" rows="2" class="input-premium font-medium">{{ old('description', $setting->description) }}</textarea>
            </div>

            {{-- Value Area --}}
            <div id="value-container" class="pt-6 border-t border-slate-100 dark:border-slate-800">
                 <label class="block text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4 text-center">Data Terkini</label>
                
                {{-- Text --}}
                <div id="text-input" class="value-type {{ $setting->type !== 'text' ? 'hidden' : '' }}">
                    <input type="text" name="value" value="{{ old('value', $setting->value) }}" class="input-premium font-medium text-center">
                </div>

                {{-- Textarea --}}
                <div id="textarea-input" class="value-type {{ $setting->type !== 'textarea' ? 'hidden' : '' }}">
                    <textarea name="value" rows="4" class="input-premium font-medium">{{ old('value', $setting->value) }}</textarea>
                </div>

                {{-- Number --}}
                <div id="number-input" class="value-type {{ $setting->type !== 'number' ? 'hidden' : '' }}">
                    <input type="number" name="value" value="{{ old('value', $setting->value) }}" step="any" class="input-premium font-bold w-48 mx-auto text-center">
                </div>

                {{-- Boolean --}}
                <div id="boolean-input" class="value-type {{ $setting->type !== 'boolean' ? 'hidden' : '' }} flex justify-center">
                    <label class="relative inline-flex items-center cursor-pointer group/toggle">
                        <input type="hidden" name="boolean_value" value="0">
                        <input type="checkbox" id="value-boolean" name="boolean_value" value="1" {{ old('boolean_value', $setting->value) ? 'checked' : '' }} class="sr-only peer">
                        <div class="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 shadow-inner"></div>
                        <span class="ml-4 text-[10px] font-black text-slate-400 uppercase tracking-widest peer-checked:text-blue-600 transition-colors">Enabled</span>
                    </label>
                </div>

                {{-- Image --}}
                <div id="image-input" class="value-type {{ $setting->type !== 'image' ? 'hidden' : '' }}">
                    <div class="flex flex-col items-center gap-6">
                        @if($setting->value)
                            <div class="relative group/curr-img shrink-0">
                                <img src="{{ $setting->getImageUrl() }}" class="h-40 w-auto object-contain rounded-xl p-2 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-lg">
                                <label class="absolute -top-3 -right-3 flex items-center justify-center bg-white dark:bg-slate-800 text-rose-500 p-2 rounded-xl shadow-xl cursor-pointer hover:scale-110 transition-transform ring-4 ring-slate-100 dark:ring-slate-900">
                                    <input type="checkbox" name="remove_image" value="1" class="hidden peer">
                                    <svg class="w-5 h-5 peer-checked:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                    <svg class="w-5 h-5 hidden peer-checked:block" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>
                                </label>
                            </div>
                        @endif

                        <label for="value-image" class="block w-full h-40 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all group/upload relative overflow-hidden">
                            <div class="absolute inset-0 flex flex-col items-center justify-center space-y-3 z-10">
                                <svg class="w-10 h-10 text-slate-300 group-hover/upload:text-blue-500 group-hover/upload:scale-110 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                <span class="text-[10px] font-black uppercase tracking-widest text-slate-400">Ganti Gambar</span>
                            </div>
                            <img id="preview-img" class="absolute inset-0 w-full h-full object-contain p-4 hidden">
                            <input id="value-image" name="value" type="file" class="hidden" accept="image/*">
                        </label>
                    </div>
                </div>
            </div>

            {{-- Buttons --}}
            <div class="flex items-center justify-between pt-8 border-t border-slate-100 dark:border-slate-800">
                <button type="button" onclick="confirmDeleteSetting('{{ route('admin.settings.destroy', $setting) }}')" class="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all">
                    Hapus Selamanya
                </button>
                <button type="submit" class="group flex items-center px-10 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-all shadow-xl shadow-emerald-500/25 active:scale-95 border-b-4 border-emerald-800">
                    <svg class="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    <span class="font-black uppercase tracking-[0.2em] text-sm">Update Konfigurasi</span>
                </button>
            </div>
        </form>

        <form id="delete-form" action="" method="POST" class="hidden">
            @csrf @method('DELETE')
        </form>
    </div>
</div>

        <!-- Delete Form (outside main form) -->
        <form id="delete-form" action="" method="POST" class="hidden">
            @csrf
            @method('DELETE')
        </form>
    </div>
</div>
@endsection

@push('scripts')
<script>
    // Delete confirmation
    function confirmDeleteSetting(url) {
        if (confirm('Apakah Anda yakin ingin menghapus pengaturan ini?')) {
            const form = document.getElementById('delete-form');
            form.action = url;
            form.submit();
        }
    }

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
    
    // DEBUG: Log form values before submit
    const form = document.querySelector('form');
    form.addEventListener('submit', function(e) {
        const valueText = document.getElementById('value-text');
        console.log('DEBUG - value-text element:', valueText);
        console.log('DEBUG - value-text value:', valueText ? valueText.value : 'not found');
        
        const formData = new FormData(form);
        console.log('DEBUG - FormData value:', formData.get('value'));
        console.log('DEBUG - FormData boolean_value:', formData.get('boolean_value'));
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
</script>
@endpush
