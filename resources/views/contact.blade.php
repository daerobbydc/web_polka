@extends('layouts.app')

@section('title', 'Kontak Kami - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))

@section('content')
{{-- Header Section --}}
<section class="relative py-16 md:py-20 bg-gradient-hero overflow-hidden">
    <div class="absolute inset-0 bg-grid-pattern opacity-30"></div>
    <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
    <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center reveal">
            <span class="badge glass text-white mb-4">📞 Hubungi Kami</span>
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Kontak Kami</h1>
            <p class="text-blue-100 text-lg max-w-2xl mx-auto">
                Kami siap membantu Anda. Hubungi kami melalui berbagai kanal yang tersedia
            </p>
        </div>
    </div>
</section>

{{-- Contact Info & Form --}}
<section class="py-12 md:py-16 bg-slate-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {{-- Contact Information --}}
            <div class="reveal">
                <h2 class="text-2xl font-bold text-slate-800 mb-6">Informasi Kontak</h2>

                <div class="space-y-4">
                    @foreach($contactInfos as $contact)
                    <div class="card-modern p-5 flex items-start gap-4 group">
                        <div class="icon-box icon-box-sm shrink-0 group-hover:rotate-6 transition-transform">
                            @switch($contact->type)
                                @case('phone')
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                                    @break
                                @case('email')
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                                    @break
                                @case('address')
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                    @break
                                @default
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            @endswitch
                        </div>
                        <div>
                            <h3 class="font-semibold text-slate-900 capitalize">{{ $contact->type }}</h3>
                            <p class="text-slate-600 mt-1">{{ $contact->value }}</p>
                        </div>
                    </div>
                    @endforeach
                </div>

                {{-- Social Media --}}
                <div class="mt-8">
                    <h3 class="font-semibold text-slate-900 mb-4">Ikuti Kami</h3>
                    <div class="flex gap-3">
                        @if($settings['social_facebook'] ?? false)
                        <a href="{{ $settings['social_facebook'] }}" target="_blank" class="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 hover:-translate-y-1 transition-all" data-tooltip="Facebook">
                            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        </a>
                        @endif
                        @if($settings['social_instagram'] ?? false)
                        <a href="{{ $settings['social_instagram'] }}" target="_blank" class="w-12 h-12 bg-pink-600 text-white rounded-xl flex items-center justify-center hover:bg-pink-700 hover:-translate-y-1 transition-all" data-tooltip="Instagram">
                            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg>
                        </a>
                        @endif
                        @if($settings['social_twitter'] ?? false)
                        <a href="{{ $settings['social_twitter'] }}" target="_blank" class="w-12 h-12 bg-sky-500 text-white rounded-xl flex items-center justify-center hover:bg-sky-600 hover:-translate-y-1 transition-all" data-tooltip="Twitter">
                            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                        </a>
                        @endif
                    </div>
                </div>
            </div>

            {{-- Contact Form --}}
            <div class="reveal" style="transition-delay: 100ms;">
                <h2 class="text-2xl font-bold text-slate-800 mb-6">Kirim Pesan</h2>

                <form id="contactForm" action="{{ url('/api/contacts') }}" method="POST" class="card-modern p-6 md:p-8" data-validate data-ajax data-success-message="Pesan berhasil dikirim!">
                    @csrf
                    <div class="grid md:grid-cols-2 gap-4 mb-4">
                        <div class="form-group">
                            <label for="firstName" class="form-label">Nama Depan</label>
                            <input type="text" name="firstName" id="firstName" required class="form-input" placeholder="John">
                        </div>
                        <div class="form-group">
                            <label for="lastName" class="form-label">Nama Belakang</label>
                            <input type="text" name="lastName" id="lastName" required class="form-input" placeholder="Doe">
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="email" class="form-label">Email</label>
                        <input type="email" name="email" id="email" required class="form-input" placeholder="john@example.com">
                    </div>

                    <div class="form-group">
                        <label for="phone" class="form-label">Nomor Telepon</label>
                        <input type="tel" name="phone" id="phone" class="form-input" placeholder="08123456789">
                    </div>

                    <div class="form-group">
                        <label for="subject" class="form-label">Subjek</label>
                        <input type="text" name="subject" id="subject" required class="form-input" placeholder="Pertanyaan tentang...">
                    </div>

                    <div class="form-group">
                        <label for="message" class="form-label">Pesan</label>
                        <textarea name="message" id="message" rows="4" required class="form-textarea" placeholder="Tulis pesan Anda di sini..."></textarea>
                    </div>

                    <button type="submit" class="btn btn-primary w-full">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                        Kirim Pesan
                    </button>
                </form>
            </div>
        </div>
    </div>
</section>
@endsection
