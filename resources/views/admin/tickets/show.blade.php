<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Detail Tiket - Politeknik Krakatau</title>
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
        .dark .shadow { box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06); }

        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #a8a8a8; }
        .dark ::-webkit-scrollbar-track { background: #2d3748; }
        .dark ::-webkit-scrollbar-thumb { background: #4a5568; }
    </style>
</head>
<body class="bg-gray-100 dark:bg-gray-900">
    <div class="min-h-screen flex">
        @include('admin.sidebar')

        <!-- Main Content -->
        <div class="flex-1">
            <!-- Header -->
            <header class="bg-white shadow-lg px-6 py-4 border-b border-gray-200">
                <div class="flex justify-between items-center">
                    <h1 class="text-2xl font-bold text-gray-800">Detail Tiket Helpdesk</h1>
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
                <!-- Back Button -->
                <div class="mb-6">
                    <a href="{{ route('admin.tickets.index') }}" class="inline-flex items-center text-blue-600 hover:text-blue-800">
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                        </svg>
                        Kembali ke Daftar Tiket
                    </a>
                </div>

                @if(session('success'))
                    <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                        {{ session('success') }}
                    </div>
                @endif

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Ticket Details -->
                    <div class="lg:col-span-2 space-y-6">
                        <!-- Ticket Info -->
                        <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                            <div class="flex items-center justify-between mb-4">
                                <h2 class="text-xl font-semibold text-gray-900">{{ $ticket->title }}</h2>
                                @php
                                    $statusColors = [
                                        'open' => 'bg-yellow-100 text-yellow-800 border-yellow-200',
                                        'in_progress' => 'bg-blue-100 text-blue-800 border-blue-200',
                                        'resolved' => 'bg-green-100 text-green-800 border-green-200',
                                        'closed' => 'bg-gray-100 text-gray-800 border-gray-200'
                                    ];
                                    $statusLabels = [
                                        'open' => 'Terbuka',
                                        'in_progress' => 'Sedang Diproses',
                                        'resolved' => 'Terselesaikan',
                                        'closed' => 'Ditutup'
                                    ];
                                @endphp
                                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border {{ $statusColors[$ticket->status] ?? 'bg-gray-100 text-gray-800 border-gray-200' }}">
                                    {{ $statusLabels[$ticket->status] ?? ucfirst($ticket->status) }}
                                </span>
                            </div>

                            <div class="prose max-w-none">
                                <p class="text-gray-700">{{ $ticket->description }}</p>
                            </div>

                            <div class="mt-4 pt-4 border-t border-gray-200">
                                <div class="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span class="font-medium text-gray-500">Dibuat:</span>
                                        <span class="text-gray-900">{{ $ticket->created_at->format('d/m/Y H:i') }}</span>
                                    </div>
                                    <div>
                                        <span class="font-medium text-gray-500">Terakhir Update:</span>
                                        <span class="text-gray-900">{{ $ticket->updated_at->format('d/m/Y H:i') }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Ticket Metadata -->
                        <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                            <h3 class="text-lg font-semibold text-gray-900 mb-4">Informasi Tiket</h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-gray-700">Pengguna</label>
                                    <div class="flex items-center mt-1">
                                        <div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                                            <span class="text-xs font-medium text-white">{{ substr($ticket->user->name, 0, 1) }}</span>
                                        </div>
                                        <span class="text-gray-900">{{ $ticket->user->name }}</span>
                                    </div>
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-gray-700">Ditugaskan Kepada</label>
                                    <div class="mt-1">
                                        @if($ticket->assignedAdmin)
                                            <div class="flex items-center">
                                                <div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                                                    <span class="text-xs font-medium text-white">{{ substr($ticket->assignedAdmin->name, 0, 1) }}</span>
                                                </div>
                                                <span class="text-gray-900">{{ $ticket->assignedAdmin->name }}</span>
                                            </div>
                                        @else
                                            <span class="text-gray-500">Belum ditugaskan</span>
                                        @endif
                                    </div>
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-gray-700">Prioritas</label>
                                    @php
                                        $priorityColors = [
                                            'low' => 'bg-gray-100 text-gray-800',
                                            'medium' => 'bg-blue-100 text-blue-800',
                                            'high' => 'bg-orange-100 text-orange-800',
                                            'urgent' => 'bg-red-100 text-red-800'
                                        ];
                                        $priorityLabels = [
                                            'low' => 'Rendah',
                                            'medium' => 'Sedang',
                                            'high' => 'Tinggi',
                                            'urgent' => 'Mendesak'
                                        ];
                                    @endphp
                                    <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold {{ $priorityColors[$ticket->priority] ?? 'bg-gray-100 text-gray-800' }} mt-1">
                                        {{ $priorityLabels[$ticket->priority] ?? ucfirst($ticket->priority) }}
                                    </span>
                                </div>

                                <div>
                                    <label class="block text-sm font-medium text-gray-700">Kategori</label>
                                    @php
                                        $categoryLabels = [
                                            'academic' => 'Akademik',
                                            'facility' => 'Fasilitas',
                                            'financial' => 'Keuangan',
                                            'technical' => 'Teknis',
                                            'other' => 'Lainnya'
                                        ];
                                    @endphp
                                    <span class="text-gray-900 mt-1 block">{{ $categoryLabels[$ticket->category] ?? ucfirst($ticket->category) }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Update Form -->
                    <div class="space-y-6">
                        <!-- Update Status and Assignment -->
                        <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                            <h3 class="text-lg font-semibold text-gray-900 mb-4">Update Tiket</h3>
                            <form method="POST" action="{{ route('admin.tickets.update', $ticket) }}">
                                @csrf
                                @method('PUT')

                                <div class="space-y-4">
                                    <div>
                                        <label for="status" class="block text-sm font-medium text-gray-700">Status</label>
                                        <select name="status" id="status" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                            <option value="open" {{ $ticket->status == 'open' ? 'selected' : '' }}>Terbuka</option>
                                            <option value="in_progress" {{ $ticket->status == 'in_progress' ? 'selected' : '' }}>Sedang Diproses</option>
                                            <option value="resolved" {{ $ticket->status == 'resolved' ? 'selected' : '' }}>Terselesaikan</option>
                                            <option value="closed" {{ $ticket->status == 'closed' ? 'selected' : '' }}>Ditutup</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label for="assigned_to" class="block text-sm font-medium text-gray-700">Tugaskan Kepada</label>
                                        <select name="assigned_to" id="assigned_to" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                            <option value="">Pilih Admin...</option>
                                            @foreach($admins as $admin)
                                                <option value="{{ $admin->id }}" {{ $ticket->assigned_to == $admin->id ? 'selected' : '' }}>
                                                    {{ $admin->name }}
                                                </option>
                                            @endforeach
                                        </select>
                                    </div>

                                    <button type="submit" class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors">
                                        Update Tiket
                                    </button>
                                </div>
                            </form>
                        </div>

                        <!-- Delete Ticket -->
                        <div class="bg-white rounded-xl shadow-lg p-6 card-hover">
                            <h3 class="text-lg font-semibold text-red-600 mb-4">Zona Bahaya</h3>
                            <p class="text-sm text-gray-600 mb-4">Tindakan ini tidak dapat dibatalkan. Tiket akan dihapus secara permanen.</p>
                            <form method="POST" action="{{ route('admin.tickets.destroy', $ticket) }}" onsubmit="return confirm('Apakah Anda yakin ingin menghapus tiket ini?')">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors">
                                    Hapus Tiket
                                </button>
                            </form>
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