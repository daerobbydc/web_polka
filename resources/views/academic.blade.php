@extends('layouts.app')

@section('title', 'Akademik - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))

@section('content')
{{-- Header Section --}}
<section class="relative py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 overflow-hidden">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
    </div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center">
            <span class="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4">
                📚 Informasi Akademik
            </span>
            <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">Akademik</h1>
            <p class="text-blue-100 text-lg max-w-2xl mx-auto">
                Kalender akademik dan informasi penting untuk kegiatan belajar mengajar
            </p>
        </div>
    </div>
</section>

{{-- Academic Calendar --}}
<section class="py-16 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-8">Kalender Akademik</h2>

        @if($academicCalendars->count() > 0)
        <div class="grid gap-6">
            @foreach($academicCalendars as $event)
            <div class="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row md:items-center gap-6">
                {{-- Date Badge --}}
                <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex flex-col items-center justify-center text-white">
                    <span class="text-2xl font-bold">{{ $event->start_date->format('d') }}</span>
                    <span class="text-xs uppercase">{{ $event->start_date->format('M') }}</span>
                </div>

                {{-- Content --}}
                <div class="flex-grow">
                    <div class="flex flex-wrap items-center gap-2 mb-2">
                        <span class="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                            {{ $event->academic_year }}
                        </span>
                        <span class="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full capitalize">
                            Semester {{ $event->semester }}
                        </span>
                        <span class="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full capitalize">
                            {{ str_replace('_', ' ', $event->event_type) }}
                        </span>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">{{ $event->title }}</h3>
                    @if($event->description)
                    <p class="text-gray-600">{{ $event->description }}</p>
                    @endif
                </div>

                {{-- Date Range --}}
                <div class="flex-shrink-0 text-sm text-gray-500">
                    <div class="flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                        </svg>
                        @if($event->start_date->format('Y-m-d') === $event->end_date->format('Y-m-d'))
                            {{ $event->start_date->format('d M Y') }}
                        @else
                            {{ $event->start_date->format('d M') }} - {{ $event->end_date->format('d M Y') }}
                        @endif
                    </div>
                </div>
            </div>
            @endforeach
        </div>
        @else
        <div class="text-center py-16 bg-white rounded-2xl shadow-lg">
            <div class="text-6xl mb-4">📅</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Belum Ada Jadwal</h3>
            <p class="text-gray-600">Kalender akademik akan segera diperbarui.</p>
        </div>
        @endif
    </div>
</section>

{{-- Announcements --}}
<section class="py-16 bg-white">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-8">Pengumuman Terkini</h2>

        @if($announcements->count() > 0)
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            @foreach($announcements as $announcement)
            <div class="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                <div class="flex items-center gap-2 mb-4">
                    <span class="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">Penting</span>
                    <span class="text-sm text-gray-500">{{ $announcement->published_at->format('d M Y') }}</span>
                </div>
                <h3 class="font-bold text-lg text-gray-900 mb-2">{{ $announcement->title }}</h3>
                    {!! $announcement->excerpt ?? Str::limit(strip_tags($announcement->content), 120) !!}
            </div>
            @endforeach
        </div>
        @else
        <div class="text-center py-12">
            <p class="text-gray-600">Belum ada pengumuman.</p>
        </div>
        @endif
    </div>
</section>

{{-- Quick Links --}}
<section class="py-16 bg-gradient-to-br from-blue-600 to-indigo-600">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-white mb-4">Layanan Akademik</h2>
            <p class="text-blue-100">Akses layanan akademik yang Anda butuhkan</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            @foreach($services as $service)
            <a href="{{ $service->href }}" class="bg-white/10 backdrop-blur-sm p-6 rounded-2xl text-center hover:bg-white/20 transition-colors">
                <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span class="text-3xl">{{ $service->icon }}</span>
                </div>
                <h3 class="font-bold text-white mb-2">{{ $service->title }}</h3>
                <p class="text-blue-100 text-sm">{{ $service->description }}</p>
            </a>
            @endforeach
        </div>
    </div>
</section>
@endsection
