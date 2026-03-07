@extends('admin.layout')

@section('title', 'Tambah Halaman - Politeknik Krakatau')
@section('page-title', 'Tambah Halaman Baru')

@push('styles')
<link rel="stylesheet" href="{{ asset('assets/jodit.css') }}">
<style>
    .form-group { margin-bottom: 1.5rem; }
    .form-label { font-weight: 600; color: #374151; margin-bottom: 0.5rem; display: block; }
    .dark .form-label { color: #e2e8f0; }
    .jodit-wysiwyg img { max-width: 100%; height: auto; }
</style>
@endpush

@section('content')
<div class="max-w-4xl mx-auto">
    <div class="bg-white rounded-xl shadow-lg card-hover overflow-hidden">
        <div class="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div class="flex items-center">
                <div class="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                    </svg>
                </div>
                <div>
                    <h3 class="text-xl font-semibold text-gray-900">Form Halaman Baru</h3>
                    <p class="text-sm text-gray-600">Isi detail halaman dengan lengkap</p>
                </div>
            </div>
        </div>

        <form method="POST" action="{{ route('admin.pages.store') }}" class="p-8">
            @csrf

            <!-- Title -->
            <div class="form-group">
                <label for="title" class="form-label">
                    Judul Halaman <span class="text-red-500">*</span>
                </label>
                <input type="text" name="title" id="title" value="{{ old('title') }}"
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                       placeholder="Masukkan judul halaman" required>
                @error('title')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Slug -->
            <div class="form-group">
                <label for="slug" class="form-label">
                    Slug <span class="text-gray-500">(opsional)</span>
                </label>
                <input type="text" name="slug" id="slug" value="{{ old('slug') }}"
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                       placeholder="auto-generate dari judul">
                <p class="mt-1 text-xs text-gray-500">URL: /{{ old('slug') ?: 'slug-otomatis' }}</p>
                @error('slug')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Excerpt -->
            <div class="form-group">
                <label for="excerpt" class="form-label">
                    Ringkasan <span class="text-gray-500">(opsional)</span>
                </label>
                <textarea name="excerpt" id="excerpt" rows="2"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          placeholder="Ringkasan singkat halaman">{{ old('excerpt') }}</textarea>
                @error('excerpt')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Content -->
            <div class="form-group">
                <label for="content" class="form-label">
                    Konten <span class="text-red-500">*</span>
                </label>
                <textarea name="content" id="content"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          placeholder="Isi konten halaman">{{ old('content') }}</textarea>
                @error('content')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Featured Image -->
            <div class="form-group">
                <label for="featured_image" class="form-label">
                    Gambar Utama <span class="text-gray-500">(opsional)</span>
                </label>
                <input type="text" name="featured_image" id="featured_image" value="{{ old('featured_image') }}"
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                       placeholder="URL gambar">
                @error('featured_image')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Meta Fields -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="form-group">
                    <label for="meta_title" class="form-label">
                        Meta Title <span class="text-gray-500">(opsional)</span>
                    </label>
                    <input type="text" name="meta_title" id="meta_title" value="{{ old('meta_title') }}"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                           placeholder="Judul untuk SEO">
                </div>

                <div class="form-group">
                    <label for="meta_description" class="form-label">
                        Meta Description <span class="text-gray-500">(opsional)</span>
                    </label>
                    <input type="text" name="meta_description" id="meta_description" value="{{ old('meta_description') }}"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                           placeholder="Deskripsi untuk SEO">
                </div>
            </div>

            <!-- Status & Options -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="form-group">
                    <label for="status" class="form-label">Status</label>
                    <select name="status" id="status" class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
                        <option value="draft" {{ old('status') == 'draft' ? 'selected' : '' }}>Draft</option>
                        <option value="published" {{ old('status') == 'published' ? 'selected' : '' }}>Published</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="sort_order" class="form-label">Urutan</label>
                    <input type="number" name="sort_order" id="sort_order" value="{{ old('sort_order', 0) }}" min="0"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                           placeholder="0">
                </div>

                <div class="form-group flex items-center mt-6">
                    <input type="checkbox" name="is_homepage" id="is_homepage" value="1" {{ old('is_homepage') ? 'checked' : '' }}
                           class="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500">
                    <label for="is_homepage" class="ml-2 text-sm text-gray-700">Jadikan Halaman Utama</label>
                </div>
            </div>

            <!-- Buttons -->
            <div class="mt-8 pt-6 border-t border-gray-200 flex justify-end space-x-4">
                <a href="{{ route('admin.pages.index') }}" class="flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                    Batal
                </a>
                <button type="submit" class="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Simpan Halaman
                </button>
            </div>
        </form>
    </div>
</div>
@endsection

@push('scripts')
<script src="{{ asset('assets/jodit.js') }}"></script>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        if (typeof Jodit !== 'undefined') {
            const editor = new Jodit('#content', {
                height: 400,
                language: 'id',
                toolbar: true,
                image: {
                    maxWidth: 800,
                    resize: true
                },
                buttons: [
                    'source', '|',
                    'bold', 'italic', 'underline', 'strikethrough', '|',
                    'ul', 'ol', '|',
                    'font', 'fontsize', 'brush', 'paragraph', '|',
                    'image', 'table', 'link', '|',
                    'align', 'undo', 'redo', '|',
                    'hr', 'eraser', 'copyformat'
                ]
            });
        }
    });
</script>
@endpush
