@extends('admin.layout')

@section('title', 'Edit Informasi Kontak - Politeknik Krakatau')

@section('page-title', 'Edit Informasi Kontak')

@push('styles')
<style>
    .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .card-hover:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
    .form-input { transition: all 0.2s ease; }
    .form-input:focus { transform: scale(1.01); }

    /* Animations */
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
        opacity: 0;
    }

    /* Form enhancements */
    .form-group { margin-bottom: 1.5rem; }
    .form-label { font-weight: 600; color: #374151; margin-bottom: 0.5rem; display: block; }

    /* Icon picker styles */
    .icon-item { transition: all 0.2s ease; }
    .icon-item:hover { transform: scale(1.1); }
    .icon-item.selected {
        background-color: #dbeafe;
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
    }
</style>
@endpush

@section('content')
<div class="max-w-3xl mx-auto animate-fade-in">
    <!-- Back Button -->
    <div class="mb-6">
        <a href="{{ route('admin.contact-infos.index') }}" class="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            Kembali ke Daftar Info Kontak
        </a>
    </div>

    <div class="bg-white rounded-xl shadow-lg card-hover overflow-hidden">
        <div class="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div class="flex items-center">
                <div class="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                </div>
                <div>
                    <h3 class="text-xl font-semibold text-gray-900">Edit Informasi Kontak</h3>
                    <p class="text-sm text-gray-600">Perbarui informasi kontak yang ada</p>
                </div>
            </div>
        </div>

        <form method="POST" action="{{ route('admin.contact-infos.update', $contactInfo) }}" class="p-8">
            @csrf
            @method('PUT')

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- Left Column -->
                <div class="space-y-6">
                    <!-- Type -->
                    <div class="form-group">
                        <label for="type" class="form-label flex items-center">
                            <svg class="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                            </svg>
                            Tipe Informasi <span class="text-red-500">*</span>
                        </label>
                        <select id="type" name="type" class="form-input w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all" required>
                            <option value="">Pilih tipe informasi</option>
                            <option value="address" {{ $contactInfo->type === 'address' ? 'selected' : '' }}>📍 Alamat</option>
                            <option value="phone" {{ $contactInfo->type === 'phone' ? 'selected' : '' }}>📞 Telepon</option>
                            <option value="email" {{ $contactInfo->type === 'email' ? 'selected' : '' }}>✉️ Email</option>
                            <option value="hours" {{ $contactInfo->type === 'hours' ? 'selected' : '' }}>🕒 Jam Operasional</option>
                            <option value="social" {{ $contactInfo->type === 'social' ? 'selected' : '' }}>🌐 Media Sosial</option>
                        </select>
                        @error('type')
                            <p class="mt-2 text-sm text-red-600 flex items-center">
                                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                                </svg>
                                {{ $message }}
                            </p>
                        @enderror
                    </div>

                    <!-- Label -->
                    <div class="form-group">
                        <label for="label" class="form-label flex items-center">
                            <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"></path>
                            </svg>
                            Label <span class="text-red-500">*</span>
                        </label>
                        <input type="text" id="label" name="label" value="{{ old('label', $contactInfo->label) }}"
                               class="form-input w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                               placeholder="Contoh: Alamat Kampus, Telepon Utama" required>
                        @error('label')
                            <p class="mt-2 text-sm text-red-600 flex items-center">
                                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                                </svg>
                                {{ $message }}
                            </p>
                        @enderror
                    </div>

                    <!-- Icon -->
                    <div class="form-group">
                        <label for="icon" class="form-label flex items-center">
                            <svg class="w-4 h-4 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                            Ikon (Opsional)
                        </label>
                        <div class="relative">
                            <input type="text" id="icon" name="icon" value="{{ old('icon', $contactInfo->icon) }}"
                                   class="form-input w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-2xl"
                                   placeholder="Pilih ikon" readonly>
                            <button type="button" id="icon-picker-toggle"
                                    class="absolute inset-y-0 right-0 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-r-lg hover:from-blue-600 hover:to-blue-700 transition-all">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </button>
                        </div>
                        <p class="mt-1 text-sm text-gray-500">Klik tombol untuk memilih ikon</p>
                        @error('icon')
                            <p class="mt-2 text-sm text-red-600 flex items-center">
                                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                                </svg>
                                {{ $message }}
                            </p>
                        @enderror
                    </div>
                </div>

                <!-- Right Column -->
                <div class="space-y-6">
                    <!-- Value -->
                    <div class="form-group">
                        <label for="value" class="form-label flex items-center">
                            <svg class="w-4 h-4 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                            Nilai <span class="text-red-500">*</span>
                        </label>
                        <textarea id="value" name="value" rows="4"
                                  class="form-input w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                                  placeholder="Masukkan nilai informasi kontak" required>{{ old('value', $contactInfo->value) }}</textarea>
                        @error('value')
                            <p class="mt-2 text-sm text-red-600 flex items-center">
                                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                                </svg>
                                {{ $message }}
                            </p>
                        @enderror
                    </div>

                    <div class="grid grid-cols-2 gap-6">
                        <!-- Sort Order -->
                        <div class="form-group">
                            <label for="sort_order" class="form-label flex items-center">
                                <svg class="w-4 h-4 mr-2 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"></path>
                                </svg>
                                Urutan
                            </label>
                            <input type="number" id="sort_order" name="sort_order" value="{{ old('sort_order', $contactInfo->sort_order) }}" min="0"
                                   class="form-input w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
                            @error('sort_order')
                                <p class="mt-2 text-sm text-red-600 flex items-center">
                                    <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                                    </svg>
                                    {{ $message }}
                                </p>
                            @enderror
                        </div>

                        <!-- Is Active -->
                        <div class="form-group">
                            <label class="form-label flex items-center">
                                <svg class="w-4 h-4 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                                Status
                            </label>
                            <div class="flex items-center mt-3">
                                <input type="checkbox" id="is_active" name="is_active" value="1" {{ $contactInfo->is_active ? 'checked' : '' }}
                                       class="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer">
                                <label for="is_active" class="ml-2 text-sm font-medium text-gray-700 cursor-pointer select-none">
                                    Aktif
                                </label>
                            </div>
                            <p class="mt-1 text-xs text-gray-500">Centang untuk menampilkan di website</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="mt-8 pt-6 border-t border-gray-200 flex justify-end space-x-4">
                <a href="{{ route('admin.contact-infos.index') }}" class="flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                    Batal
                </a>
                <button type="submit" class="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    Update Info Kontak
                </button>
            </div>
        </form>
    </div>
</div>

<!-- Icon Picker Modal -->
<div id="icon-picker-modal" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full hidden z-50" style="backdrop-filter: blur(4px);">
    <div class="relative top-20 mx-auto p-6 border w-11/12 max-w-2xl shadow-2xl rounded-xl bg-white animate-fade-in">
        <div class="flex justify-between items-center mb-6">
            <h3 class="text-lg font-semibold text-gray-900 flex items-center">
                <svg class="w-5 h-5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Pilih Ikon
            </h3>
            <button type="button" id="icon-picker-close" class="text-gray-400 hover:text-gray-600 transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>

        <div class="mb-4">
            <input type="text" id="icon-search" placeholder="Cari ikon..."
                   class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
        </div>

        <div id="icon-grid" class="grid grid-cols-8 gap-3 max-h-80 overflow-y-auto p-2">
            <!-- Icons will be populated by JavaScript -->
        </div>

        <div class="flex justify-end mt-6 space-x-3">
            <button type="button" id="icon-picker-cancel" class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Batal
            </button>
            <button type="button" id="icon-picker-select" class="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-sm">
                Pilih Ikon
            </button>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script>
    // Icon Picker Functionality
    const iconInput = document.getElementById('icon');
    const iconPickerToggle = document.getElementById('icon-picker-toggle');
    const iconPickerModal = document.getElementById('icon-picker-modal');
    const iconPickerClose = document.getElementById('icon-picker-close');
    const iconPickerCancel = document.getElementById('icon-picker-cancel');
    const iconPickerSelect = document.getElementById('icon-picker-select');
    const iconSearch = document.getElementById('icon-search');
    const iconGrid = document.getElementById('icon-grid');

    let selectedIcon = iconInput.value || null;

    // Icon collection
    const icons = [
        '📍', '📞', '✉️', '🕒', '🏢', '🏠', '📱', '💼',
        '👥', '🎓', '📚', '💡', '🌐', '🔗', '📋', '📝',
        '🏆', '🎯', '🚀', '💎', '⭐', '🌟', '✨', '🔥',
        '❤️', '💙', '💜', '💛', '💚', '🤍', '🖤', '🤎',
        '📌', '🏛️', '🏬', '🏭', '🏪', '🏫', '🏥', '⛪',
        '🕌', '🕍', '⛩️', '🕋', '⛲', '🗺️', '🏗️', '🏘️',
        '📞', '📟', '📠', '📻', '📺', '📠', '📡', '📢',
        '📣', '📤', '📥', '📦', '📧', '📨', '📩', '📪'
    ];

    // Initialize icon picker
    function initializeIconPicker() {
        renderIcons(icons);
        // Pre-select current icon if exists
        if (selectedIcon) {
            setTimeout(() => {
                const iconElements = document.querySelectorAll('.icon-item');
                iconElements.forEach(el => {
                    if (el.textContent === selectedIcon) {
                        el.classList.add('selected');
                    }
                });
            }, 100);
        }
    }

    // Render icons in grid
    function renderIcons(iconList) {
        iconGrid.innerHTML = '';
        iconList.forEach(icon => {
            const iconElement = document.createElement('div');
            iconElement.className = 'icon-item w-12 h-12 flex items-center justify-center text-2xl cursor-pointer border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all';
            iconElement.textContent = icon;
            if (icon === selectedIcon) {
                iconElement.classList.add('selected');
            }
            iconElement.addEventListener('click', () => selectIcon(icon, iconElement));
            iconGrid.appendChild(iconElement);
        });
    }

    // Select icon
    function selectIcon(icon, element) {
        // Remove previous selection
        document.querySelectorAll('.icon-item').forEach(item => {
            item.classList.remove('selected');
        });

        // Add selection to current icon
        element.classList.add('selected');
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
@endpush
