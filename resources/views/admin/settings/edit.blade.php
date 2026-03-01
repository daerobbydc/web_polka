@extends('admin.layout')

@section('title', 'Edit Pengaturan - Admin Panel')
@section('page-title', 'Edit Pengaturan')

@section('content')
<div class="animate-fade-in max-w-3xl mx-auto">
    <div class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-800">Edit Pengaturan</h3>
            <p class="text-sm text-gray-600 mt-1">Modifikasi pengaturan: <code class="bg-gray-100 px-2 py-1 rounded">{{ $setting->key }}</code></p>
        </div>

        <form action="{{ route('admin.settings.update', $setting) }}" method="POST" enctype="multipart/form-data" class="p-6 space-y-6">
            @csrf
            @method('PUT')

            <!-- Key (readonly) -->
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                    Key
                </label>
                <input type="text" 
                       value="{{ $setting->key }}"
                       class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                       disabled>
                <p class="mt-1 text-xs text-gray-500">Key tidak dapat diubah</p>
            </div>

            <!-- Label -->
            <div>
                <label for="label" class="block text-sm font-medium text-gray-700 mb-2">
                    Label <span class="text-red-500">*</span>
                </label>
                <input type="text" 
                       id="label" 
                       name="label" 
                       value="{{ old('label', $setting->label) }}"
                       class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors @error('label') border-red-500 @enderror"
                       required>
                @error('label')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Type -->
            <div>
                <label for="type" class="block text-sm font-medium text-gray-700 mb-2">
                    Tipe <span class="text-red-500">*</span>
                </label>
                <select id="type" 
                        name="type" 
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors @error('type') border-red-500 @enderror"
                        required>
                    @foreach($types as $type)
                        <option value="{{ $type }}" {{ old('type', $setting->type) == $type ? 'selected' : '' }}>
                            {{ ucfirst($type) }}
                        </option>
                    @endforeach
                </select>
                @error('type')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Group -->
            <div>
                <label for="group" class="block text-sm font-medium text-gray-700 mb-2">
                    Group <span class="text-red-500">*</span>
                </label>
                <div class="flex space-x-2">
                    <select id="group" 
                            name="group" 
                            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors @error('group') border-red-500 @enderror"
                            required>
                        @foreach($groups as $g)
                            <option value="{{ $g }}" {{ old('group', $setting->group) == $g ? 'selected' : '' }}>
                                {{ ucfirst($g) }}
                            </option>
                        @endforeach
                    </select>
                    <input type="text" 
                           id="new_group" 
                           name="new_group" 
                           placeholder="Group baru..."
                           class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                </div>
                @error('group')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Value -->
            <div id="value-container">
                <label for="value" class="block text-sm font-medium text-gray-700 mb-2">
                    Nilai
                </label>
                
                {{-- Text Input --}}
                <div id="text-input" class="value-type {{ $setting->type !== 'text' ? 'hidden' : '' }}">
                    <input type="text"
                           id="value-text"
                           name="value"
                           value="{{ $setting->value }}"
                           autocomplete="off"
                           placeholder="Masukkan tagline..."
                           class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                </div>

                {{-- Textarea --}}
                <div id="textarea-input" class="value-type {{ $setting->type !== 'textarea' ? 'hidden' : '' }}">
                    <textarea id="value-textarea"
                              name="value"
                              rows="4"
                              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">{{ $setting->value }}</textarea>
                </div>

                {{-- Number Input --}}
                <div id="number-input" class="value-type {{ $setting->type !== 'number' ? 'hidden' : '' }}">
                    <input type="number"
                           id="value-number"
                           name="value"
                           value="{{ $setting->value }}"
                           step="any"
                           class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                </div>

                {{-- Boolean/Checkbox --}}
                <div id="boolean-input" class="value-type {{ $setting->type !== 'boolean' ? 'hidden' : '' }}">
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="hidden" name="boolean_value" value="0">
                            <input type="checkbox"
                                   id="value-boolean"
                                   name="boolean_value"
                                   value="1"
                                   {{ old('boolean_value', $setting->value) ? 'checked' : '' }}
                                   class="sr-only peer">
                            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </div>
                        <span class="ml-3 text-sm font-medium text-gray-700">Aktif</span>
                    </label>
                </div>

                {{-- Image Upload --}}
                <div id="image-input" class="value-type {{ $setting->type !== 'image' ? 'hidden' : '' }}">
                    <div class="space-y-3">
                        @if($setting->value)
                            <div class="relative inline-block">
                                <img src="{{ $setting->getImageUrl() }}" 
                                     alt="{{ $setting->label }}" 
                                     class="h-32 w-auto object-contain border rounded-lg">
                                <label class="flex items-center mt-2 text-sm text-red-600 cursor-pointer">
                                    <input type="checkbox" name="remove_image" value="1" class="mr-2">
                                    Hapus gambar
                                </label>
                            </div>
                        @endif
                        <div class="flex items-center justify-center w-full">
                            <label for="value-image" class="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                                    <svg class="w-8 h-8 mb-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                    </svg>
                                    <p class="mb-2 text-sm text-gray-500"><span class="font-semibold">Klik untuk ganti gambar</span></p>
                                    <p class="text-xs text-gray-500">PNG, JPG, GIF (Max. 2MB)</p>
                                </div>
                                <input id="value-image" name="value" type="file" class="hidden" accept="image/*">
                            </label>
                        </div>
                        <div id="image-preview" class="hidden">
                            <img src="" alt="Preview" class="h-32 w-auto object-contain border rounded-lg">
                        </div>
                    </div>
                </div>

                @error('value')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Description -->
            <div>
                <label for="description" class="block text-sm font-medium text-gray-700 mb-2">
                    Deskripsi
                </label>
                <textarea id="description" 
                          name="description" 
                          rows="3"
                          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">{{ old('description', $setting->description) }}</textarea>
                @error('description')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Sort Order -->
            <div>
                <label for="sort_order" class="block text-sm font-medium text-gray-700 mb-2">
                    Urutan
                </label>
                <input type="number" 
                       id="sort_order" 
                       name="sort_order" 
                       value="{{ old('sort_order', $setting->sort_order) }}"
                       min="0"
                       class="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">
                @error('sort_order')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Buttons -->
            <div class="flex justify-between items-center pt-4 border-t border-gray-200">
                <button type="button" onclick="confirmDeleteSetting('{{ route('admin.settings.destroy', $setting) }}')" class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                    Hapus
                </button>
                <div class="flex space-x-3">
                    <a href="{{ route('admin.settings.index', ['group' => $setting->group]) }}" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                        Batal
                    </a>
                    <button type="submit" class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                        Simpan Perubahan
                    </button>
                </div>
            </div>
        </form>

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