@extends('admin.layout')

@section('title', 'Global Settings - Admin')
@section('page-title', 'Konfigurasi Sistem')

@section('content')
    {{-- Sticky Top Header --}}
    <div class="sticky-header flex items-center justify-between" id="topHeader">
        <div>
            <div class="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">
                <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 rounded">Sistem</span>
                <span class="text-slate-300">/</span>
                <span class="text-slate-400">Konfigurasi</span>
            </div>
            <h2 class="text-2xl font-black text-slate-800 dark:text-white tracking-tight leadining-tight">Pengaturan {{ $groups[$currentGroup] ?? 'Sistem' }}</h2>
        </div>
        
        <div class="flex items-center gap-4">
            <a href="{{ route('admin.settings.create') }}" 
                class="px-5 py-2.5 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Tambah Key
            </a>
            
            <button type="submit" form="settings-update-form"
                class="relative px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 group overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <span class="relative flex items-center gap-2 text-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                    Simpan Semua
                </span>
            </button>
        </div>
    </div>

    {{-- Stats Grid / Tab List --}}
    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        @foreach($groups as $key => $label)
            <a href="{{ route('admin.settings.index', ['group' => $key]) }}" 
               class="p-4 rounded-xl transition-all border-2 {{ $currentGroup === $key ? 'bg-blue-600 border-blue-500 shadow-lg shadow-blue-500/20 text-white' : 'bg-white dark:bg-slate-800 border-transparent text-slate-600 dark:text-slate-400 hover:border-blue-200 dark:hover:border-slate-700' }}">
                <span class="block text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">{{ $key }}</span>
                <span class="text-sm font-black italic uppercase tracking-widest leading-none">{{ $label }}</span>
            </a>
        @endforeach
    </div>

    {{-- Alert --}}
    

    

    {{-- Main Content Card --}}
    <div class="card-premium overflow-hidden">
        <form id="settings-update-form" action="{{ route('admin.settings.update-all') }}" method="POST" enctype="multipart/form-data">
            @csrf
            @method('PUT')
            <input type="hidden" name="group" value="{{ $currentGroup }}">

            <div class="divide-y divide-slate-100 dark:divide-slate-700/50">
                @forelse($settings as $setting)
                    <div class="group p-8 hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-all">
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            {{-- Info --}}
                            <div class="lg:col-span-4">
                                <div class="flex items-center gap-2 mb-3">
                                    <span class="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-[9px] font-black text-slate-500 uppercase tracking-tighter">{{ $setting->type }}</span>
                                    <span class="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/40 rounded text-[9px] font-black text-blue-600 uppercase tracking-tighter">{{ $setting->key }}</span>
                                </div>
                                <h4 class="text-xs font-black text-slate-800 dark:text-white uppercase tracking-[0.2em] mb-2 leading-relaxed">{{ $setting->label }}</h4>
                                @if($setting->description)
                                    <p class="text-xs text-slate-400 leading-relaxed italic pr-4">{{ $setting->description }}</p>
                                @endif

                                <div class="mt-6 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <a href="{{ route('admin.settings.edit', $setting) }}" class="flex items-center text-[10px] font-black text-blue-500 uppercase tracking-widest hover:text-blue-600">
                                        <svg class="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                                        Edit Struktur
                                    </a>
                                    <button type="button" onclick="confirmDelete('{{ $setting->key }}', '{{ route('admin.settings.destroy', $setting) }}')" class="flex items-center text-[10px] font-black text-rose-500 uppercase tracking-widest hover:text-rose-600">
                                        <svg class="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                        Hapus
                                    </button>
                                </div>
                            </div>

                            {{-- Input Area --}}
                            <div class="lg:col-span-8">
                                {{-- Text Input --}}
                                @if($setting->type === 'text')
                                    <input type="text" name="{{ $setting->key }}" value="{{ old($setting->key, $setting->value) }}" class="input-premium font-medium">

                                {{-- Textarea --}}
                                @elseif($setting->type === 'textarea')
                                    <textarea name="{{ $setting->key }}" rows="4" class="input-premium font-medium">{{ old($setting->key, $setting->value) }}</textarea>

                                {{-- Number Input --}}
                                @elseif($setting->type === 'number')
                                    <input type="number" name="{{ $setting->key }}" value="{{ old($setting->key, $setting->value) }}" step="any" class="input-premium font-bold w-48 text-center">

                                {{-- Boolean --}}
                                @elseif($setting->type === 'boolean')
                                    <label class="relative inline-flex items-center cursor-pointer group/toggle">
                                        <input type="checkbox" name="{{ $setting->key }}" value="1" {{ old($setting->key, $setting->value) ? 'checked' : '' }} class="sr-only peer">
                                        <div class="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 shadow-inner"></div>
                                        <span class="ml-4 text-[10px] font-black text-slate-400 uppercase tracking-widest peer-checked:text-blue-600 transition-colors">Enabled</span>
                                    </label>

                                {{-- Image --}}
                                @elseif($setting->type === 'image')
                                    <div class="flex items-start gap-6" x-data="{ photoPreview: '{{ $setting->value ? substr($setting->getImageUrl(), 0, 1) === '/' ? $setting->getImageUrl() : asset('storage/' . $setting->value) : '' }}' }">
                                        <div class="shrink-0 w-28 h-28 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center overflow-hidden relative group/img">
                                            <template x-if="photoPreview">
                                                <img :src="photoPreview" class="w-full h-full object-contain p-2">
                                            </template>
                                            <template x-if="!photoPreview">
                                                <svg class="w-8 h-8 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                            </template>
                                            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                                                <button type="button" @click="$refs['fileInput{{ $setting->id }}'].click()" class="bg-white text-slate-800 p-2 rounded-xl shadow-xl">
                                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                                                </button>
                                            </div>
                                        </div>
                                        <div class="flex-grow space-y-4">
                                            <input type="file" name="{{ $setting->key }}" x-ref="fileInput{{ $setting->id }}" class="hidden" @change="
                                                const file = $event.target.files[0];
                                                const reader = new FileReader();
                                                reader.onload = (e) => photoPreview = e.target.result;
                                                reader.readAsDataURL(file);
                                            ">
                                            <div class="flex items-center gap-3">
                                                 <button type="button" @click="$refs['fileInput{{ $setting->id }}'].click()" class="px-5 py-2.5 bg-slate-100 dark:bg-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-all">Ganti Gambar</button>
                                                 @if($setting->value)
                                                    <label class="flex items-center gap-2 cursor-pointer text-rose-500 hover:text-rose-600 transition-colors">
                                                        <input type="checkbox" name="remove_image[{{ $setting->key }}]" value="1" class="rounded border-slate-300">
                                                        <span class="text-[10px] font-black uppercase tracking-widest italic">Hapus</span>
                                                    </label>
                                                 @endif
                                            </div>
                                            <p class="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-relaxed">Format: PNG, JPG (SVG disarankan untuk logo) • Maks. 2MB</p>
                                        </div>
                                    </div>
                                @endif

                                @error($setting->key)
                                    <p class="mt-3 text-[10px] font-bold text-rose-500 uppercase tracking-widest flex items-center gap-2">
                                        <span class="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                                        {{ $message }}
                                    </p>
                                @enderror
                            </div>
                        </div>
                    </div>
                @empty
                    <div class="p-24 text-center">
                        <div class="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                            <svg class="w-12 h-12 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg>
                        </div>
                        <h4 class="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter mb-3">Belum ada pengaturan</h4>
                        <p class="text-slate-400 font-medium max-w-sm mx-auto">Grup "{{ $groups[$currentGroup] }}" belum dikonfigurasi. Tambahkan key baru untuk memulai.</p>
                    </div>
                @endforelse
            </div>
        </form>
    </div>
</div>

<script>
    function confirmDelete(key, url) {
        if (confirm(`Hapus key "${key}" secara permanen? Tindakan ini tidak dapat dibatalkan.`)) {
            const f = document.createElement('form');
            f.method = 'POST'; f.action = url;
            f.innerHTML = `@csrf @method('DELETE')`;
            document.body.appendChild(f);
            f.submit();
        }
    }
</script>
@endsection

