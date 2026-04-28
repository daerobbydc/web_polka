@extends('admin.layout')

@section('title', 'Manajemen Menu - Politeknik Krakatau')

@section('content')
<div class="space-y-8 animate-fade-in" id="menu-management">
    {{-- Header & Actions --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 class="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Navigasi Website</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1">Seret dan lepas untuk mengatur urutan dan hierarki menu.</p>
        </div>
        <div class="flex items-center gap-3">
            <button id="save-order" class="hidden flex items-center px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-all shadow-lg shadow-emerald-500/25 active:scale-95">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                <span class="font-bold">Simpan Perubahan</span>
            </button>
            <a href="{{ route('admin.menus.create') }}" class="group flex items-center px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-lg shadow-indigo-500/25 active:scale-95">
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                <span class="font-bold">Tambah Menu</span>
            </a>
        </div>
    </div>

    @if(session('success'))
        <div class="p-4 bg-emerald-500/10 border-l-4 border-emerald-500 text-emerald-600 rounded-r-xl font-bold">
            {{ session('success') }}
        </div>
    @endif

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {{-- Menu Builder --}}
        <div class="lg:col-span-2 space-y-4">
            <div id="menu-list" class="space-y-3">
                @php
                    $parentMenus = $menus->where('parent_id', null)->sortBy('order');
                @endphp

                @forelse($parentMenus as $parent)
                    <div class="menu-item group" data-id="{{ $parent->id }}">
                        <div class="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm group-hover:border-indigo-300 dark:group-hover:border-indigo-500/30 transition-all cursor-move">
                            <div class="flex items-center gap-4">
                                <div class="text-slate-300 dark:text-slate-700">
                                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10h10v2H7v-2zm0 4h10v2H7v-2z"/></svg>
                                </div>
                                <div>
                                    <h4 class="font-bold text-slate-800 dark:text-white">{{ $parent->name }}</h4>
                                    <p class="text-[10px] text-slate-400 font-mono tracking-tighter">{{ $parent->url }}</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-2">
                                <a href="{{ route('admin.menus.edit', $parent) }}" class="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-all">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                </a>
                                <form action="{{ route('admin.menus.destroy', $parent) }}" method="POST" onsubmit="return confirm('Hapus menu ini?')">
                                    @csrf @method('DELETE')
                                    <button type="submit" class="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-all">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                    </button>
                                </form>
                            </div>
                        </div>

                        {{-- Submenus --}}
                        <div class="submenu-list ml-12 mt-3 space-y-2" data-parent="{{ $parent->id }}">
                            @foreach($menus->where('parent_id', $parent->id)->sortBy('order') as $child)
                                <div class="menu-item group/child" data-id="{{ $child->id }}">
                                    <div class="flex items-center justify-between p-3 bg-slate-50/50 dark:bg-slate-800/30 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-all cursor-move">
                                        <div class="flex items-center gap-3">
                                            <div class="text-slate-300 dark:text-slate-600">
                                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10h10v2H7v-2zm0 4h10v2H7v-2z"/></svg>
                                            </div>
                                            <div>
                                                <h5 class="text-sm font-bold text-slate-700 dark:text-slate-300">{{ $child->name }}</h5>
                                                <p class="text-[9px] text-slate-400 font-mono">{{ $child->url }}</p>
                                            </div>
                                        </div>
                                        <div class="flex items-center gap-1">
                                            <a href="{{ route('admin.menus.edit', $child) }}" class="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg transition-all">
                                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                            </a>
                                            <form action="{{ route('admin.menus.destroy', $child) }}" method="POST" onsubmit="return confirm('Hapus sub-menu ini?')">
                                                @csrf @method('DELETE')
                                                <button type="submit" class="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg transition-all">
                                                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    </div>
                @empty
                    <div class="p-12 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800 text-center">
                        <p class="text-slate-500">Belum ada menu. Klik tombol di atas untuk menambah.</p>
                    </div>
                @endforelse
            </div>
        </div>

        {{-- Help Card --}}
        <div class="space-y-6">
            <div class="card-premium p-6 bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-none shadow-xl shadow-indigo-500/20">
                <h3 class="text-lg font-bold mb-3">Tips Mengatur Menu</h3>
                <ul class="text-sm space-y-3 text-indigo-100">
                    <li class="flex items-start gap-2">
                        <span class="mt-1 w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
                        Gunakan menu induk untuk kategori besar (e.g. Akademik, Profil).
                    </li>
                    <li class="flex items-start gap-2">
                        <span class="mt-1 w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
                        Seret sub-menu ke dalam menu induk untuk membuat dropdown.
                    </li>
                    <li class="flex items-start gap-2">
                        <span class="mt-1 w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
                        Jangan lupa klik "Simpan Perubahan" setelah mengatur urutan.
                    </li>
                </ul>
            </div>

            <div class="card-premium p-6 border-slate-100 dark:border-slate-800">
                <h3 class="text-sm font-black uppercase tracking-widest text-slate-800 dark:text-white mb-4">Statistik</h3>
                <div class="space-y-4">
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-slate-500">Total Item</span>
                        <span class="font-bold text-slate-800 dark:text-white">{{ $menus->count() }}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-slate-500">Menu Utama</span>
                        <span class="font-bold text-indigo-600">{{ $menus->where('parent_id', null)->count() }}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-slate-500">Sub-menu</span>
                        <span class="font-bold text-emerald-600">{{ $menus->where('parent_id', '!=', null)->count() }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

@push('scripts')
<script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const menuList = document.getElementById('menu-list');
        const saveBtn = document.getElementById('save-order');
        let hasChanges = false;

        function showSaveBtn() {
            if (!hasChanges) {
                hasChanges = true;
                saveBtn.classList.remove('hidden');
                saveBtn.classList.add('flex', 'animate-bounce-short');
            }
        }

        // Initialize parent sortable
        new Sortable(menuList, {
            animation: 150,
            handle: '.cursor-move',
            group: 'parents',
            onEnd: showSaveBtn
        });

        // Initialize submenu sortables
        document.querySelectorAll('.submenu-list').forEach(el => {
            new Sortable(el, {
                animation: 150,
                handle: '.cursor-move',
                group: 'children',
                onEnd: showSaveBtn
            });
        });

        saveBtn.addEventListener('click', function() {
            const items = [];
            
            // Get parents
            document.querySelectorAll('#menu-list > .menu-item').forEach((parentEl, parentIdx) => {
                items.push({
                    id: parentEl.dataset.id,
                    order: parentIdx,
                    parent_id: null
                });

                // Get children
                parentEl.querySelectorAll('.submenu-list > .menu-item').forEach((childEl, childIdx) => {
                    items.push({
                        id: childEl.dataset.id,
                        order: childIdx,
                        parent_id: parentEl.dataset.id
                    });
                });
            });

            // Send to server
            fetch("{{ route('admin.menus.reorder') }}", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': '{{ csrf_token() }}'
                },
                body: JSON.stringify({ items: items })
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    window.location.reload();
                }
            });
        });
    });
</script>

<style>
    @keyframes bounce-short {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
    }
    .animate-bounce-short {
        animation: bounce-short 1s ease infinite;
    }
</style>
@endpush
@endsection
