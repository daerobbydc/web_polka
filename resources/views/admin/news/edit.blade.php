@extends('admin.layout')

@section('title', 'Edit Berita - Politeknik Krakatau')
@section('page-title', 'Edit Berita')

@push('styles')
<link rel="stylesheet" href="{{ asset('assets/jodit.css') }}">
<style>
    .jodit-container {
        border-radius: 12px !important;
        border: 1px solid #e2e8f0 !important;
        overflow: hidden;
    }
    .dark .jodit-container {
        border-color: #334155 !important;
        background: #0f172a !important;
    }
</style>
@endpush



@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Berita</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Sunting Artikel</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Sunting: {{ Str::limit($news->title, 40) }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.news.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="newsForm"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Simpan Perubahan
                </span>
            </button>
        </div>
    </div>

    <form id="newsForm" method="POST" action="{{ route('admin.news.update', $news) }}" enctype="multipart/form-data" class="space-y-8">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Content Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Title Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="mb-6">
                        <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Judul Artikel Berita</label>
                        <input type="text" name="title" id="title" value="{{ old('title', $news->title) }}" 
                               class="input-premium text-xl font-bold placeholder:font-normal" 
                               placeholder="Masukkan judul berita..." required>
                        @error('title') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>

                    <div>
                        <label for="content" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Isi Berita Lengkap</label>
                        <textarea name="content" id="content" required>{{ old('content', $news->content) }}</textarea>
                        @error('content') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>
                </div>

                {{-- Excerpt Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="flex items-center mb-4">
                        <div class="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mr-3 text-emerald-600">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"/></svg>
                        </div>
                        <h3 class="font-bold text-slate-800 dark:text-white text-lg">Ringkasan (Snippet)</h3>
                    </div>
                    <textarea name="excerpt" id="excerpt" rows="3" 
                              class="input-premium resize-none" 
                              placeholder="Ketik ringkasan berita di sini..." required>{{ old('excerpt', $news->excerpt) }}</textarea>
                    <div id="excerpt-counter" class="text-right text-xs text-slate-400 mt-2">0 / 500</div>
                    @error('excerpt') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                </div>
            </div>

            {{-- Sidebar Column --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Publish Settings --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
                        Manajemen Status
                    </h3>
                    
                    <div class="space-y-6">
                        <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                            <div>
                                <span class="block font-semibold text-slate-700 dark:text-slate-200">Terbitkan</span>
                                <span class="text-xs text-slate-500 italic">{{ $news->is_published ? 'Saat ini Online' : 'Saat ini Draf' }}</span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_published" value="1" class="sr-only peer" {{ old('is_published', $news->is_published) ? 'checked' : '' }}>
                                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                        </div>

                        <div>
                            <label for="published_at" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tanggal Publikasi</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                </span>
                                <input type="text" name="published_at" id="published_at" value="{{ old('published_at', $news->published_at ? $news->published_at->format('Y-m-d H:i') : '') }}"
                                       class="datepicker input-premium pl-10 text-sm" placeholder="Pilih Tanggal...">
                            </div>
                            @error('published_at') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>
                    </div>
                </div>

                {{-- Image Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-4 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                        Thumbnail Berita
                    </h3>
                    
                    <div x-data="{ photoName: null, photoPreview: '{{ $news->image ? asset('storage/' . $news->image) : '' }}' }" class="space-y-4">
                        <input type="file" name="image" id="image" class="hidden" x-ref="photo"
                               @change="
                                    photoName = $event.target.files[0].name;
                                    const reader = new FileReader();
                                    reader.onload = (e) => { photoPreview = e.target.result; };
                                    reader.readAsDataURL($event.target.files[0]);
                               ">
                        
                        <div class="relative group">
                            <div x-show="!photoPreview" @click="$refs.photo.click()" 
                                 class="aspect-video w-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 bg-slate-50 dark:bg-slate-900/30 transition-all text-center p-3">
                                <svg class="w-10 h-10 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                                <span class="text-xs font-medium text-slate-500">Pilih Foto Thumbnail</span>
                            </div>

                            <div x-show="photoPreview" class="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 relative">
                                <img :src="photoPreview" class="w-full h-full object-cover">
                                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button type="button" @click="$refs.photo.click()" class="bg-white text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">Ganti Gambar</button>
                                </div>
                            </div>
                        </div>
                        <p class="text-[10px] text-slate-400 text-center uppercase tracking-widest font-bold">PNG, JPG, BMP • Maks 5MB</p>
                        @error('image') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                    </div>
                </div>
            </div>
        </div>

        {{-- Actions at top --}}

    </form>
</div>
@endsection

@push('scripts')
<script src="{{ asset('assets/jodit.js') }}"></script>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        // Initialize Jodit Editor
        if (typeof Jodit !== 'undefined') {
            const editor = new Jodit('#content', {
                height: 500,
                language: 'id',
                theme: document.body.classList.contains('dark') ? 'dark' : 'default',
                toolbarAdaptive: false,
                buttons: [
                    'bold', 'italic', 'underline', 'strikethrough', '|',
                    'font', 'fontsize', 'brush', 'paragraph', '|',
                    'ul', 'ol', '|',
                    'align', '|',
                    'link', 'image', 'table', '|',
                    'undo', 'redo', '|',
                    'source', 'fullsize'
                ],
                uploader: {
                    insertImageAsBase64URI: true
                }
            });
        }

        // Initialize Flatpickr
        flatpickr(".datepicker", {
            enableTime: true,
            dateFormat: "Y-m-d H:i",
            time_24hr: true,
            locale: "id",
            allowInput: true
        });

        // Excerpt character counter
        const excerpt = document.getElementById('excerpt');
        const counter = document.getElementById('excerpt-counter');
        
        const updateCounter = () => {
            const length = excerpt.value.length;
            counter.textContent = `${length} / 500`;
            counter.classList.toggle('text-red-500', length > 450);
            counter.classList.toggle('font-bold', length > 450);
        };
        
        excerpt.addEventListener('input', updateCounter);
        updateCounter();

        // Prevent unintentional exit
        let formChanged = false;
        const form = document.querySelector('form');
        form.addEventListener('input', () => formChanged = true);
        
        window.addEventListener('beforeunload', (e) => {
            if (formChanged) {
                e.preventDefault();
                e.returnValue = '';
            }
        });
        
        form.addEventListener('submit', () => formChanged = false);
    });
</script>
@endpush
