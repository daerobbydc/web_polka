@extends('admin.layout')

@section('title', 'Edit Event Kalender Akademik - Politeknik Krakatau')
@section('page-title', 'Edit Event Jadwal')

@push('styles')
@endpush

@section('content')
<div class="max-w-6xl mx-auto pb-20">
    {{-- Breadcrumb & Back --}}
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/40 rounded">Kalender</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Sunting Event</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">Sunting: {{ $academicCalendar->title }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.academic-calendars.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="calendarForm"
                class="relative px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl transition-all shadow-xl shadow-indigo-500/20 active:scale-95 group overflow-hidden">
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

    <form id="calendarForm" method="POST" action="{{ route('admin.academic-calendars.update', $academicCalendar) }}" class="space-y-8 animate-fade-in">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Info Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Basic Details Card --}}
                <div class="card-premium">
                    <div class="space-y-6">
                        <div>
                            <label for="title" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Kegiatan / Event</label>
                            <input type="text" name="title" id="title" value="{{ old('title', $academicCalendar->title) }}" 
                                   class="input-premium" 
                                   placeholder="Contoh: Pengisian KRS Mahasiswa Lama" required>
                            @error('title') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label for="start_date" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 text-blue-500">Tanggal Mulai</label>
                                <input type="text" name="start_date" id="start_date" value="{{ old('start_date', $academicCalendar->start_date->format('Y-m-d')) }}" 
                                       class="datepicker input-premium" required>
                                @error('start_date') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                            </div>
                            <div>
                                <label for="end_date" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2 text-rose-500">Tanggal Selesai</label>
                                <input type="text" name="end_date" id="end_date" value="{{ old('end_date', $academicCalendar->end_date->format('Y-m-d')) }}" 
                                       class="datepicker input-premium" required>
                                @error('end_date') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                            </div>
                        </div>

                        <div>
                            <label for="description" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Deskripsi Detail (Opsional)</label>
                            <textarea name="description" id="description" rows="4" 
                                      class="input-premium resize-none" 
                                      placeholder="Berikan informasi tambahan mengenai kegiatan ini...">{{ old('description', $academicCalendar->description) }}</textarea>
                            @error('description') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>
                    </div>
                </div>
            </div>

            {{-- Sidebar Column --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Classification Card --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                        Klasifikasi Event
                    </h3>
                    
                    <div class="space-y-6">
                        <div>
                            <label for="event_type" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tipe Kegiatan</label>
                            <select name="event_type" id="event_type" class="input-premium py-2 text-sm" required>
                                <option value="">-- Pilih Tipe --</option>
                                <option value="registration" {{ old('event_type', $academicCalendar->event_type) == 'registration' ? 'selected' : '' }}>Pendaftaran</option>
                                <option value="lecture" {{ old('event_type', $academicCalendar->event_type) == 'lecture' ? 'selected' : '' }}>Perkuliahan</option>
                                <option value="mid_exam" {{ old('event_type', $academicCalendar->event_type) == 'mid_exam' ? 'selected' : '' }}>UTS</option>
                                <option value="final_exam" {{ old('event_type', $academicCalendar->event_type) == 'final_exam' ? 'selected' : '' }}>UAS</option>
                                <option value="holiday" {{ old('event_type', $academicCalendar->event_type) == 'holiday' ? 'selected' : '' }}>Libur</option>
                                <option value="graduation" {{ old('event_type', $academicCalendar->event_type) == 'graduation' ? 'selected' : '' }}>Wisuda</option>
                                <option value="other" {{ old('event_type', $academicCalendar->event_type) == 'other' ? 'selected' : '' }}>Lainnya</option>
                            </select>
                            @error('event_type') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div>
                            <label for="academic_year" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Tahun Akademik</label>
                            <input type="text" name="academic_year" id="academic_year" value="{{ old('academic_year', $academicCalendar->academic_year) }}" 
                                   class="input-premium py-2 text-sm" 
                                   placeholder="2024/2025" required>
                            @error('academic_year') <p class="text-red-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div>
                            <label for="semester" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Semester</label>
                            <select name="semester" id="semester" class="input-premium py-2 text-sm" required>
                                <option value="ganjil" {{ old('semester', $academicCalendar->semester) == 'ganjil' ? 'selected' : '' }}>Ganjil</option>
                                <option value="genap" {{ old('semester', $academicCalendar->semester) == 'genap' ? 'selected' : '' }}>Genap</option>
                            </select>
                        </div>
                    </div>
                </div>

                {{-- Settings Card --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        Pengaturan
                    </h3>
                    
                    <div class="space-y-6">
                        <div>
                            <label for="priority" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Prioritas Tampilan</label>
                            <input type="number" name="priority" id="priority" value="{{ old('priority', $academicCalendar->priority) }}" min="0" 
                                   class="input-premium py-2 text-sm" required>
                            <p class="text-[10px] text-slate-400 mt-1 italic">*Angka kecil tampil lebih dulu</p>
                        </div>

                        <div class="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                            <div>
                                <span class="block font-semibold text-slate-700 dark:text-slate-200 text-sm">Aktif</span>
                                <span class="text-xs text-slate-500 italic">Tampilkan di kalender publik</span>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" name="is_active" value="1" class="sr-only peer" {{ old('is_active', $academicCalendar->is_active) ? 'checked' : '' }}>
                                <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-600"></div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>


    </form>
</div>
@endsection
