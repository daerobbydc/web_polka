@extends('admin.layout')

@section('title', 'Edit Menu - Politeknik Krakatau')
@section('page-title', 'Perbarui Menu')

@section('content')
<div class="max-w-6xl mx-auto pb-20" x-data="{ 
    selectedPageUrl: '{{ $menu->url }}',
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
                <span class="text-slate-400">Sunting Menu</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">Sunting: {{ $menu->name }}</h2>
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
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Simpan Perubahan
                </span>
            </button>
        </div>
    </div>

    <form id="menuForm" method="POST" action="{{ route('admin.menus.update', $menu) }}" class="space-y-8 animate-fade-in">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {{-- Main Column --}}
            <div class="lg:col-span-8 space-y-6">
                {{-- Identity Card --}}
                <div class="card-premium">
                    <h3 class="font-bold text-slate-800 dark:text-white mb-6 flex items-center">
                        <svg class="w-5 h-5 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                        Identitas & Navigasi
                    </h3>
                    
                    <div class="space-y-6">
                        <div>
                            <label for="name" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Nama Menu</label>
                            <input type="text" name="name" id="name" value="{{ old('name', $menu->name) }}" 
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
                                        <option value="{{ $page->id }}" data-url="/{{ $page->slug }}" {{ old('page_id', $menu->page_id) == $page->id ? 'selected' : '' }}>
                                            {{ $page->title }}
                                        </option>
                                    @endforeach
                                </select>
                                <p class="text-[10px] text-slate-400 mt-2 italic">*Pilih ini untuk otomatis mengisi URL</p>
                            </div>

                            <div>
                                <label for="url" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">URL / Link Tujuan</label>
                                <input type="text" name="url" id="url" x-ref="urlInput" value="{{ old('url', $menu->url) }}" 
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
                                @foreach($menus as $menuOption)
                                    @if($menuOption->id !== $menu->id)
                                        <option value="{{ $menuOption->id }}" {{ old('parent_id', $menu->parent_id) == $menuOption->id ? 'selected' : '' }}>
                                            {{ $menuOption->name }}
                                        </option>
                                    @endif
                                @endforeach
                            </select>
                            <p class="text-[10px] text-slate-400 mt-2 italic">*Jadikan sub-menu dari menu di atas</p>
                        </div>

                        <div>
                            <label for="order" class="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Urutan Tampilan</label>
                            <input type="number" name="order" id="order" value="{{ old('order', $menu->order) }}" min="0" 
                                   class="input-premium py-2 text-sm" required>
                            <p class="text-[10px] text-slate-400 mt-2 italic">*0 paling pertama</p>
                            @error('order') <p class="text-rose-500 text-xs mt-1">{{ $message }}</p> @enderror
                        </div>
                    </div>
                </div>

                {{-- Status Card --}}
                <div class="card-premium p-6 bg-slate-50 dark:bg-slate-900/40">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Status Menu</span>
                        <span class="px-2 py-0.5 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 rounded text-[10px] font-black uppercase">Aktif</span>
                    </div>
                    <div class="text-xs text-slate-500 leading-relaxed italic">
                        Menu ini akan langsung terlihat di navigasi website utama setelah disimpan.
                    </div>
                </div>
            </div>
        </div>


    </form>
</div>
@endsection
