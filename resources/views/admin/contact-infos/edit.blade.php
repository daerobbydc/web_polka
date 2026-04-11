@extends('admin.layout')

@section('title', 'Edit Info Kontak - Politeknik Krakatau')
@section('page-title', 'Edit Detail Kontak')

@section('content')
<div class="max-w-4xl mx-auto">
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Kontak</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Sunting Info</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leadining-tight">Sunting: {{ $contactInfo->label }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.contact-infos.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="contactInfoForm"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Simpan Perubahan
                </span>
            </button>
        </div>
    </div>

    <form id="contactInfoForm" method="POST" action="{{ route('admin.contact-infos.update', $contactInfo) }}">
        @csrf
        @method('PUT')
        
        <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-xl shadow-slate-200/50 dark:shadow-none">
            <!-- Header Section (Secondary) -->
            <div class="p-8 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <div class="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200 dark:shadow-none mr-5">
                            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                        </div>
                        <div>
                            <h2 class="text-2xl font-black text-slate-800 dark:text-white">Edit Konfigurasi</h2>
                            <p class="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider italic text-[10px]">Terakhir diperbarui {{ $contactInfo->updated_at->diffForHumans() }}</p>
                        </div>
                    </div>
                    <div class="text-right">
                        <span class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">ID: #INF-{{ $contactInfo->id }}</span>
                    </div>
                </div>
            </div>

            <div class="p-8">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <!-- Basic Config -->
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">TIPE INFORMASI</label>
                            <select name="type" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-bold text-slate-700" required>
                                <option value="address" {{ $contactInfo->type === 'address' ? 'selected' : '' }}>📍 Alamat Fisik</option>
                                <option value="phone" {{ $contactInfo->type === 'phone' ? 'selected' : '' }}>📞 Telepon / WhatsApp</option>
                                <option value="email" {{ $contactInfo->type === 'email' ? 'selected' : '' }}>✉️ Email Resmi</option>
                                <option value="hours" {{ $contactInfo->type === 'hours' ? 'selected' : '' }}>🕒 Jam Operasional</option>
                                <option value="social" {{ $contactInfo->type === 'social' ? 'selected' : '' }}>🌐 Media Sosial</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">LABEL / NAMA</label>
                            <input type="text" name="label" value="{{ old('label', $contactInfo->label) }}" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-bold text-slate-700 placeholder-slate-300" placeholder="Contoh: Kantor Pelayanan Mahasiswa" required>
                        </div>
                        
                        <div>
                            <label class="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">IKON VISUAL</label>
                            <div class="flex space-x-2">
                                <input type="text" id="icon" name="icon" value="{{ old('icon', $contactInfo->icon) }}" class="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-2xl text-center outline-none" readonly>
                                <button type="button" id="icon-picker-toggle" class="px-5 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all font-black text-[10px] uppercase tracking-widest border border-slate-200">GANTI</button>
                            </div>
                        </div>
                    </div>

                    <!-- Additional Config -->
                    <div class="space-y-6">
                        <div>
                            <label class="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">NILAI KONTEN</label>
                            <textarea name="value" rows="3" class="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-medium text-slate-700 placeholder-slate-300 resize-none" placeholder="Masukkan detail informasi di sini..." required>{{ old('value', $contactInfo->value) }}</textarea>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">URUTAN</label>
                                <input type="number" name="sort_order" value="{{ old('sort_order', $contactInfo->sort_order) }}" class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-600 focus:ring-4 focus:ring-blue-600/5 transition-all outline-none font-bold text-slate-700" min="0">
                            </div>
                            <div>
                                <label class="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">STATUS</label>
                                <label class="flex items-center cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 transition-all group">
                                    <input type="checkbox" name="is_active" value="1" {{ $contactInfo->is_active ? 'checked' : '' }} class="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-600">
                                    <span class="ml-3 text-sm font-bold text-slate-500 uppercase tracking-widest group-hover:text-slate-800 transition-colors">AKTIF</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    </form>
</div>

<!-- Icon Picker Modal -->
<div id="icon-picker-modal" class="fixed inset-0 bg-slate-900/40 backdrop-blur-md hidden z-[100] flex items-center justify-center p-4">
    <div class="bg-white rounded-xl w-full max-w-xl shadow-2xl overflow-hidden animate-fade-in scale-up">
        <div class="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 class="font-black text-slate-800 uppercase tracking-widest text-sm flex items-center">
                <svg class="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                PILIH IKON VISUAL
            </h3>
            <button id="icon-picker-close" class="text-slate-400 hover:text-rose-500">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
        <div class="p-6">
            <input type="text" id="icon-search" placeholder="Cari ikon (contoh: kail, telp)..." class="w-full px-5 py-3 bg-slate-100 rounded-xl border-none focus:ring-4 focus:ring-blue-600/10 outline-none mb-6 font-bold text-slate-700">
            <div id="icon-grid" class="grid grid-cols-6 gap-3 max-h-80 overflow-y-auto p-2 scrollbar-thin">
                <!-- Icons populated by JS -->
            </div>
        </div>
        <div class="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
            <button id="icon-picker-select" class="px-8 py-3 bg-slate-800 text-white rounded-xl hover:bg-slate-900 transition-all font-bold text-xs uppercase tracking-widest">KONFIRMASI PILIHAN</button>
        </div>
    </div>
</div>

<style>
    .icon-item.selected {
        background-color: #dbeafe;
        border-color: #3b82f6;
        box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
    }
</style>
@endsection

@push('scripts')
<script>
    const iconInput = document.getElementById('icon');
    const iconPickerToggle = document.getElementById('icon-picker-toggle');
    const iconPickerModal = document.getElementById('icon-picker-modal');
    const iconPickerClose = document.getElementById('icon-picker-close');
    const iconPickerSelect = document.getElementById('icon-picker-select');
    const iconSearch = document.getElementById('icon-search');
    const iconGrid = document.getElementById('icon-grid');

    let selectedIcon = iconInput.value || null;

    const icons = [
        '📍', '📞', '✉️', '🕒', '🏢', '🏠', '📱', '💼',
        '👥', '🎓', '📚', '💡', '🌐', '🔗', '📋', '📝',
        '🏆', '🎯', '🚀', '💎', '⭐', '🌟', '✨', '🔥',
        '📌', '🏛️', '🏬', '🏭', '🏫', '🏪', '📡', '📢',
        '💬', '🌍', '🛠️', '⚖️', '🚲', '🚗', '🛂', '🎟️'
    ];

    function renderIcons(list) {
        iconGrid.innerHTML = '';
        list.forEach(ico => {
            const div = document.createElement('div');
            div.className = 'icon-item aspect-square flex items-center justify-center text-2xl cursor-pointer bg-white border border-slate-100 rounded-xl hover:bg-blue-50 hover:scale-110 transition-all duration-300';
            div.textContent = ico;
            if (ico === selectedIcon) div.classList.add('selected');
            div.onclick = () => {
                document.querySelectorAll('.icon-item').forEach(i => i.classList.remove('selected'));
                div.classList.add('selected');
                selectedIcon = ico;
            };
            iconGrid.appendChild(div);
        });
    }

    iconPickerToggle.onclick = () => {
        iconPickerModal.classList.remove('hidden');
        renderIcons(icons);
    };

    iconPickerClose.onclick = () => iconPickerModal.classList.add('hidden');
    iconPickerSelect.onclick = () => {
        if (selectedIcon) {
            iconInput.value = selectedIcon;
            iconPickerModal.classList.add('hidden');
        }
    };

    iconSearch.oninput = (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = icons.filter(i => i.includes(term));
        renderIcons(filtered);
    };
</script>
@endpush
