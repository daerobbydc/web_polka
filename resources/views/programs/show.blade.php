@extends('layouts.app')

@section('title', $program->name . ' - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))
@section('description', Str::limit($program->description, 160))

@section('content')
{{-- Program Header --}}
<section class="relative py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 overflow-hidden">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
    </div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-12">
            <div class="lg:w-1/2">
                <span class="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4">
                    {{ $program->degree }}
                </span>
                <h1 class="text-4xl md:text-5xl font-bold text-white mb-6">{{ $program->name }}</h1>
                <div class="flex flex-wrap gap-4 text-blue-100">
                    <span class="flex items-center gap-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        {{ $program->duration_years }} Tahun
                    </span>
                    <span class="flex items-center gap-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                        </svg>
                        Program Reguler
                    </span>
                </div>
            </div>
            <div class="lg:w-1/2">
                @if($program->image)
                    <img src="{{ asset('storage/' . $program->image) }}" alt="{{ $program->name }}" class="rounded-2xl shadow-2xl">
                @else
                    <div class="aspect-video bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-2xl shadow-2xl flex items-center justify-center">
                        <span class="text-8xl">🎓</span>
                    </div>
                @endif
            </div>
        </div>
    </div>
</section>

{{-- Program Content --}}
<section class="py-16 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-3 gap-12">
            {{-- Main Content --}}
            <div class="lg:col-span-2">
                <div class="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    {{-- Description --}}
                    <div class="mb-10">
                        <h2 class="text-2xl font-bold text-gray-900 mb-4">Deskripsi Program</h2>
                        <div class="prose prose-lg max-w-none text-gray-700">
                            {!! $program->description !!}
                        </div>
                    </div>

                    {{-- Curriculum --}}
                    @if($program->curriculum)
                    <div class="mb-10">
                        <h2 class="text-2xl font-bold text-gray-900 mb-4">Kurikulum</h2>
                        <div class="prose prose-lg max-w-none text-gray-700">
                            {!! $program->curriculum !!}
                        </div>
                    </div>
                    @endif

                    {{-- Career Prospects --}}
                    @if($program->career_prospects)
                    <div class="mb-10">
                        <h2 class="text-2xl font-bold text-gray-900 mb-4">Prospek Karir</h2>
                        <div class="prose prose-lg max-w-none text-gray-700">
                            {!! $program->career_prospects !!}
                        </div>
                    </div>
                    @endif
                </div>
            </div>

            {{-- Sidebar --}}
            <div class="lg:col-span-1">
                {{-- Info Card --}}
                <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
                    <h3 class="font-bold text-lg text-gray-900 mb-4">Informasi Program</h3>
                    <ul class="space-y-4">
                        <li class="flex items-start gap-3">
                            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                </svg>
                            </div>
                            <div>
                                <p class="font-medium text-gray-900">Durasi</p>
                                <p class="text-sm text-gray-600">{{ $program->duration_years }} Tahun</p>
                            </div>
                        </li>
                        <li class="flex items-start gap-3">
                            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                                </svg>
                            </div>
                            <div>
                                <p class="font-medium text-gray-900">Gelar</p>
                                <p class="text-sm text-gray-600">{{ $program->degree }}</p>
                            </div>
                        </li>
                        <li class="flex items-start gap-3">
                            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                </svg>
                            </div>
                            <div>
                                <p class="font-medium text-gray-900">Status</p>
                                <p class="text-sm text-gray-600">Aktif</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {{-- CTA Card --}}
                <div class="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-lg p-6 text-white">
                    <h3 class="font-bold text-lg mb-2">Tertarik?</h3>
                    <p class="text-blue-100 text-sm mb-6">Daftar sekarang dan mulai perjalanan akademik Anda</p>
                    <a href="{{ url('/kontak') }}" class="block w-full py-3 bg-white text-blue-600 font-bold text-center rounded-xl hover:shadow-lg transition-all duration-300">
                        Daftar Sekarang
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

{{-- Back Button --}}
<section class="py-8 bg-gray-50 border-t border-gray-200">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <a href="{{ url('/program-studi') }}" class="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
            Kembali ke Daftar Program Studi
        </a>
    </div>
</section>
@endsection
