@extends('admin.layout')

@section('title', 'Edit Program Beasiswa - Politeknik Krakatau')

@section('page-title', 'Edit Program Beasiswa')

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
    <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
        <div class="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50">
            <div class="flex items-center">
                <svg class="w-8 h-8 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
                <div>
                    <h3 class="text-xl font-semibold text-gray-900">Edit Program Beasiswa</h3>
                    <p class="text-sm text-gray-600">Perbarui detail program beasiswa</p>
                </div>
            </div>
        </div>

        <form method="POST" action="{{ route('admin.scholarships.update', $scholarship) }}" class="p-6 space-y-6">
            @csrf
            @method('PUT')

            <!-- Title -->
            <div>
                <label for="title" class="block text-sm font-medium text-gray-700 mb-2">Judul Program Beasiswa</label>
                <input type="text" name="title" id="title" value="{{ old('title', $scholarship->title) }}" required
                       class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                       placeholder="Masukkan judul program beasiswa">
                @error('title')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Content -->
            <div>
                <label for="content" class="block text-sm font-medium text-gray-700 mb-2">Deskripsi Program</label>
                <textarea name="content" id="content" required
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                          placeholder="Jelaskan detail program beasiswa, persyaratan, dan informasi penting lainnya">{{ old('content', $scholarship->content) }}</textarea>
                @error('content')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Priority and Published -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label for="priority" class="block text-sm font-medium text-gray-700 mb-2">Prioritas (1-10)</label>
                    <input type="number" name="priority" id="priority" value="{{ old('priority', $scholarship->priority ?? 1) }}" min="1" max="10"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors">
                    <p class="mt-1 text-sm text-gray-500">Angka yang lebih tinggi akan ditampilkan lebih dulu</p>
                    @error('priority')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Status Publikasi</label>
                    <div class="flex items-center space-x-4">
                        <label class="flex items-center">
                            <input type="radio" name="is_published" value="1" {{ old('is_published', $scholarship->is_published) ? 'checked' : '' }}
                                   class="text-green-600 focus:ring-green-500">
                            <span class="ml-2 text-sm text-gray-700">Dipublikasikan</span>
                        </label>
                        <label class="flex items-center">
                            <input type="radio" name="is_published" value="0" {{ old('is_published', $scholarship->is_published) ? '' : 'checked' }}
                                   class="text-gray-600 focus:ring-gray-500">
                            <span class="ml-2 text-sm text-gray-700">Draft</span>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Published At and Expires At -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label for="published_at" class="block text-sm font-medium text-gray-700 mb-2">Tanggal Publikasi</label>
                    <input type="datetime-local" name="published_at" id="published_at"
                           value="{{ old('published_at', $scholarship->published_at ? $scholarship->published_at->format('Y-m-d\TH:i') : '') }}"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors">
                    <p class="mt-1 text-sm text-gray-500">Kosongkan untuk publikasi segera</p>
                    @error('published_at')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label for="expires_at" class="block text-sm font-medium text-gray-700 mb-2">Tanggal Kadaluarsa</label>
                    <input type="datetime-local" name="expires_at" id="expires_at"
                           value="{{ old('expires_at', $scholarship->expires_at ? $scholarship->expires_at->format('Y-m-d\TH:i') : '') }}"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors">
                    <p class="mt-1 text-sm text-gray-500">Kosongkan jika tidak ada batas waktu</p>
                    @error('expires_at')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>
            </div>

            <!-- Submit Buttons -->
            <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <a href="{{ route('admin.scholarships.index') }}"
                   class="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    Batal
                </a>
                <button type="submit"
                        class="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                    Update Program Beasiswa
                </button>
            </div>
        </form>
    </div>
</div>
@endsection

@push('scripts')
<script src="{{ asset('assets/jodit.js') }}"></script>
<script>
    // Auto-generate slug from title
    document.getElementById('title').addEventListener('input', function() {
        const title = this.value;
        // Simple slug generation (you might want to use a more sophisticated method)
        const slug = title.toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim('-');
        // Note: Slug is generated automatically in the controller
    });
    
    // Initialize Jodit Editor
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