@extends('admin.layout')

@section('title', 'Tambah Program Beasiswa - Politeknik Krakatau')

@section('page-title', 'Tambah Program Beasiswa')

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
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
                <div>
                    <h3 class="text-xl font-semibold text-gray-900">Form Program Beasiswa Baru</h3>
                    <p class="text-sm text-gray-600">Isi detail program beasiswa dengan lengkap</p>
                </div>
            </div>
        </div>

        <form method="POST" action="{{ route('admin.scholarships.store') }}" class="p-6 space-y-6">
            @csrf

            <!-- Title -->
            <div>
                <label for="title" class="block text-sm font-medium text-gray-700 mb-2">Judul Program Beasiswa</label>
                <input type="text" name="title" id="title" value="{{ old('title') }}" required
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
                          placeholder="Jelaskan detail program beasiswa, persyaratan, dan informasi penting lainnya">{{ old('content') }}</textarea>
                @error('content')
                    <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                @enderror
            </div>

            <!-- Priority and Published -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label for="priority" class="block text-sm font-medium text-gray-700 mb-2">Prioritas (1-10)</label>
                    <input type="number" name="priority" id="priority" value="{{ old('priority', 1) }}" min="1" max="10"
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
                            <input type="radio" name="is_published" value="1" {{ old('is_published', true) ? 'checked' : '' }}
                                   class="text-green-600 focus:ring-green-500">
                            <span class="ml-2 text-sm text-gray-700">Dipublikasikan</span>
                        </label>
                        <label class="flex items-center">
                            <input type="radio" name="is_published" value="0" {{ old('is_published') ? '' : 'checked' }}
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
                    <input type="datetime-local" name="published_at" id="published_at" value="{{ old('published_at') }}"
                           class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors">
                    <p class="mt-1 text-sm text-gray-500">Kosongkan untuk publikasi segera</p>
                    @error('published_at')
                        <p class="mt-1 text-sm text-red-600">{{ $message }}</p>
                    @enderror
                </div>

                <div>
                    <label for="expires_at" class="block text-sm font-medium text-gray-700 mb-2">Tanggal Kadaluarsa</label>
                    <input type="datetime-local" name="expires_at" id="expires_at" value="{{ old('expires_at') }}"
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
                    Simpan Program Beasiswa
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