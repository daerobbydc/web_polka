@extends('admin.layout')

@section('title', 'Pengaturan Aplikasi - Admin Panel')
@section('page-title', 'Pengaturan Aplikasi')

@section('content')
<div class="animate-fade-in">
    <!-- Alert Messages -->
    @if(session('success'))
        <div class="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-lg shadow-sm" role="alert">
            <div class="flex items-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <span>{{ session('success') }}</span>
            </div>
        </div>
    @endif

    @if(session('error'))
        <div class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-lg shadow-sm" role="alert">
            <div class="flex items-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>{{ session('error') }}</span>
            </div>
        </div>
    @endif

    <!-- Group Tabs -->
    <div class="bg-white rounded-xl shadow-md mb-6">
        <div class="border-b border-gray-200">
            <nav class="flex space-x-8 px-6" aria-label="Tabs">
                @php
                    $groups = ['general' => 'Umum', 'appearance' => 'Tampilan', 'contact' => 'Kontak', 'social' => 'Media Sosial', 'seo' => 'SEO', 'statistics' => 'Statistik'];
                    $currentGroup = request('group', 'general');
                @endphp
                
                @foreach($groups as $key => $label)
                    <a href="{{ route('admin.settings.index', ['group' => $key]) }}" 
                       class="py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 {{ $currentGroup === $key ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300' }}">
                        {{ $label }}
                    </a>
                @endforeach
            </nav>
        </div>
    </div>

    <!-- Settings Form -->
    <div class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <div>
                <h3 class="text-lg font-semibold text-gray-800">Pengaturan {{ $groups[$currentGroup] ?? ucfirst($currentGroup) }}</h3>
                <p class="text-sm text-gray-600 mt-1">Kelola pengaturan aplikasi untuk bagian ini</p>
            </div>
            <a href="{{ route('admin.settings.create') }}" class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                Tambah Pengaturan
            </a>
        </div>

        <form action="{{ route('admin.settings.update-all') }}" method="POST" enctype="multipart/form-data">
            @csrf
            @method('PUT')
            <input type="hidden" name="group" value="{{ $currentGroup }}">

            <div class="p-6 space-y-6">
                @forelse($settings as $setting)
                    <div class="bg-gray-50 rounded-lg p-6 border border-gray-200">
                        <div class="flex justify-between items-start mb-4">
                            <div>
                                <label for="{{ $setting->key }}" class="block text-sm font-medium text-gray-700">
                                    {{ $setting->label }}
                                    <code class="ml-2 text-xs bg-gray-200 px-2 py-1 rounded">{{ $setting->key }}</code>
                                </label>
                                @if($setting->description)
                                    <p class="text-xs text-gray-500 mt-1">{{ $setting->description }}</p>
                                @endif
                            </div>
                            <div class="flex items-center space-x-2">
                                <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{{ ucfirst($setting->type) }}</span>
                                <a href="{{ route('admin.settings.edit', $setting) }}" class="text-blue-500 hover:text-blue-700">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                                    </svg>
                                </a>
                                <button type="button" onclick="confirmDeleteSetting('{{ $setting->key }}', '{{ route('admin.settings.destroy', $setting) }}')" class="text-red-500 hover:text-red-700">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {{-- Text Input --}}
                        @if($setting->type === 'text')
                            <input type="text" 
                                   id="{{ $setting->key }}" 
                                   name="{{ $setting->key }}" 
                                   value="{{ old($setting->key, $setting->value) }}"
                                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">

                        {{-- Textarea --}}
                        @elseif($setting->type === 'textarea')
                            <textarea id="{{ $setting->key }}" 
                                      name="{{ $setting->key }}" 
                                      rows="3"
                                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">{{ old($setting->key, $setting->value) }}</textarea>

                        {{-- Number Input --}}
                        @elseif($setting->type === 'number')
                            <input type="number" 
                                   id="{{ $setting->key }}" 
                                   name="{{ $setting->key }}" 
                                   value="{{ old($setting->key, $setting->value) }}"
                                   step="any"
                                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors">

                        {{-- Boolean/Checkbox --}}
                        @elseif($setting->type === 'boolean')
                            <label class="flex items-center cursor-pointer">
                                <div class="relative">
                                    <input type="checkbox" 
                                           id="{{ $setting->key }}" 
                                           name="{{ $setting->key }}" 
                                           value="1"
                                           {{ old($setting->key, $setting->value) ? 'checked' : '' }}
                                           class="sr-only peer">
                                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                </div>
                                <span class="ml-3 text-sm font-medium text-gray-700">Aktif</span>
                            </label>

                        {{-- Image Upload --}}
                        @elseif($setting->type === 'image')
                            <div class="space-y-3">
                                @if($setting->value)
                                    <div class="relative inline-block">
                                        <img src="{{ $setting->getImageUrl() }}"
                                             alt="{{ $setting->label }}"
                                             class="h-32 w-auto object-contain border rounded-lg"
                                             onerror="this.onerror=null; this.src=''; this.style.display='none'; this.nextElementSibling.style.display='block';">
                                        <div style="display:none" class="p-4 bg-red-50 border border-red-200 rounded-lg">
                                            <p class="text-sm text-red-600">Gambar tidak ditemukan</p>
                                            <p class="text-xs text-red-500 mt-1">Path: {{ $setting->value }}</p>
                                            <p class="text-xs text-red-500">URL: {{ $setting->getImageUrl() }}</p>
                                        </div>
                                        <label class="flex items-center mt-2 text-sm text-red-600 cursor-pointer">
                                            <input type="checkbox" name="remove_image[{{ $setting->key }}]" value="1" class="mr-2">
                                            Hapus gambar
                                        </label>
                                    </div>
                                @endif
                                <div class="flex items-center justify-center w-full">
                                    <label for="{{ $setting->key }}" class="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                                        <div class="flex flex-col items-center justify-center pt-5 pb-6">
                                            <svg class="w-8 h-8 mb-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                                            </svg>
                                            <p class="mb-2 text-sm text-gray-500"><span class="font-semibold">Klik untuk upload</span> atau drag and drop</p>
                                            <p class="text-xs text-gray-500">PNG, JPG, GIF (Max. 2MB)</p>
                                        </div>
                                        <input id="{{ $setting->key }}" name="{{ $setting->key }}" type="file" class="hidden" accept="image/*">
                                    </label>
                                </div>
                            </div>
                        @endif

                        @error($setting->key)
                            <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                        @enderror
                    </div>
                @empty
                    <div class="text-center py-12">
                        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                        <h3 class="mt-2 text-sm font-medium text-gray-900">Belum ada pengaturan</h3>
                        <p class="mt-1 text-sm text-gray-500">Mulai dengan menambahkan pengaturan baru.</p>
                        <div class="mt-6">
                            <a href="{{ route('admin.settings.create') }}" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                </svg>
                                Tambah Pengaturan
                            </a>
                        </div>
                    </div>
                @endforelse
            </div>

            @if($settings->count() > 0)
                <div class="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
                    <button type="submit" class="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center">
                        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Simpan Perubahan
                    </button>
                </div>
            @endif
        </form>
    </div>
</div>
@endsection

@push('scripts')
<script>
    // Delete setting confirmation
    function confirmDeleteSetting(key, url) {
        if (confirm(`Apakah Anda yakin ingin menghapus pengaturan "${key}"?`)) {
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = url;
            form.innerHTML = `
                @csrf
                @method('DELETE')
            `;
            document.body.appendChild(form);
            form.submit();
        }
    }

    // Preview image before upload
    document.querySelectorAll('input[type="file"]').forEach(input => {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    // Find the closest image preview or create one
                    const container = input.closest('.space-y-3');
                    let preview = container.querySelector('img');
                    
                    if (!preview) {
                        preview = document.createElement('img');
                        preview.className = 'h-32 w-auto object-contain border rounded-lg mb-3';
                        container.insertBefore(preview, input.closest('.flex'));
                    }
                    preview.src = e.target.result;
                }
                reader.readAsDataURL(file);
            }
        });
    });
</script>
@endpush