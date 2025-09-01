<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Detail Pesan Kontak - Politeknik Krakatau</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/heroicons@2.0.18/24/outline/index.js" type="module"></script>
    <style>
        .sidebar-transition { transition: all 0.3s ease; }
        .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }

        /* Dark mode styles */
        .dark { background-color: #1a202c; color: #e2e8f0; }
        .dark .bg-white { background-color: #2d3748; color: #e2e8f0; }
        .dark .text-gray-800 { color: #e2e8f0; }
        .dark .text-gray-600 { color: #a0aec0; }
        .dark .text-gray-500 { color: #718096; }
        .dark .text-gray-900 { color: #e2e8f0; }
        .dark .border-gray-200 { border-color: #4a5568; }
        .dark .bg-gray-50 { background-color: #4a5568; }
        .dark .bg-gray-100 { background-color: #2d3748; }

        /* Mobile responsiveness */
        @media (max-width: 768px) {
            .sidebar-mobile { display: none; }
            .main-mobile { margin-left: 0; }
            .w-64 { width: 100%; position: fixed; z-index: 50; }
            .min-h-screen { min-height: 100vh; }
            .flex { flex-direction: column; }
            .px-6 { padding-left: 1rem; padding-right: 1rem; }
            .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
            .text-2xl { font-size: 1.5rem; }
        }
    </style>
</head>
<body class="bg-gray-100">
    <div class="min-h-screen flex">
        @include('admin.sidebar')

        <!-- Main Content -->
        <div class="flex-1">
            <!-- Header -->
            <header class="bg-white shadow-lg px-6 py-4 border-b border-gray-200">
                <div class="flex justify-between items-center">
                    <div class="flex items-center space-x-4">
                        <a href="{{ route('admin.contacts.index') }}" class="text-blue-600 hover:text-blue-800">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                            </svg>
                        </a>
                        <h1 class="text-2xl font-bold text-gray-800">Detail Pesan Kontak</h1>
                    </div>
                    <div class="flex items-center space-x-4">
                        <div class="flex items-center space-x-2">
                            <span class="text-sm text-gray-600">Welcome, {{ auth()->user()->name }}</span>
                            <button id="theme-toggle" class="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                                <svg id="sun-icon" class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                                </svg>
                                <svg id="moon-icon" class="w-5 h-5 text-gray-600 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                                </svg>
                            </button>
                        </div>
                        <form method="POST" action="{{ route('logout') }}" class="inline">
                            @csrf
                            <button type="submit" class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">Logout</button>
                        </form>
                    </div>
                </div>
            </header>

            <!-- Content -->
            <main class="p-6">
                @if(session('success'))
                    <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                        {{ session('success') }}
                    </div>
                @endif

                <div class="max-w-4xl mx-auto">
                    <!-- Contact Details Card -->
                    <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover mb-6">
                        <div class="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
                            <div class="flex items-center justify-between">
                                <h3 class="text-xl font-semibold text-gray-900">Informasi Pengirim</h3>
                                @if(!$contact->is_read)
                                    <form method="POST" action="{{ route('admin.contacts.update', $contact) }}" class="inline">
                                        @csrf
                                        @method('PUT')
                                        <input type="hidden" name="is_read" value="1">
                                        <button type="submit" class="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            Tandai Sudah Dibaca
                                        </button>
                                    </form>
                                @else
                                    <span class="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                                        <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 8 8">
                                            <circle cx="4" cy="4" r="3"/>
                                        </svg>
                                        Sudah Dibaca
                                    </span>
                                @endif
                            </div>
                        </div>

                        <div class="px-6 py-6">
                            <div class="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Data Pribadi</h4>
                                    <div class="space-y-3">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-600">Nama Lengkap</label>
                                            <p class="text-gray-900">{{ $contact->first_name }} {{ $contact->last_name }}</p>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-600">Email</label>
                                            <p class="text-gray-900">
                                                <a href="mailto:{{ $contact->email }}" class="text-blue-600 hover:text-blue-800">{{ $contact->email }}</a>
                                            </p>
                                        </div>
                                        @if($contact->phone)
                                            <div>
                                                <label class="block text-sm font-medium text-gray-600">Nomor Telepon</label>
                                                <p class="text-gray-900">
                                                    <a href="tel:{{ $contact->phone }}" class="text-blue-600 hover:text-blue-800">{{ $contact->phone }}</a>
                                                </p>
                                            </div>
                                        @endif
                                    </div>
                                </div>

                                <div>
                                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Informasi Pesan</h4>
                                    <div class="space-y-3">
                                        <div>
                                            <label class="block text-sm font-medium text-gray-600">Subjek</label>
                                            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold
                                                @if($contact->subject === 'admission') bg-blue-100 text-blue-800
                                                @elseif($contact->subject === 'academic') bg-green-100 text-green-800
                                                @elseif($contact->subject === 'technical') bg-purple-100 text-purple-800
                                                @elseif($contact->subject === 'complaint') bg-red-100 text-red-800
                                                @else bg-gray-100 text-gray-800
                                                @endif">
                                                {{ ucfirst($contact->subject) }}
                                            </span>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-600">Tanggal Kirim</label>
                                            <p class="text-gray-900">{{ $contact->created_at->format('l, d F Y H:i') }}</p>
                                        </div>
                                        <div>
                                            <label class="block text-sm font-medium text-gray-600">Status</label>
                                            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold {{ $contact->is_read ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800' }}">
                                                {{ $contact->is_read ? 'Sudah Dibaca' : 'Belum Dibaca' }}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Message Content Card -->
                    <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                        <div class="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
                            <h3 class="text-xl font-semibold text-gray-900">Isi Pesan</h3>
                        </div>

                        <div class="px-6 py-6">
                            <div class="bg-gray-50 rounded-lg p-6">
                                <p class="text-gray-800 whitespace-pre-wrap leading-relaxed">{{ $contact->message }}</p>
                            </div>
                        </div>

                        <div class="px-6 py-4 border-t border-gray-200 bg-gray-50">
                            <div class="flex justify-between items-center">
                                <div class="text-sm text-gray-600">
                                    Pesan diterima pada {{ $contact->created_at->format('d/m/Y H:i:s') }}
                                </div>
                                <div class="flex space-x-3">
                                    <a href="mailto:{{ $contact->email }}?subject=Re: {{ ucfirst($contact->subject) }} - Politeknik Krakatau" class="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                        </svg>
                                        Balas Email
                                    </a>
                                    @if($contact->phone)
                                        <a href="tel:{{ $contact->phone }}" class="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors">
                                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                            </svg>
                                            Telepon
                                        </a>
                                    @endif
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>

    <script>
        // Dark mode toggle functionality
        const themeToggle = document.getElementById('theme-toggle');
        const sunIcon = document.getElementById('sun-icon');
        const moonIcon = document.getElementById('moon-icon');
        const body = document.body;

        // Check for saved theme preference or default to light mode
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (currentTheme === 'dark') {
            body.classList.add('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }

        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark');
            const isDark = body.classList.contains('dark');

            if (isDark) {
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
                localStorage.setItem('theme', 'dark');
            } else {
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
                localStorage.setItem('theme', 'light');
            }
        });
    </script>
</body>
</html>