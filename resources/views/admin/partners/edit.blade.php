@extends('admin.layout')

@section('title', 'Edit Partner - Politeknik Krakatau')
@section('page-title', 'Edit Partner')

@section('content')
                <div class="max-w-2xl mx-auto">
                    <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                        <div class="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
                            <h3 class="text-xl font-semibold text-gray-900">Form Edit Partner</h3>
                        </div>

                        <form method="POST" action="{{ route('admin.partners.update', $partner) }}" class="p-6 space-y-6">
                            @csrf
                            @method('PUT')

                            <!-- Name -->
                            <div>
                                <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Nama Partner</label>
                                <input type="text" name="name" id="name" value="{{ old('name', $partner->name) }}" required
                                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                       placeholder="Masukkan nama partner">
                                @error('name')
                                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                                @enderror
                            </div>

                            <!-- Logo -->
                            <div>
                                <label for="logo" class="block text-sm font-medium text-gray-700 mb-2">Logo (Upload Gambar)</label>
                                @if($partner->logo)
                                    <div class="mb-3">
                                        <img src="{{ asset('storage/' . $partner->logo) }}" alt="Current Logo" class="w-20 h-20 object-cover rounded-lg border">
                                        <p class="text-sm text-gray-500 mt-1">Logo saat ini</p>
                                    </div>
                                @endif
                                <input type="file" name="logo" id="logo" accept="image/*"
                                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                                @error('logo')
                                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                                @enderror
                                <p class="mt-1 text-sm text-gray-500">Upload gambar logo baru (JPEG, PNG, JPG, GIF, SVG - Max 2MB). Kosongkan jika tidak ingin mengubah.</p>
                            </div>

                            <!-- Color -->
                            <div>
                                <label for="color" class="block text-sm font-medium text-gray-700 mb-2">Warna Gradient</label>
                                <select name="color" id="color" required
                                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors">
                                    <option value="">Pilih warna gradient</option>
                                    <option value="from-blue-500 to-blue-600" {{ old('color', $partner->color) == 'from-blue-500 to-blue-600' ? 'selected' : '' }}>Biru</option>
                                    <option value="from-green-500 to-green-600" {{ old('color', $partner->color) == 'from-green-500 to-green-600' ? 'selected' : '' }}>Hijau</option>
                                    <option value="from-red-500 to-red-600" {{ old('color', $partner->color) == 'from-red-500 to-red-600' ? 'selected' : '' }}>Merah</option>
                                    <option value="from-yellow-500 to-orange-500" {{ old('color', $partner->color) == 'from-yellow-500 to-orange-500' ? 'selected' : '' }}>Kuning-Orange</option>
                                    <option value="from-purple-500 to-purple-600" {{ old('color', $partner->color) == 'from-purple-500 to-purple-600' ? 'selected' : '' }}>Ungu</option>
                                    <option value="from-pink-500 to-pink-600" {{ old('color', $partner->color) == 'from-pink-500 to-pink-600' ? 'selected' : '' }}>Pink</option>
                                    <option value="from-indigo-500 to-indigo-600" {{ old('color', $partner->color) == 'from-indigo-500 to-indigo-600' ? 'selected' : '' }}>Indigo</option>
                                    <option value="from-cyan-500 to-cyan-600" {{ old('color', $partner->color) == 'from-cyan-500 to-cyan-600' ? 'selected' : '' }}>Cyan</option>
                                </select>
                                @error('color')
                                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                                @enderror
                            </div>

                            <!-- Website -->
                            <div>
                                <label for="website" class="block text-sm font-medium text-gray-700 mb-2">Website (Opsional)</label>
                                <input type="url" name="website" id="website" value="{{ old('website', $partner->website) }}"
                                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                       placeholder="https://example.com">
                                @error('website')
                                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                                @enderror
                            </div>

                            <!-- Description -->
                            <div>
                                <label for="description" class="block text-sm font-medium text-gray-700 mb-2">Deskripsi (Opsional)</label>
                                <textarea name="description" id="description" rows="3"
                                          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                          placeholder="Deskripsi singkat tentang partner">{{ old('description', $partner->description) }}</textarea>
                                @error('description')
                                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                                @enderror
                            </div>

                            <!-- Sort Order -->
                            <div>
                                <label for="sort_order" class="block text-sm font-medium text-gray-700 mb-2">Urutan</label>
                                <input type="number" name="sort_order" id="sort_order" value="{{ old('sort_order', $partner->sort_order) }}" min="0"
                                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                       placeholder="0">
                                @error('sort_order')
                                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                                @enderror
                                <p class="mt-1 text-sm text-gray-500">Angka yang lebih kecil akan tampil lebih dulu</p>
                            </div>

                            <!-- Is Active -->
                            <div>
                                <label class="flex items-center">
                                    <input type="checkbox" name="is_active" value="1" {{ old('is_active', $partner->is_active) ? 'checked' : '' }}
                                           class="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50">
                                    <span class="ml-2 text-sm text-gray-700">Aktifkan partner ini</span>
                                </label>
                                @error('is_active')
                                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                                @enderror
                            </div>

                            <!-- Submit Buttons -->
                            <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                                <a href="{{ route('admin.partners.index') }}"
                                   class="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                                    Batal
                                </a>
                                <button type="submit"
                                        class="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                                    Update Partner
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
@endsection

@push('scripts')
<script>
    // Add fade-in animation
    document.addEventListener('DOMContentLoaded', () => {
        const form = document.querySelector('form');
        if (form) {
            form.classList.add('animate-fade-in');
        }
    });
</script>
@endpush