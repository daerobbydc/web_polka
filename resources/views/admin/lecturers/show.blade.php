@extends('admin.layout')

@section('title', 'Detail Dosen - Politeknik Krakatau')

@section('page-title', 'Detail Data Dosen')

@push('styles')
<style>
    .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
    
    /* Animations */
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
        opacity: 0;
    }
</style>
@endpush

@section('content')
<div class="max-w-5xl mx-auto space-y-6">
    <!-- Header Actions -->
    <div class="flex justify-between items-center mb-4">
        <a href="{{ route('admin.lecturers.index') }}" class="inline-flex items-center text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
            <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Kembali ke Daftar Dosen
        </a>
        <div class="flex space-x-3">
            <a href="{{ route('admin.lecturers.edit', $lecturer) }}" class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
                Edit Data
            </a>
        </div>
    </div>

    <!-- Profile Header Card -->
    <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover animate-fade-in">
        <div class="h-32 bg-gradient-to-r from-blue-600 to-indigo-700"></div>
        <div class="px-8 pb-8 -mt-12">
            <div class="flex flex-col md:flex-row items-end md:items-center gap-6">
                <div class="relative">
                    <img src="{{ $lecturer->photo_url }}" alt="{{ $lecturer->name }}" class="w-32 h-32 rounded-xl object-cover border-4 border-white shadow-md">
                    <span class="absolute bottom-2 right-2 w-5 h-5 {{ $lecturer->is_active ? 'bg-green-500' : 'bg-red-500' }} border-2 border-white rounded-full"></span>
                </div>
                <div class="flex-1 mt-4 md:mt-0">
                    <h1 class="text-3xl font-bold text-gray-900">{{ $lecturer->name }}</h1>
                    <div class="flex flex-wrap items-center gap-3 mt-1">
                        <span class="text-lg text-gray-600">{{ $lecturer->position ?: 'Dosen' }}</span>
                        <span class="text-gray-300">•</span>
                        <span class="text-blue-600 font-medium">{{ $lecturer->program->name ?? ($lecturer->department ?: '-') }}</span>
                    </div>
                </div>
                <div class="mb-2">
                    <span class="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold {{ $lecturer->is_active ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200' }}">
                        {{ $lecturer->is_active ? 'Status: Aktif' : 'Status: Tidak Aktif' }}
                    </span>
                </div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Sidebar Info -->
        <div class="lg:col-span-1 space-y-6">
            <!-- Contact Card -->
            <div class="bg-white rounded-xl shadow-md p-6 card-hover animate-fade-in" style="animation-delay: 0.1s">
                <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                    Kontak & Identitas
                </h3>
                <div class="space-y-4">
                    <div>
                        <p class="text-xs text-gray-400 uppercase font-bold tracking-wider">NIP</p>
                        <p class="text-gray-900 font-medium">{{ $lecturer->nip }}</p>
                    </div>
                    <div>
                        <p class="text-xs text-gray-400 uppercase font-bold tracking-wider">Email</p>
                        <p class="text-gray-900 font-medium break-all">{{ $lecturer->email }}</p>
                    </div>
                    <div>
                        <p class="text-xs text-gray-400 uppercase font-bold tracking-wider">Telepon</p>
                        <p class="text-gray-900 font-medium">{{ $lecturer->phone ?: '-' }}</p>
                    </div>
                </div>
            </div>

            <!-- Meta Card -->
            <div class="bg-white rounded-xl shadow-md p-6 card-hover animate-fade-in" style="animation-delay: 0.2s">
                <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <svg class="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Informasi Lainnya
                </h3>
                <div class="space-y-4">
                    <div>
                        <p class="text-xs text-gray-400 uppercase font-bold tracking-wider">Jenis Kelamin</p>
                        <p class="text-gray-900 font-medium">{{ $lecturer->gender === 'L' ? 'Laki-laki' : ($lecturer->gender === 'P' ? 'Perempuan' : '-') }}</p>
                    </div>
                    <div>
                        <p class="text-xs text-gray-400 uppercase font-bold tracking-wider">Tanggal Lahir</p>
                        <p class="text-gray-900 font-medium">{{ $lecturer->birth_date ? $lecturer->birth_date->format('d F Y') : '-' }}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Main Content Info -->
        <div class="lg:col-span-2 space-y-6">
            <!-- Education Card -->
            <div class="bg-white rounded-xl shadow-md p-8 card-hover animate-fade-in" style="animation-delay: 0.3s">
                <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <svg class="w-6 h-6 mr-2 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                    </svg>
                    Pendidikan
                </h3>
                <p class="text-gray-700 text-lg">{{ $lecturer->education ?: 'Informasi pendidikan tidak tersedia.' }}</p>
            </div>

            <!-- Biography Card -->
            <div class="bg-white rounded-xl shadow-md p-8 card-hover animate-fade-in" style="animation-delay: 0.4s">
                <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <svg class="w-6 h-6 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                    Biografi
                </h3>
                <div class="prose prose-blue max-w-none text-gray-600 italic">
                    {!! nl2br(e($lecturer->bio)) ?: 'Dosen belum menambahkan biografi.' !!}
                </div>
            </div>

            <!-- Address Card -->
            <div class="bg-white rounded-xl shadow-md p-8 card-hover animate-fade-in" style="animation-delay: 0.5s">
                <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <svg class="w-6 h-6 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    </svg>
                    Alamat
                </h3>
                <p class="text-gray-700 leading-relaxed">{{ $lecturer->address ?: 'Alamat tidak tersedia.' }}</p>
            </div>
        </div>
    </div>
</div>
@endsection
