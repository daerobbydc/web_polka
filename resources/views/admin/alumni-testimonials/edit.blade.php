@extends('admin.layout')

@section('title', 'Edit Testimoni - Politeknik Krakatau')
@section('page-title', 'Edit Testimoni Alumni')

@push('styles')

@endpush

@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Header --}}
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Kemahasiswaan</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Sunting Testimoni</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leadning-tight">Sunting: {{ $testimonial->name }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.alumni-testimonials.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="testimonialForm"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Simpan Perubahan
                </span>
            </button>
        </div>
    </div>

    <form id="testimonialForm" method="POST" action="{{ route('admin.alumni-testimonials.update', $testimonial) }}" enctype="multipart/form-data" class="space-y-8">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Profile Info --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="md:col-span-2">
                            <label for="name" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Alumni</label>
                            <input type="text" name="name" id="name" value="{{ old('name', $testimonial->name) }}" 
                                   class="input-premium text-lg font-bold" required>
                        </div>

                        <div>
                            <label for="program" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Program Studi</label>
                            <input type="text" name="program" id="program" value="{{ old('program', $testimonial->program) }}" 
                                   class="input-premium" required>
                        </div>

                        <div>
                            <label for="graduation_year" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Tahun Lulus</label>
                            <input type="number" name="graduation_year" id="graduation_year" 
                                   value="{{ old('graduation_year', $testimonial->graduation_year) }}" 
                                   class="input-premium text-center font-bold" required>
                        </div>
                    </div>
                </div>

                {{-- Testimonial Card --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-8 opacity-5">
                        <svg class="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V13H11.017V10C11.017 7.23858 13.2556 5 16.017 5H19.017C20.1216 5 21.017 5.89543 21.017 7V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM5.017 21L5.017 18C5.017 16.8954 5.91243 16 7.017 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H7.017C5.91243 8 5.017 8.89543 5.017 10V13H2.017V10C2.017 7.23858 4.25558 5 7.017 5H10.017C11.1216 5 12.017 5.89543 12.017 7V15C12.017 18.3137 9.33071 21 6.01701 21H5.017Z"/></svg>
                    </div>
                    
                    <label for="message" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-4">Pesan Testimoni</label>
                    <textarea name="message" id="message" rows="8" class="input-premium leading-relaxed relative z-10" required>{{ old('message', $testimonial->message) }}</textarea>
                </div>
            </div>

            {{-- Sidebar --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Photo --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-4">Foto Alumni</h3>
                    
                    <div x-data="{ photoPreview: '{{ $testimonial->photo ? asset('storage/' . $testimonial->photo) : '' }}' }" class="space-y-4">
                        <input type="file" name="photo" id="photo" class="hidden" x-ref="photo" 
                               @change="
                                    const reader = new FileReader();
                                    reader.onload = (e) => { photoPreview = e.target.result; };
                                    reader.readAsDataURL($event.target.files[0]);
                               ">
                        
                        <div class="relative w-full aspect-square group">
                            <div x-show="!photoPreview" @click="$refs.photo.click()" 
                                 class="w-full h-full rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-all">
                                <svg class="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                                <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Pilih Foto</span>
                            </div>

                            <div x-show="photoPreview" class="w-full h-full rounded-xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl relative">
                                <img :src="photoPreview" class="w-full h-full object-cover">
                                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button type="button" @click="$refs.photo.click()" class="bg-white text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">Ubah</button>
                                </div>
                            </div>
                        </div>
                        <p class="text-[10px] text-slate-400 text-center italic leading-relaxed">Format: JPG, PNG • Maks 2MB<br>Gunankan rasio 1:1</p>
                    </div>
                </div>

                {{-- Status --}}
                <div class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6">Administrasi</h3>
                    
                    <div class="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                        <div>
                            <span class="block font-semibold text-emerald-900 dark:text-emerald-400 text-sm">Status</span>
                            <span class="text-xs text-emerald-600 font-black uppercase tracking-widest">
                                {{ $testimonial->is_active ? 'PUBLISHED' : 'HIDDEN' }}
                            </span>
                        </div>
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', $testimonial->is_active) ? 'checked' : '' }}>
                            <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500"></div>
                        </label>
                    </div>
                </div>
            </div>
        </div>



    </form>
</div>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', () => {
        let formChanged = false;
        document.querySelector('form').addEventListener('input', () => formChanged = true);
        window.addEventListener('beforeunload', (e) => {
            if (formChanged) { e.preventDefault(); e.returnValue = ''; }
        });
        document.querySelector('form').addEventListener('submit', () => formChanged = false);
    });
</script>
@endpush
