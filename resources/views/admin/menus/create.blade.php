@extends('admin.layout')

@section('title', 'Tambah Menu - Politeknik Krakatau')
@section('page-title', 'Tambah Menu Baru')

@section('content')
<div class="max-w-6xl mx-auto pb-20" x-data="{ 
    selectedPageUrl: '',
    updateUrl(event) {
        const select = event.target;
        const option = select.options[select.selectedIndex];
        if (option.value && option.dataset.url) {
            this.selectedPageUrl = option.dataset.url;
            $refs.urlInput.value = option.dataset.url;
        }
    }
}">
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/40 rounded">Navigasi</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Baru</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight">Tambah Menu Utama</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.menus.index') }}"
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Batalkan
            </a>
            
            <button type="submit" form="menuForm"
                class="relative px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl transition-all shadow-xl shadow-indigo-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                    Simpan Menu
                </span>
            </button>
        </div>
    </div>

    <form id="menuForm" method="POST" action="{{ route('admin.menus.store') }}" class="space-y-8 animate-fade-in">
        @csrf

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Identity Card --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        Identitas Menu
                    </h3>
                    
                    <div class="space-y-6">
                        <div>
                            <label for="name" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Menu</label>
                            <input type="text" name="name" id="name" value="{{ old('name') }}" 
                                   class="input-premium" 
                                   placeholder="Contoh: Tentang Kami / Profil" required>
                            @error('name') <p class="text-rose-500 text-xs mt-2">{{ $message }}</p> @enderror
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                            <div>
                                <label for="page_id" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Relasi Halaman (Opsional)</label>
                                <select name="page_id" id="page_id" @change="updateUrl" class="input-premium">
                                    <option value="">-- Pilih Halaman --</option>
                                    @foreach(\App\Models\Page::published()->orderBy('title')->get() as $page)
                                        <option value="{{ $page->id }}" data-url="/{{ $page->slug }}" {{ old('page_id') == $page->id ? 'selected' : '' }}>
                                            {{ $page->title }}
                                        </option>
                                    @endforeach
                                </select>
                                <p class="text-[10px] text-slate-400 mt-2 italic">*Pilih ini untuk otomatis mengisi URL</p>
                            </div>

                            <div>
                                <label for="url" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">URL / Link Tujuan</label>
                                <input type="text" name="url" id="url" x-ref="urlInput" value="{{ old('url') }}" 
                                       class="input-premium" 
                                       placeholder="Contoh: /profile atau https://..." required>
                                @error('url') <p class="text-rose-500 text-xs mt-2">{{ $message }}</p> @enderror
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {{-- Sidebar Column --}}
            <div class="lg:col-span-4 space-y-6">
                {{-- Hierarchy Card --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
                        Struktur & Urutan
                    </h3>
                    
                    <div class="space-y-6">
                        <div>
                            <label for="parent_id" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Menu Induk</label>
                            <select name="parent_id" id="parent_id" class="input-premium py-2 text-sm">
                                <option value="">-- Menu Utama --</option>
                                @foreach($menus as $menu)
                                    <option value="{{ $menu->id }}" {{ old('parent_id') == $menu->id ? 'selected' : '' }}>
                                        {{ $menu->name }}
                                    </option>
                                @endforeach
                            </select>
                            <p class="text-[10px] text-slate-400 mt-2 italic">*Jadikan sub-menu dari menu di atas</p>
                        </div>

                        <div>
                            <label for="order" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Urutan Tampilan</label>
                            <input type="number" name="order" id="order" value="{{ old('order', 0) }}" min="0" 
                                   class="input-premium py-2 text-sm" required>
                            <p class="text-[10px] text-slate-400 mt-2 italic">*0 paling pertama</p>
                            @error('order') <p class="text-rose-500 text-xs mt-1">{{ $message }}</p> @enderror
                        </div>
                    </div>
                </div>

                {{-- Help Card --}}
                <div class="p-6 bg-slate-900 rounded-xl text-white shadow-xl shadow-slate-200 dark:shadow-none">
                    <div class="flex items-center gap-3 mb-4">
                        <div class="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                        </div>
                        <span class="font-bold tracking-tight">Tips Navigasi</span>
                    </div>
                    <p class="text-xs text-slate-400 leading-relaxed italic">
                        "Gunakan **Nama Menu** yang singkat dan padat untuk pengalaman pengguna yang lebih baik di perangkat mobile."
                    </p>
                </div>
            </div>
        </div>


    </form>
</div>
@endsection
