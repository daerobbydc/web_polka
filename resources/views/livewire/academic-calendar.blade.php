<?php

use Livewire\Volt\Component;
use App\Models\AcademicCalendar;

new class extends Component {
    public $year = '';
    public $semester = '';

    public function with()
    {
        $query = AcademicCalendar::where('is_active', true);

        if ($this->year) {
            $query->where('academic_year', $this->year);
        }

        if ($this->semester) {
            $query->where('semester', $this->semester);
        }

        return [
            'events' => $query->orderBy('start_date')->get(),
            'years' => AcademicCalendar::select('academic_year')->distinct()->orderBy('academic_year', 'desc')->pluck('academic_year'),
        ];
    }
}; ?>

<div class="space-y-8 animate-fadeIn">
    {{-- Filters --}}
    <div class="flex flex-wrap gap-4 items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div class="flex-grow md:flex-grow-0 min-w-[150px]">
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 pl-1">Tahun Akademik</label>
            <select wire:model.live="year" class="w-full bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500">
                <option value="">Semua Tahun</option>
                @foreach($years as $y)
                    <option value="{{ $y }}">{{ $y }}</option>
                @endforeach
            </select>
        </div>
        <div class="flex-grow md:flex-grow-0 min-w-[150px]">
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 pl-1">Semester</label>
            <select wire:model.live="semester" class="w-full bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500">
                <option value="">Semua Semester</option>
                <option value="ganjil">Ganjil</option>
                <option value="genap">Genap</option>
                <option value="antara">Antara</option>
            </select>
        </div>
    </div>

    @if($events->count() > 0)
    <div class="grid gap-6">
        @foreach($events as $event)
        <div class="bg-white rounded-3xl shadow-premium p-6 flex flex-col md:flex-row md:items-center gap-6 border border-slate-50 hover:border-blue-200 transition-all group reveal">
            {{-- Date Badge --}}
            <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[1.5rem] flex flex-col items-center justify-center text-white shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform">
                <span class="text-2xl font-black leading-none">{{ $event->start_date->format('d') }}</span>
                <span class="text-[10px] font-black uppercase tracking-tighter opacity-80">{{ $event->start_date->format('M') }}</span>
            </div>

            {{-- Content --}}
            <div class="flex-grow">
                <div class="flex flex-wrap items-center gap-2 mb-3">
                    <span class="px-3 py-1 bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-100">
                        {{ $event->academic_year }}
                    </span>
                    <span class="px-3 py-1 bg-indigo-50 text-indigo-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-indigo-100">
                        Semester {{ $event->semester }}
                    </span>
                    <span class="px-3 py-1 bg-slate-100 text-slate-500 text-[9px] font-black uppercase tracking-widest rounded-full">
                        {{ str_replace('_', ' ', $event->event_type) }}
                    </span>
                </div>
                <h3 class="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{{ $event->title }}</h3>
                @if($event->description)
                <p class="text-slate-500 text-sm leading-relaxed">{{ $event->description }}</p>
                @endif
            </div>

            {{-- Date Range --}}
            <div class="flex-shrink-0 text-sm text-slate-400 bg-slate-50 px-4 py-3 rounded-2xl">
                <div class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    <span class="font-bold text-slate-700">
                        @if($event->start_date->format('Y-m-d') === $event->end_date->format('Y-m-d'))
                            {{ $event->start_date->translatedFormat('d M Y') }}
                        @else
                            {{ $event->start_date->format('d M') }} - {{ $event->end_date->format('d M Y') }}
                        @endif
                    </span>
                </div>
            </div>
        </div>
        @endforeach
    </div>
    @else
    <div class="text-center py-24 bg-white rounded-[2.5rem] shadow-sm border border-slate-100">
        <div class="text-6xl mb-4">📅</div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">Tidak Ada Jadwal Ditemukan</h3>
        <p class="text-slate-500 max-w-sm mx-auto">Silakan pilih kriteria filter yang lain atau hubungi bagian akademik.</p>
        <button wire:click="$set('year', ''); $set('semester', '');" class="mt-6 text-blue-600 font-bold hover:underline">Reset Filter</button>
    </div>
    @endif
</div>
