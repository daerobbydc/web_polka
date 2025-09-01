<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Informasi Kontak - Politeknik Krakatau</title>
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
                        <a href="{{ route('admin.contact-infos.index') }}" class="text-blue-600 hover:text-blue-800">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                            </svg>
                        </a>
                        <h1 class="text-2xl font-bold text-gray-800">Edit Informasi Kontak</h1>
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
                @if($errors->any())
                    <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                        <ul class="list-disc list-inside">
                            @foreach($errors->all() as $error)
                                <li>{{ $error }}</li>
                            @endforeach
                        </ul>
                    </div>
                @endif

                <div class="max-w-2xl mx-auto">
                    <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                        <div class="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
                            <h3 class="text-xl font-semibold text-gray-900">Edit Informasi Kontak</h3>
                        </div>

                        <form method="POST" action="{{ route('admin.contact-infos.update', $contactInfo) }}" class="px-6 py-6 space-y-6">
                            @csrf
                            @method('PUT')

                            <div>
                                <label for="type" class="block text-sm font-medium text-gray-700">Tipe Informasi</label>
                                <select id="type" name="type" class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required>
                                    <option value="">Pilih tipe informasi</option>
                                    <option value="address" {{ $contactInfo->type === 'address' ? 'selected' : '' }}>Alamat</option>
                                    <option value="phone" {{ $contactInfo->type === 'phone' ? 'selected' : '' }}>Telepon</option>
                                    <option value="email" {{ $contactInfo->type === 'email' ? 'selected' : '' }}>Email</option>
                                    <option value="hours" {{ $contactInfo->type === 'hours' ? 'selected' : '' }}>Jam Operasional</option>
                                    <option value="social" {{ $contactInfo->type === 'social' ? 'selected' : '' }}>Media Sosial</option>
                                </select>
                            </div>

                            <div>
                                <label for="label" class="block text-sm font-medium text-gray-700">Label</label>
                                <input type="text" id="label" name="label" value="{{ $contactInfo->label }}" class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Contoh: Alamat Kampus, Telepon Utama, Email Info" required>
                            </div>

                            <div>
                                <label for="value" class="block text-sm font-medium text-gray-700">Nilai</label>
                                <textarea id="value" name="value" rows="4" class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Masukkan nilai informasi kontak" required>{{ $contactInfo->value }}</textarea>
                            </div>

                            <div>
                                <label for="icon" class="block text-sm font-medium text-gray-700">Ikon (Opsional)</label>
                                <div class="mt-1 relative">
                                    <input type="text" id="icon" name="icon" value="{{ $contactInfo->icon }}" class="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Pilih ikon atau ketik emoji" readonly>
                                    <button type="button" id="icon-picker-toggle" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                                        <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                        </svg>
                                    </button>
                                </div>
                                <p class="mt-1 text-sm text-gray-500">Klik untuk memilih ikon dari koleksi yang tersedia</p>

                                <!-- Icon Picker Modal -->
                                <div id="icon-picker-modal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full hidden z-50">
                                    <div class="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
                                        <div class="flex justify-between items-center mb-4">
                                            <h3 class="text-lg font-semibold text-gray-900">Pilih Ikon</h3>
                                            <button type="button" id="icon-picker-close" class="text-gray-400 hover:text-gray-600">
                                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                                </svg>
                                            </button>
                                        </div>

                                        <div class="mb-4">
                                            <input type="text" id="icon-search" placeholder="Cari ikon..." class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                        </div>

                                        <div id="icon-grid" class="grid grid-cols-8 gap-3 max-h-96 overflow-y-auto">
                                            <!-- Icons will be populated by JavaScript -->
                                        </div>

                                        <div class="flex justify-end mt-4">
                                            <button type="button" id="icon-picker-cancel" class="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors mr-2">
                                                Batal
                                            </button>
                                            <button type="button" id="icon-picker-select" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                                Pilih
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <label for="sort_order" class="block text-sm font-medium text-gray-700">Urutan</label>
                                    <input type="number" id="sort_order" name="sort_order" value="{{ $contactInfo->sort_order }}" min="0" class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                                </div>

                                <div class="flex items-center">
                                    <input type="checkbox" id="is_active" name="is_active" value="1" {{ $contactInfo->is_active ? 'checked' : '' }} class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                                    <label for="is_active" class="ml-2 block text-sm text-gray-900">
                                        Aktif
                                    </label>
                                </div>
                            </div>

                            <div class="flex justify-end space-x-3 pt-6 border-t border-gray-200">
                                <a href="{{ route('admin.contact-infos.index') }}" class="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors">
                                    Batal
                                </a>
                                <button type="submit" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                    Update
                                </button>
                            </div>
                        </form>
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

        // Icon Picker Functionality
        const iconInput = document.getElementById('icon');
        const iconPickerToggle = document.getElementById('icon-picker-toggle');
        const iconPickerModal = document.getElementById('icon-picker-modal');
        const iconPickerClose = document.getElementById('icon-picker-close');
        const iconPickerCancel = document.getElementById('icon-picker-cancel');
        const iconPickerSelect = document.getElementById('icon-picker-select');
        const iconSearch = document.getElementById('icon-search');
        const iconGrid = document.getElementById('icon-grid');

        let selectedIcon = null;

        // Icon collection
        const icons = [
            '📍', '📞', '✉️', '🕒', '🏢', '🏠', '📱', '💼',
            '👥', '🎓', '📚', '💡', '🌐', '🔗', '📋', '📝',
            '🏆', '🎯', '🚀', '💎', '⭐', '🌟', '✨', '🔥',
            '❤️', '💙', '💜', '💛', '💚', '🤍', '🖤', '🤎',
            '📍', '🏢', '🏬', '🏭', '🏪', '🏫', '🏥', '⛪',
            '🕌', '🕍', '⛩️', '🕋', '⛲', '🏛️', '🏗️', '🏭',
            '🏢', '🏬', '🏪', '🏫', '🏥', '🏨', '🏦', '🏪',
            '🏬', '🏢', '🏭', '🏗️', '🏛️', '⛲', '⛪', '🕌'
        ];

        // Initialize icon picker
        function initializeIconPicker() {
            renderIcons(icons);
        }

        // Render icons in grid
        function renderIcons(iconList) {
            iconGrid.innerHTML = '';
            iconList.forEach(icon => {
                const iconElement = document.createElement('div');
                iconElement.className = 'icon-item w-12 h-12 flex items-center justify-center text-2xl cursor-pointer border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors';
                iconElement.textContent = icon;
                iconElement.addEventListener('click', () => selectIcon(icon, iconElement));
                iconGrid.appendChild(iconElement);
            });
        }

        // Select icon
        function selectIcon(icon, element) {
            // Remove previous selection
            document.querySelectorAll('.icon-item').forEach(item => {
                item.classList.remove('bg-blue-100', 'border-blue-500', 'ring-2', 'ring-blue-300');
            });

            // Add selection to current icon
            element.classList.add('bg-blue-100', 'border-blue-500', 'ring-2', 'ring-blue-300');
            selectedIcon = icon;
        }

        // Show modal
        iconPickerToggle.addEventListener('click', () => {
            iconPickerModal.classList.remove('hidden');
            initializeIconPicker();
        });

        // Hide modal
        iconPickerClose.addEventListener('click', () => {
            iconPickerModal.classList.add('hidden');
        });

        iconPickerCancel.addEventListener('click', () => {
            iconPickerModal.classList.add('hidden');
        });

        // Select icon and close modal
        iconPickerSelect.addEventListener('click', () => {
            if (selectedIcon) {
                iconInput.value = selectedIcon;
                iconPickerModal.classList.add('hidden');
            }
        });

        // Search functionality
        iconSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const filteredIcons = icons.filter(icon =>
                icon.toLowerCase().includes(searchTerm)
            );
            renderIcons(filteredIcons);
        });

        // Close modal when clicking outside
        iconPickerModal.addEventListener('click', (e) => {
            if (e.target === iconPickerModal) {
                iconPickerModal.classList.add('hidden');
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !iconPickerModal.classList.contains('hidden')) {
                iconPickerModal.classList.add('hidden');
            }
        });
    </script>
</body>
</html>