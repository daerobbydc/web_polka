@extends('admin.layout')

@section('title', 'Detail Program Beasiswa - Politeknik Krakatau')
@section('page-title', 'Detail Program Beasiswa')

@section('content')
<!-- Action Buttons -->
<div class="mb-6 flex justify-between items-center">
    <a href="{{ route('admin.scholarships.index') }}"
       class="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
        Kembali ke Daftar
    </a>
    <div class="flex space-x-2">
        <a href="{{ route('admin.scholarships.edit', $scholarship) }}"
           class="flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
            </svg>
            Edit
        </a>
        <form method="POST" action="{{ route('admin.scholarships.destroy', $scholarship) }}" class="inline" onsubmit="return confirm('Apakah Anda yakin ingin menghapus program beasiswa ini?')">
            @csrf
            @method('DELETE')
            <button type="submit" class="flex items-center px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                </svg>
                Hapus
            </button>
        </form>
    </div>
</div>

<div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
    <div class="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50">
        <div class="flex items-center justify-between">
            <div class="flex items-center">
                <svg class="w-8 h-8 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
                <div>
                    <h3 class="text-xl font-semibold text-gray-900">{{ $scholarship->title }}</h3>
                    <p class="text-sm text-gray-600">{{ $scholarship->slug }}</p>
                </div>
            </div>
            <div class="flex items-center space-x-2">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold
                    @if($scholarship->priority >= 8) bg-red-100 text-red-800
                    @elseif($scholarship->priority >= 6) bg-yellow-100 text-yellow-800
                    @elseif($scholarship->priority >= 4) bg-blue-100 text-blue-800
                    @else bg-gray-100 text-gray-800
                    @endif">
                    Prioritas {{ $scholarship->priority ?? 1 }}
                </span>
                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold
                    {{ $scholarship->is_published ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800' }}">
                    <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 8 8">
                        <circle cx="4" cy="4" r="3"/>
                    </svg>
                    {{ $scholarship->is_published ? 'Dipublikasikan' : 'Draft' }}
                </span>
            </div>
        </div>
    </div>

    <div class="p-6 space-y-6">
        <!-- Content -->
        <div>
            <h4 class="text-lg font-semibold text-gray-900 mb-3">Deskripsi Program</h4>
            <div class="bg-gray-50 rounded-lg p-4">
                <div class="prose prose-sm max-w-none text-gray-700">
                    {!! nl2br(e($scholarship->content)) !!}
                </div>
            </div>
        </div>

        <!-- Metadata -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Informasi Publikasi</h4>
                <div class="space-y-3">
                    <div class="flex justify-between">
                        <span class="text-sm text-gray-600">Tanggal Publikasi:</span>
                        <span class="text-sm font-medium">{{ $scholarship->published_at ? $scholarship->published_at->format('d/m/Y H:i') : '-' }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-sm text-gray-600">Tanggal Kadaluarsa:</span>
                        <span class="text-sm font-medium">{{ $scholarship->expires_at ? $scholarship->expires_at->format('d/m/Y H:i') : '-' }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-sm text-gray-600">Dibuat Oleh:</span>
                        <span class="text-sm font-medium">{{ $scholarship->user->name ?? 'Unknown' }}</span>
                    </div>
                </div>
            </div>

            <div>
                <h4 class="text-lg font-semibold text-gray-900 mb-3">Statistik</h4>
                <div class="space-y-3">
                    <div class="flex justify-between">
                        <span class="text-sm text-gray-600">Dibuat:</span>
                        <span class="text-sm font-medium">{{ $scholarship->created_at->format('d/m/Y H:i') }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-sm text-gray-600">Terakhir Diupdate:</span>
                        <span class="text-sm font-medium">{{ $scholarship->updated_at->format('d/m/Y H:i') }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-sm text-gray-600">ID:</span>
                        <span class="text-sm font-medium">{{ $scholarship->id }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
@endsection
