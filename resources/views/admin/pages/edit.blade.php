@extends('admin.layout')

@section('title', 'Edit Halaman - Politeknik Krakatau')
@section('page-title', 'Edit Halaman')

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
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                </div>
                <div>
                    <h3 class="text-xl font-semibold text-gray-900">Edit Halaman: {{ $page->title }}</h3>
                    <p class="text-sm text-gray-600">Perbarui detail halaman</p>
                </div>
            </div>
        </div>

        <form method="POST" action="{{ route('admin.pages.update', $page) }}" class="p-8">
            @csrf
            @method('PUT')

            <!-- Title -->
            <div class="form-group">
                <label for="title" class="form-label">
                    Judul Halaman <span class="text-red-500">*</span>
                </label>
                <input type="text" name="title" id="title" value="{{ old('title', $page->title) }}"
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all @error('title') border-red-500 @enderror"
                       placeholder="Masukkan judul halaman" required>
                @error('title')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Slug -->
            <div class="form-group">
                <label for="slug" class="form-label">
                    Slug <span class="text-gray-500">(URL halaman)</span>
                </label>
                <input type="text" name="slug" id="slug" value="{{ old('slug', $page->slug) }}"
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all @error('slug') border-red-500 @enderror"
                       placeholder="halaman-baru">
                @error('slug')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
                <p class="mt-1 text-xs text-gray-500">Slug akan otomatis dibuat dari judul jika dikosongkan</p>
            </div>

            <!-- Excerpt -->
            <div class="form-group">
                <label for="excerpt" class="form-label">
                    Ringkasan <span class="text-gray-500">(opsional)</span>
                </label>
                <textarea name="excerpt" id="excerpt" rows="3" maxlength="500"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all @error('excerpt') border-red-500 @enderror"
                          placeholder="Ringkasan singkat tentang halaman ini...">{{ old('excerpt', $page->excerpt) }}</textarea>
                @error('excerpt')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
                <p class="mt-1 text-xs text-gray-500">Maksimal 500 karakter</p>
            </div>

            <!-- Content -->
            <div class="form-group">
                <label for="content" class="form-label">
                    Konten Halaman <span class="text-red-500">*</span>
                </label>
                <textarea name="content" id="content"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all @error('content') border-red-500 @enderror"
                          placeholder="Tulis konten halaman di sini...">{!! old('content', $page->content) !!}</textarea>
                @error('content')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Featured Image -->
            <div class="form-group">
                <label for="featured_image" class="form-label">
                    Gambar Utama <span class="text-gray-500">(opsional)</span>
                </label>
                <input type="text" name="featured_image" id="featured_image" value="{{ old('featured_image', $page->featured_image) }}"
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                       placeholder="URL gambar">
            </div>

            <!-- Meta Fields -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="form-group">
                    <label for="meta_title" class="form-label">
                        Meta Title <span class="text-gray-500">(SEO)</span>
                    </label>
                    <input type="text" name="meta_title" id="meta_title" value="{{ old('meta_title', $page->meta_title) }}" maxlength="60"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                           placeholder="Judul untuk SEO">
                </div>

                <div class="form-group">
                    <label for="meta_description" class="form-label">
                        Meta Description <span class="text-gray-500">(SEO)</span>
                    </label>
                    <textarea name="meta_description" id="meta_description" rows="3" maxlength="160"
                              class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                              placeholder="Deskripsi untuk SEO...">{{ old('meta_description', $page->meta_description) }}</textarea>
                </div>
            </div>

            <!-- Status & Options -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="form-group">
                    <label for="status" class="form-label">Status <span class="text-red-500">*</span></label>
                    <select name="status" id="status" class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
                        <option value="draft" {{ old('status', $page->status) == 'draft' ? 'selected' : '' }}>Draft</option>
                        <option value="published" {{ old('status', $page->status) == 'published' ? 'selected' : '' }}>Published</option>
                    </select>
                    @error('status')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <div class="form-group">
                    <label for="sort_order" class="form-label">Urutan</label>
                    <input type="number" name="sort_order" id="sort_order" value="{{ old('sort_order', $page->sort_order) }}" min="0"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
                </div>

                <div class="form-group flex items-center mt-6">
                    <input type="checkbox" name="is_homepage" id="is_homepage" value="1" {{ old('is_homepage', $page->is_homepage) ? 'checked' : '' }}
                           class="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500">
                    <label for="is_homepage" class="ml-2 text-sm text-gray-700">Jadikan Homepage</label>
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
                    Update Halaman
                </button>
            </div>
        </form>
    </div>
</div>

@push('scripts')
<script src="{{ asset('assets/jodit.js') }}"></script>
<script>
    // Auto-generate slug from title
    document.getElementById('title').addEventListener('input', function() {
        const title = this.value;
        const slug = title.toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim('-');
        document.getElementById('slug').value = slug;
    });

    // Initialize Jodit Editor
    document.addEventListener('DOMContentLoaded', function() {
        console.log('Initializing Jodit...');
        if (typeof Jodit !== 'undefined') {
            console.log('Jodit is available');
            const editor = new Jodit('#content', {
                height: 400,
                language: 'id',
                toolbar: true,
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
            console.log('Jodit initialized successfully');
        } else {
            console.error('Jodit is not loaded');
        }
    });
</script>
@endpush
@endsection
