@extends('admin.layout')

@section('title', 'Edit Fasilitas - Politeknik Krakatau')
@section('page-title', 'Edit Fasilitas')

@section('content')
    <div class="max-w-4xl mx-auto">
        <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
            <div class="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
                <h3 class="text-xl font-semibold text-gray-900">Form Edit Fasilitas</h3>
            </div>

            <form method="POST" action="{{ route('admin.facilities.update', $facility) }}" class="p-6 space-y-6">
                @csrf
                @method('PUT')

                <!-- Title -->
                <div>
                    <label for="title" class="block text-sm font-medium text-gray-700 mb-2">Nama Fasilitas</label>
                    <input type="text" name="title" id="title" value="{{ old('title', $facility->title) }}" required
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                           placeholder="Masukkan nama fasilitas">
                    @error('title')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <!-- Description -->
                <div>
                    <label for="description" class="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
                    <textarea name="description" id="description" rows="4" required
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                              placeholder="Deskripsi lengkap fasilitas">{{ old('description', $facility->description) }}</textarea>
                    @error('description')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <!-- Icon -->
                <div>
                    <label for="icon" class="block text-sm font-medium text-gray-700 mb-2">Icon (Emoji)</label>
                    <input type="text" name="icon" id="icon" value="{{ old('icon', $facility->icon) }}" maxlength="10"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                           placeholder="🏢">
                    @error('icon')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                    <p class="mt-1 text-sm text-gray-500">Gunakan emoji sebagai icon (max 10 karakter)</p>
                </div>

                <!-- Features -->
                <div>
                    <label for="features" class="block text-sm font-medium text-gray-700 mb-2">Fitur Fasilitas</label>
                    <textarea name="features" id="features" rows="3"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                              placeholder="WiFi Cepat, AC, Multimedia, Kapasitas 50 orang">{{ old('features', $facility->features ? implode(', ', $facility->features) : '') }}</textarea>
                    @error('features')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                    <p class="mt-1 text-sm text-gray-500">Pisahkan fitur dengan koma (,)</p>
                </div>

                <!-- Color -->
                <div>
                    <label for="color" class="block text-sm font-medium text-gray-700 mb-2">Warna Gradient</label>
                    <select name="color" id="color" required
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors">
                        <option value="">Pilih warna</option>
                        <option value="from-blue-500 to-blue-600" {{ old('color', $facility->color) == 'from-blue-500 to-blue-600' ? 'selected' : '' }}>Biru</option>
                        <option value="from-green-500 to-green-600" {{ old('color', $facility->color) == 'from-green-500 to-green-600' ? 'selected' : '' }}>Hijau</option>
                        <option value="from-purple-500 to-purple-600" {{ old('color', $facility->color) == 'from-purple-500 to-purple-600' ? 'selected' : '' }}>Ungu</option>
                        <option value="from-red-500 to-red-600" {{ old('color', $facility->color) == 'from-red-500 to-red-600' ? 'selected' : '' }}>Merah</option>
                        <option value="from-yellow-500 to-orange-500" {{ old('color', $facility->color) == 'from-yellow-500 to-orange-500' ? 'selected' : '' }}>Kuning</option>
                        <option value="from-cyan-500 to-cyan-600" {{ old('color', $facility->color) == 'from-cyan-500 to-cyan-600' ? 'selected' : '' }}>Cyan</option>
                        <option value="from-pink-500 to-pink-600" {{ old('color', $facility->color) == 'from-pink-500 to-pink-600' ? 'selected' : '' }}>Pink</option>
                        <option value="from-indigo-500 to-indigo-600" {{ old('color', $facility->color) == 'from-indigo-500 to-indigo-600' ? 'selected' : '' }}>Indigo</option>
                    </select>
                    @error('color')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <!-- Background Color -->
                <div>
                    <label for="bg_color" class="block text-sm font-medium text-gray-700 mb-2">Warna Background</label>
                    <select name="bg_color" id="bg_color" required
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors">
                        <option value="">Pilih background</option>
                        <option value="from-blue-50 to-blue-100" {{ old('bg_color', $facility->bg_color) == 'from-blue-50 to-blue-100' ? 'selected' : '' }}>Biru Muda</option>
                        <option value="from-green-50 to-green-100" {{ old('bg_color', $facility->bg_color) == 'from-green-50 to-green-100' ? 'selected' : '' }}>Hijau Muda</option>
                        <option value="from-purple-50 to-purple-100" {{ old('bg_color', $facility->bg_color) == 'from-purple-50 to-purple-100' ? 'selected' : '' }}>Ungu Muda</option>
                        <option value="from-red-50 to-red-100" {{ old('bg_color', $facility->bg_color) == 'from-red-50 to-red-100' ? 'selected' : '' }}>Merah Muda</option>
                        <option value="from-yellow-50 to-orange-100" {{ old('bg_color', $facility->bg_color) == 'from-yellow-50 to-orange-100' ? 'selected' : '' }}>Kuning Muda</option>
                        <option value="from-cyan-50 to-cyan-100" {{ old('bg_color', $facility->bg_color) == 'from-cyan-50 to-cyan-100' ? 'selected' : '' }}>Cyan Muda</option>
                        <option value="from-pink-50 to-pink-100" {{ old('bg_color', $facility->bg_color) == 'from-pink-50 to-pink-100' ? 'selected' : '' }}>Pink Muda</option>
                        <option value="from-indigo-50 to-indigo-100" {{ old('bg_color', $facility->bg_color) == 'from-indigo-50 to-indigo-100' ? 'selected' : '' }}>Indigo Muda</option>
                    </select>
                    @error('bg_color')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <!-- Sort Order -->
                <div>
                    <label for="sort_order" class="block text-sm font-medium text-gray-700 mb-2">Urutan (Opsional)</label>
                    <input type="number" name="sort_order" id="sort_order" value="{{ old('sort_order', $facility->sort_order) }}" min="0"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                           placeholder="0">
                    @error('sort_order')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                    <p class="mt-1 text-sm text-gray-500">Angka yang lebih kecil akan tampil lebih dulu</p>
                </div>

                <!-- Is Active -->
                <div>
                    <label class="flex items-center">
                        <input type="checkbox" name="is_active" value="1" {{ old('is_active', $facility->is_active) ? 'checked' : '' }}
                               class="rounded border-gray-300 text-green-600 shadow-sm focus:border-green-300 focus:ring focus:ring-green-200 focus:ring-opacity-50">
                        <span class="ml-2 text-sm text-gray-700">Aktifkan fasilitas ini</span>
                    </label>
                    @error('is_active')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <!-- Submit Buttons -->
                <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                    <a href="{{ route('admin.facilities.index') }}"
                       class="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                        Batal
                    </a>
                    <button type="submit"
                            class="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                        Update Fasilitas
                    </button>
                </div>
            </form>
        </div>
    </div>
@endsection