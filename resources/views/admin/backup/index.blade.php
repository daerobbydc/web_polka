@extends('admin.layout')

@section('title', 'Backup Sistem - Politeknik Krakatau')
@section('page-title', 'Backup Sistem')

@section('content')
<div class="space-y-8 animate-fade-in">
    {{-- Header --}}
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 class="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">Pusat Backup</h2>
            <p class="text-slate-500 dark:text-slate-400 mt-1">Amankan data website Anda secara berkala</p>
        </div>
        <div>
            <button onclick="document.getElementById('upload-modal').classList.remove('hidden')" class="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4-4m4 4v12"/></svg>
                Unggah File Backup
            </button>
        </div>
    </div>

    {{-- Action Cards --}}
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        {{-- Database Backup Card --}}
        <div class="card-premium p-8 flex flex-col items-center text-center group">
            <div class="w-20 h-20 bg-indigo-50 dark:bg-indigo-900/40 rounded-3xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>
            </div>
            <h3 class="text-xl font-black text-slate-800 dark:text-white mb-2">Backup Database</h3>
            <p class="text-slate-500 dark:text-slate-400 text-sm mb-8">Ekspor seluruh data tabel (berita, pengumuman, user, dll) ke dalam file SQL.</p>
            <form action="{{ route('admin.backups.database') }}" method="POST">
                @csrf
                <button type="submit" class="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25 active:scale-95 flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                    Mulai Backup SQL
                </button>
            </form>
        </div>

        {{-- Files Backup Card --}}
        <div class="card-premium p-8 flex flex-col items-center text-center group">
            <div class="w-20 h-20 bg-emerald-50 dark:bg-emerald-900/40 rounded-3xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
            </div>
            <h3 class="text-xl font-black text-slate-800 dark:text-white mb-2">Backup File Storage</h3>
            <p class="text-slate-500 dark:text-slate-400 text-sm mb-8">Kompresi seluruh file media (gambar berita, aset, dll) ke dalam file ZIP.</p>
            <form action="{{ route('admin.backups.storage') }}" method="POST">
                @csrf
                <button type="submit" class="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/25 active:scale-95 flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                    Mulai Backup ZIP
                </button>
            </form>
        </div>
    </div>

    {{-- Backups List --}}
    <div class="card-premium overflow-hidden">
        <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 class="font-bold text-slate-800 dark:text-white">Daftar Backup Tersedia</h3>
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">{{ $backups->count() }} Files</span>
        </div>
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr class="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Nama File</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tipe</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Ukuran</th>
                        <th class="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Waktu Pembuatan</th>
                        <th class="px-6 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    @forelse($backups as $backup)
                    <tr class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-all">
                        <td class="px-6 py-4">
                            <span class="text-sm font-bold text-slate-700 dark:text-slate-300">{{ $backup['name'] }}</span>
                        </td>
                        <td class="px-6 py-4">
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black {{ $backup['type'] === 'Database' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700' }} uppercase tracking-tighter">
                                {{ $backup['type'] }}
                            </span>
                        </td>
                        <td class="px-6 py-4">
                            <span class="text-xs font-bold text-slate-500">{{ $backup['size'] }} MB</span>
                        </td>
                        <td class="px-6 py-4">
                            <span class="text-xs font-bold text-slate-500">{{ $backup['date'] }}</span>
                        </td>
                        <td class="px-6 py-4 text-right">
                            <div class="flex items-center justify-end gap-2">
                                @if($backup['type'] === 'Database' || $backup['type'] === 'Files')
                                    <form action="{{ route('admin.backups.restore', $backup['name']) }}" method="POST" onsubmit="return confirm('PERINGATAN: Proses ini akan menimpa data/file saat ini dengan data dari backup ini. Lanjutkan?')">
                                        @csrf
                                        <button type="submit" class="p-2 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/30 rounded-lg transition-colors" title="Restore Backup">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                                        </button>
                                    </form>
                                @endif
                                <a href="{{ route('admin.backups.download', $backup['name']) }}" class="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors" title="Download">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                                </a>
                                <form action="{{ route('admin.backups.destroy', $backup['name']) }}" method="POST" onsubmit="return confirm('Hapus file backup ini?')">
                                    @csrf @method('DELETE')
                                    <button type="submit" class="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors" title="Hapus">
                                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                                    </button>
                                </form>
                            </div>
                        </td>
                    </tr>
                    @empty
                    <tr>
                        <td colspan="5" class="px-6 py-12 text-center">
                            <p class="text-slate-400 italic text-sm">Belum ada file backup yang dibuat.</p>
                        </td>
                    </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>
</div>

{{-- Upload Modal --}}
<div id="upload-modal" class="fixed inset-0 z-[100] hidden">
    <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onclick="this.parentElement.classList.add('hidden')"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md p-6">
        <div class="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden">
            <div class="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <h3 class="font-bold text-slate-800 dark:text-white">Unggah File Backup</h3>
                <button onclick="document.getElementById('upload-modal').classList.add('hidden')" class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
            </div>
            <form action="{{ route('admin.backups.upload') }}" method="POST" enctype="multipart/form-data" class="p-6">
                @csrf
                <div class="mb-6">
                    <label class="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Pilih File (.sql atau .zip)</label>
                    <input type="file" name="backup_file" accept=".sql,.zip" required class="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100">
                </div>
                <div class="flex gap-3">
                    <button type="button" onclick="document.getElementById('upload-modal').classList.add('hidden')" class="flex-1 px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">Batal</button>
                    <button type="submit" class="flex-1 px-4 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25">Unggah Sekarang</button>
                </div>
            </form>
        </div>
    </div>
</div>
</div>

{{-- Processing Overlay --}}
<div id="processing-overlay" class="fixed inset-0 z-[200] hidden">
    <div class="absolute inset-0 bg-slate-900/90 backdrop-blur-xl"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md px-6 text-center">
        <!-- Logo/Icon Animation -->
        <div class="relative w-24 h-24 mx-auto mb-8">
            <div class="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
            <div class="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
            <div class="absolute inset-4 bg-indigo-500/10 rounded-full flex items-center justify-center">
                <svg class="w-10 h-10 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
            </div>
        </div>

        <h3 class="text-3xl font-black text-white mb-2 tracking-tight">Sinkronisasi Data</h3>
        <p class="text-slate-400 text-sm mb-10">Mohon tunggu, kami sedang menyelaraskan database Anda...</p>

        <!-- Progress Bar Container -->
        <div class="relative pt-1">
            <div class="flex mb-4 items-center justify-between">
                <div>
                    <span id="progress-status" class="text-xs font-black inline-block py-1 px-3 uppercase rounded-full text-indigo-600 bg-indigo-200">
                        Memulai...
                    </span>
                </div>
                <div class="text-right">
                    <span id="progress-percentage" class="text-xs font-black inline-block text-indigo-400">
                        0%
                    </span>
                </div>
            </div>
            <div class="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-slate-700 shadow-inner">
                <div id="progress-bar-width" style="width:0%" class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-indigo-600 to-blue-500 transition-all duration-500 ease-out"></div>
            </div>
            <p class="text-[10px] text-slate-500 font-bold uppercase tracking-widest animate-pulse">Jangan menyegarkan atau menutup halaman ini</p>
        </div>
    </div>
</div>

<script>
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            const action = this.getAttribute('action');
            if (action && (action.includes('backup') || action.includes('restore') || action.includes('upload'))) {
                const overlay = document.getElementById('processing-overlay');
                const progressBar = document.getElementById('progress-bar-width');
                const progressText = document.getElementById('progress-percentage');
                const statusText = document.getElementById('progress-status');
                
                overlay.classList.remove('hidden');
                
                // If it's a modal form, hide the modal first
                const modal = this.closest('[id$="-modal"]');
                if (modal) modal.classList.add('hidden');

                // Simulate Progress
                let width = 0;
                const statuses = [
                    { at: 0, text: 'Menyiapkan...' },
                    { at: 20, text: 'Membaca File...' },
                    { at: 45, text: 'Memvalidasi Query...' },
                    { at: 70, text: 'Menulis ke Database...' },
                    { at: 85, text: 'Membersihkan Cache...' }
                ];

                const interval = setInterval(() => {
                    if (width >= 95) {
                        clearInterval(interval);
                    } else {
                        // Progress slows down as it gets higher
                        const increment = width < 50 ? Math.random() * 5 : Math.random() * 1.5;
                        width += increment;
                        if (width > 95) width = 95;
                        
                        progressBar.style.width = width + '%';
                        progressText.innerText = Math.round(width) + '%';

                        // Update status text
                        const currentStatus = statuses.filter(s => width >= s.at).pop();
                        if (currentStatus) statusText.innerText = currentStatus.text;
                    }
                }, 400);
            }
        });
    });
</script>
@endsection
