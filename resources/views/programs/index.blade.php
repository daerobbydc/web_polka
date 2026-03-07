@extends('layouts.app')

@section('title', 'Program Studi - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))

@section('content')
{{-- Header Section --}}
<section class="relative py-16 md:py-20 bg-gradient-hero overflow-hidden">
    <div class="absolute inset-0 bg-grid-pattern opacity-30"></div>
    <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
    <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center reveal">
            <span class="badge glass text-white mb-4">🎓 Pendidikan Vokasi</span>
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Program Studi</h1>
            <p class="text-blue-100 text-lg max-w-2xl mx-auto">
                Pilihan program studi unggulan dengan kurikulum berbasis industri dan praktik langsung
            </p>
        </div>
    </div>
</section>

{{-- Programs Grid --}}
<section class="py-12 md:py-16 bg-slate-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        @if($programs->count() > 0)
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                @foreach($programs as $program)
                <div class="card-modern overflow-hidden flex flex-col reveal" style="transition-delay: {{ $loop->index * 100 }}ms;">
                    {{-- Image --}}
                    <div class="relative h-48 overflow-hidden group">
                        @if($program->image)
                            <img data-src="{{ asset('storage/' . $program->image) }}" alt="{{ $program->name }}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                        @else
                            <div class="w-full h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center">
                                <span class="text-5xl">🎓</span>
                            </div>
                        @endif
                        <div class="absolute top-4 right-4">
                            <span class="badge glass text-white text-xs">{{ $program->degree }}</span>
                        </div>
                    </div>

                    {{-- Content --}}
                    <div class="p-6 flex flex-col flex-grow">
                        <div class="flex items-center gap-2 text-sm text-slate-500 mb-3">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            {{ $program->duration_years }} Tahun
                        </div>
                        <h2 class="font-bold text-xl text-slate-900 mb-3 hover:text-blue-600 transition-colors">{{ $program->name }}</h2>
                        <p class="text-slate-600 text-sm line-clamp-3 mb-4 flex-grow">
                            {!! Str::limit(strip_tags($program->description), 120) !!}
                        </p>
                        <a href="{{ url('/program-studi/' . $program->slug) }}" class="btn btn-primary w-full justify-center">
                            Lihat Detail
                            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                        </a>
                    </div>
                </div>
                @endforeach
            </div>
        @else
            <div class="text-center py-16 reveal">
                <div class="text-6xl mb-4">📚</div>
                <h3 class="text-xl font-semibold text-slate-900 mb-2">Belum Ada Program Studi</h3>
                <p class="text-slate-600">Program studi akan segera ditambahkan.</p>
            </div>
        @endif
    </div>
</section>

{{-- CTA Section --}}
<section class="py-12 md:py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
        <h2 class="text-2xl sm:text-3xl font-bold text-white mb-4">Tertarik dengan Program Kami?</h2>
        <p class="text-blue-100 mb-8">Dapatkan informasi lengkap tentang pendaftaran dan persyaratan</p>
        <a href="{{ url('/kontak') }}" class="btn btn-lg bg-white text-blue-600 hover:bg-slate-100 hover-lift">
            Hubungi Kami
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </a>
    </div>
</section>
@endsection
