@extends('admin.layout')

@section('title', 'Edit Dosen - Politeknik Krakatau')
@section('page-title', 'Edit Data Dosen')

@push('styles')
@endpush


@section('content')
    <div class="max-w-6xl mx-auto pb-20">
        {{-- Sticky Top Header --}}
        <div class="sticky-header flex items-center justify-between" id="topHeader">
            <div>
                <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                    <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Akademik</span>
                    <span class="text-slate-300">/</span>
                    <span class="text-slate-400">Sunting Profil Dosen</span>
                </div>
                <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Sunting: {{ $lecturer->name }}</h2>
            </div>
            
            <div class="flex items-center gap-4">
                <a href="{{ route('admin.lecturers.index') }}"
                    class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                    Batalkan
                </a>
                
                <button type="submit" form="lecturerForm"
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

        <form id="lecturerForm" method="POST" action="{{ route('admin.lecturers.update', $lecturer) }}" enctype="multipart/form-data"
            class="space-y-8">
            @csrf
            @method('PUT')

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {{-- Personal & Academic Column --}}
                <div class="lg:col-span-8 space-y-6">
                    {{-- Biodata Card --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="flex items-center mb-6">
                            <div
                                class="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-3 text-blue-600">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-bold text-slate-800 dark:text-white">Biodata Personal</h3>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="md:col-span-2">
                                <label for="name"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Lengkap
                                    & Gelar</label>
                                <input type="text" name="name" id="name" value="{{ old('name', $lecturer->name) }}"
                                    class="input-premium text-lg font-bold" required>
                            </div>

                            <div>
                                <label for="nip"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">NIP /
                                    NIDN</label>
                                <input type="text" name="nip" id="nip" value="{{ old('nip', $lecturer->nip) }}"
                                    class="input-premium font-mono" required>
                            </div>

                            <div>
                                <label for="gender"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Jenis
                                    Kelamin</label>
                                <select name="gender" id="gender" class="input-premium" required>
                                    <option value="L" {{ old('gender', $lecturer->gender) == 'L' ? 'selected' : '' }}>
                                        Laki-laki</option>
                                    <option value="P" {{ old('gender', $lecturer->gender) == 'P' ? 'selected' : '' }}>
                                        Perempuan</option>
                                </select>
                            </div>

                            <div class="md:col-span-2">
                                <label for="birth_date"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Tanggal
                                    Lahir</label>
                                <input type="date" name="birth_date" id="birth_date"
                                    value="{{ old('birth_date', $lecturer->birth_date ? $lecturer->birth_date->format('Y-m-d') : '') }}"
                                    class="input-premium">
                            </div>
                        </div>
                    </div>

                    {{-- Contact & Affiliation Card --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="flex items-center mb-6">
                            <div
                                class="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mr-3 text-indigo-600">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-bold text-slate-800 dark:text-white">Kontak & Institusi</h3>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label for="email"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Email
                                    Institusi</label>
                                <input type="email" name="email" id="email" value="{{ old('email', $lecturer->email) }}"
                                    class="input-premium" required>
                            </div>
                            <div>
                                <label for="phone"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nomor
                                    Telepon</label>
                                <input type="text" name="phone" id="phone" value="{{ old('phone', $lecturer->phone) }}"
                                    class="input-premium">
                            </div>
                            <div>
                                <label for="program_id"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Homebase
                                    Prodi</label>
                                <select name="program_id" id="program_id" class="input-premium" required>
                                    @foreach($programs as $program)
                                        <option value="{{ $program->id }}" {{ old('program_id', $lecturer->program_id) == $program->id ? 'selected' : '' }}>
                                            {{ $program->name }}
                                        </option>
                                    @endforeach
                                </select>
                            </div>
                            <div>
                                <label for="position"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Jabatan
                                    Fungsional</label>
                                <input type="text" name="position" id="position"
                                    value="{{ old('position', $lecturer->position) }}" class="input-premium">
                            </div>
                        </div>
                    </div>

                    {{-- Background --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                        <div class="space-y-6">
                            <div>
                                <label for="education"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Pendidikan
                                    Terakhir</label>
                                <input type="text" name="education" id="education"
                                    value="{{ old('education', $lecturer->education) }}" class="input-premium">
                            </div>
                            <div>
                                <label for="bio"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Biografi</label>
                                <textarea name="bio" id="bio" rows="4"
                                    class="input-premium">{{ old('bio', $lecturer->bio) }}</textarea>
                            </div>
                            <div>
                                <label for="address"
                                    class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Alamat
                                    Dominisili</label>
                                <textarea name="address" id="address" rows="2"
                                    class="input-premium">{{ old('address', $lecturer->address) }}</textarea>
                            </div>
                        </div>
                    </div>
                </div>

                {{-- Sidebar --}}
                <div class="lg:col-span-4 space-y-6">
                    {{-- Photo --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <h3 class="font-bold text-slate-800 dark:text-white mb-4">Pas Foto</h3>

                        <div x-data="{ photoPreview: '{{ $lecturer->photo_url }}' }" class="space-y-4">
                            <input type="file" name="photo" id="photo" class="hidden" x-ref="photo" @change="
                                        const reader = new FileReader();
                                        reader.onload = (e) => { photoPreview = e.target.result; };
                                        reader.readAsDataURL($event.target.files[0]);
                                   ">

                            <div class="relative w-full aspect-square group">
                                <div x-show="!photoPreview" @click="$refs.photo.click()"
                                    class="w-full h-full rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-all overflow-hidden bg-slate-50 dark:bg-slate-900/10">
                                    <svg class="w-12 h-12 text-slate-300 mb-2" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pilih
                                        Foto</span>
                                </div>

                                <div x-show="photoPreview"
                                    class="w-full h-full rounded-xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl relative bg-slate-100">
                                    <img :src="photoPreview" class="w-full h-full object-cover">
                                    <div
                                        class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button type="button" @click="$refs.photo.click()"
                                            class="bg-white text-slate-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">Ubah
                                            Foto</button>
                                    </div>
                                </div>
                            </div>
                            @error('photo')
                                <p class="text-red-500 text-[10px] font-bold mt-2 text-center">{{ $message }}</p>
                            @enderror
                            <p class="text-[10px] text-slate-400 text-center leading-relaxed">Klik gambar untuk mengganti
                                pas foto dosen.</p>
                        </div>

                    </div>

                    {{-- Status --}}
                    <div
                        class="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                        <h3 class="font-bold text-slate-800 dark:text-white mb-6">Status Keaktifan</h3>

                        <div
                            class="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
                            <div>
                                <span class="block font-semibold text-emerald-900 dark:text-emerald-400">Status</span>
                                <span class="text-xs text-emerald-600 font-bold uppercase tracking-widest">
                                    {{ $lecturer->is_active ? 'Aktif' : 'Non-Aktif' }}
                                </span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', $lecturer->is_active) ? 'checked' : '' }}>
                                <div
                                    class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500">
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Actions moved to Top Header --}}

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
