@extends('admin.layout')

@section('title', 'Dashboard Admin - Politeknik Krakatau')
@section('page-title', 'Dashboard Overview')

@section('content')
<!-- Welcome Header Section -->
<div class="mb-6 md:mb-10 p-5 md:p-8 rounded-xl bg-gradient-to-r from-blue-700 to-indigo-800 text-white shadow-lg relative overflow-hidden">
    <div class="relative z-10">
        <h2 class="text-xl sm:text-2xl md:text-3xl font-black mb-2 leading-tight">Selamat Datang, {{ auth()->user()->name }} 👋</h2>
        <p class="text-blue-100 opacity-90 max-w-xl text-xs sm:text-sm md:text-lg">Kelola konten dan informasi kampus Anda melalui pusat kendali administratif terintegrasi ini.</p>
        
        <div class="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="{{ route('admin.news.create') }}" class="inline-flex items-center justify-center px-5 py-3 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-xl hover:bg-white/30 transition-all font-bold text-sm">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
                Tulis Berita Baru
            </a>
            <a href="{{ route('admin.settings.index') }}" class="inline-flex items-center justify-center px-5 py-3 bg-blue-900/40 text-blue-50 border border-blue-400/30 rounded-xl hover:bg-blue-900/60 transition-all font-bold text-sm">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                </svg>
                Konfigurasi Sistem
            </a>
        </div>
    </div>
    <!-- Abstract background shape -->
    <div class="absolute right-0 bottom-0 top-0 w-1/3 bg-white/5 skew-x-12 translate-x-1/2 hidden sm:block"></div>
</div>

<!-- Statistics Section -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
    <!-- News Stats -->
    <div class="bg-white border-l-4 border-blue-600 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
        <div class="p-4 sm:p-6">
            <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-bold text-blue-600 uppercase tracking-wider">Konten Berita</span>
                <div class="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                    </svg>
                </div>
            </div>
            <div class="flex items-end justify-between">
                <div>
                    <h3 class="text-3xl font-black text-slate-800">{{ $stats['total_news'] }}</h3>
                    <p class="text-slate-500 text-sm font-medium mt-1">Total Artikel</p>
                </div>
                <div class="text-right text-xs">
                    <span class="text-emerald-600 font-bold">{{ $stats['published_news'] }}</span>
                    <span class="text-slate-400 ml-1">Live</span>
                </div>
            </div>
        </div>
        <div class="bg-slate-50 px-6 py-2 border-t border-slate-100 flex items-center">
            <div class="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div class="bg-blue-600 h-full rounded-full" style="width: {{ $stats['total_news'] > 0 ? ($stats['published_news'] / $stats['total_news'] * 100) : 0 }}%"></div>
            </div>
        </div>
    </div>

    <!-- Announcement Stats -->
    <div class="bg-white border-l-4 border-amber-500 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
        <div class="p-4 sm:p-6">
            <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-bold text-amber-600 uppercase tracking-wider">Informasi Ptg</span>
                <div class="p-2 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                    </svg>
                </div>
            </div>
            <div class="flex items-end justify-between">
                <div>
                    <h3 class="text-3xl font-black text-slate-800">{{ $stats['total_announcements'] }}</h3>
                    <p class="text-slate-500 text-sm font-medium mt-1">Pengumuman</p>
                </div>
                <div class="text-right text-xs">
                    <span class="text-amber-600 font-bold">{{ $stats['active_announcements'] }}</span>
                    <span class="text-slate-400 ml-1">Aktif</span>
                </div>
            </div>
        </div>
        <div class="bg-slate-50 px-6 py-2 border-t border-slate-100 flex items-center">
            <div class="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div class="bg-amber-500 h-full rounded-full" style="width: 100%"></div>
            </div>
        </div>
    </div>

    <!-- Program Stats -->
    <div class="bg-white border-l-4 border-emerald-500 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
        <div class="p-4 sm:p-6">
            <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-bold text-emerald-600 uppercase tracking-wider">Akademik</span>
                <div class="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                    </svg>
                </div>
            </div>
            <div class="flex items-end justify-between">
                <div>
                    <h3 class="text-3xl font-black text-slate-800">{{ $stats['total_programs'] }}</h3>
                    <p class="text-slate-500 text-sm font-medium mt-1">Program Studi</p>
                </div>
                <div class="text-right text-xs">
                    <span class="text-emerald-600 font-bold">{{ $stats['active_programs'] }}</span>
                    <span class="text-slate-400 ml-1">Aktif</span>
                </div>
            </div>
        </div>
        <div class="bg-slate-50 px-6 py-2 border-t border-slate-100 flex items-center">
            <div class="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div class="bg-emerald-500 h-full rounded-full" style="width: 100%"></div>
            </div>
        </div>
    </div>

    <!-- User Stats -->
    <div class="bg-white border-l-4 border-indigo-500 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
        <div class="p-4 sm:p-6">
            <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-bold text-indigo-600 uppercase tracking-wider">Manajemen</span>
                <div class="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                    </svg>
                </div>
            </div>
            <div class="flex items-end justify-between">
                <div>
                    <h3 class="text-3xl font-black text-slate-800">{{ $stats['total_users'] }}</h3>
                    <p class="text-slate-500 text-sm font-medium mt-1">Pengguna</p>
                </div>
                <div class="text-right text-xs text-indigo-600 font-semibold">
                    Administrator
                </div>
            </div>
        </div>
        <div class="bg-slate-50 px-6 py-2 border-t border-slate-100 flex items-center">
            <div class="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div class="bg-indigo-500 h-full rounded-full" style="width: 100%"></div>
            </div>
        </div>
    </div>
</div>

<!-- Visitor Analytics Section -->
<div class="mb-10">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div class="flex items-center">
            <div class="w-1.5 h-8 bg-indigo-600 rounded-full mr-3"></div>
            <h3 class="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">Analisis Pengunjung</h3>
        </div>
        <div class="flex">
            <div class="px-3 py-1.5 bg-indigo-50 rounded-xl border border-indigo-100 flex items-center">
                <div class="w-2 h-2 bg-indigo-600 rounded-full animate-pulse mr-2"></div>
                <span class="text-[10px] font-black text-indigo-700 uppercase tracking-wider">Live tracking enable</span>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Main Stats Card -->
        <div class="lg:col-span-1 space-y-6">
            <div class="bg-indigo-600 p-6 rounded-xl shadow-lg text-white relative overflow-hidden group h-full flex flex-col justify-between">
                <div class="relative z-10">
                    <h4 class="text-xs font-bold text-indigo-100 uppercase tracking-widest mb-4">Total Kunjungan</h4>
                    <div class="text-4xl font-black mb-1">{{ number_format($stats['total_visits']) }}</div>
                    <div class="text-indigo-200 text-xs font-medium">{{ number_format($stats['unique_visitors']) }} Pengunjung Unik</div>
                </div>
                
                <div class="relative z-10 mt-8 pt-6 border-t border-white/10">
                    <div class="flex items-center justify-between text-xs mb-2 text-indigo-100">
                        <span>Hari Ini</span>
                        <span class="font-bold">{{ number_format($stats['visits_today']) }}</span>
                    </div>
                    <div class="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                        <div class="bg-white h-full" style="width: 70%"></div>
                    </div>
                </div>
                <!-- Icons decoration -->
                <div class="absolute -right-6 -bottom-6 w-32 h-32 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
            </div>
        </div>

        <!-- Weekly Chart -->
        <div class="lg:col-span-2 card-premium">
            <div class="flex items-center justify-between mb-6">
                <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tren Kunjungan 7 Hari Terakhir</h4>
            </div>
            <div class="h-[200px]">
                <canvas id="visitorChart"></canvas>
            </div>
        </div>

        <!-- Devices & Geolocation Info -->
        <div class="lg:col-span-1 space-y-6">
            <!-- Device Distribution -->
            <div class="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-100 h-full">
                <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Device Terpoluler</h4>
                <div class="space-y-4">
                    <div class="flex items-center justify-between group">
                        <div class="flex items-center gap-3">
                            <div class="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l2-1h2l2 1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            </div>
                            <span class="text-sm font-bold text-slate-700">Desktop</span>
                        </div>
                        <span class="text-sm font-black text-slate-900">{{ number_format($stats['desktop_users']) }}</span>
                    </div>
                    <div class="flex items-center justify-between group">
                        <div class="flex items-center gap-3">
                            <div class="p-2 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                            </div>
                            <span class="text-sm font-bold text-slate-700">Mobile</span>
                        </div>
                        <span class="text-sm font-black text-slate-900">{{ number_format($stats['mobile_users']) }}</span>
                    </div>
                </div>

                <!-- Top Cities -->
                <div class="mt-8 pt-6 border-t border-slate-100">
                    <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Wilayah Teratas</h4>
                    <div class="space-y-3">
                        @forelse($top_cities as $city)
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                    <span class="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
                                    <span class="text-xs font-bold text-slate-600">{{ $city->city }}</span>
                                </div>
                                <span class="text-[10px] font-black px-2 py-0.5 bg-slate-100 rounded-full text-slate-500">{{ $city->total }}</span>
                            </div>
                        @empty
                            <p class="text-[10px] text-slate-400 italic">Mencari data lokasi...</p>
                        @endforelse
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Main Grid Section -->
<div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
    <!-- Recent Activity Tables (2/3 width) -->
    <div class="xl:col-span-2 space-y-8">
        <!-- Recent News -->
        <div class="card-premium overflow-hidden !p-0">
            <div class="px-6 py-5 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
                <div class="flex items-center">
                    <div class="w-2 h-6 bg-blue-600 rounded-full mr-3"></div>
                    <h3 class="font-bold text-slate-800 text-lg">Berita Terkini</h3>
                </div>
                <a href="{{ route('admin.news.index') }}" class="text-blue-600 hover:text-blue-700 font-bold text-sm bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">Kelola Semua</a>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead class="bg-slate-50/50 text-slate-500 text-[11px] uppercase tracking-widest font-bold">
                        <tr>
                            <th class="px-6 py-3 border-b border-slate-100">Konten</th>
                            <th class="px-6 py-3 border-b border-slate-100 text-center">Status</th>
                            <th class="px-6 py-3 border-b border-slate-100 text-right hidden sm:table-cell">Tanggal</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        @forelse($recent_news as $news)
                            <tr class="hover:bg-slate-50/80 transition-colors group">
                                <td class="px-6 py-4">
                                    <p class="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors line-clamp-1">{{ $news->title }}</p>
                                    <p class="text-[10px] text-slate-400 mt-0.5">Penulis: {{ $news->user->name }}</p>
                                </td>
                                <td class="px-6 py-4 text-center">
                                    <span class="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-black uppercase {{ $news->is_published ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-100 text-slate-500 border border-slate-200' }}">
                                        {{ $news->is_published ? 'LIVE' : 'DRAFT' }}
                                    </span>
                                </td>
                                <td class="px-6 py-4 text-right hidden sm:table-cell">
                                    <p class="text-[11px] font-medium text-slate-500">{{ $news->created_at->format('d/m/Y') }}</p>
                                </td>
                            </tr>
                        @empty
                            <tr>
                                <td colspan="3" class="px-6 py-12 text-center text-slate-400 italic text-sm">Belum ada data berita tersedia.</td>
                            </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Recent Announcements -->
        <div class="card-premium overflow-hidden !p-0">
            <div class="px-6 py-5 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between">
                <div class="flex items-center">
                    <div class="w-2 h-6 bg-amber-500 rounded-full mr-3"></div>
                    <h3 class="font-bold text-slate-800 text-lg">Pengumuman Terbaru</h3>
                </div>
                <a href="{{ route('admin.announcements.index') }}" class="text-amber-600 hover:text-amber-700 font-bold text-sm bg-amber-50 px-3 py-1.5 rounded-lg transition-colors">Kelola Semua</a>
            </div>
            <div class="px-6 py-2">
                @forelse($recent_announcements as $announcement)
                    <div class="py-4 flex items-center justify-between border-b last:border-0 border-slate-50 group hover:bg-slate-50/50 rounded-xl px-2 transition-all">
                        <div class="flex items-start">
                            <div class="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mr-4 flex-shrink-0 group-hover:bg-amber-500 group-hover:text-white transition-all">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
                                </svg>
                            </div>
                            <div>
                                <h4 class="text-sm font-bold text-slate-700 line-clamp-1 group-hover:text-amber-600 transition-colors">{{ $announcement->title }}</h4>
                                <p class="text-[10px] text-slate-400 mt-0.5">{{ $announcement->created_at->diffForHumans() }}</p>
                            </div>
                        </div>
                        <span class="text-[10px] font-black text-slate-300 group-hover:text-amber-400 transition-colors px-2">DETAIL →</span>
                    </div>
                @empty
                    <div class="py-10 text-center text-slate-400 italic text-sm">Belum ada pengumuman baru.</div>
                @endforelse
            </div>
        </div>
    </div>

    <!-- Rights Side (1/3 width) -->
    <div class="space-y-8">
        <!-- Quick Help / Documentation -->
        <div class="bg-indigo-900 rounded-xl p-6 text-white shadow-lg overflow-hidden relative">
            <h3 class="text-lg font-bold mb-4 relative z-10">Pusat Bantuan</h3>
            <p class="text-indigo-200 text-sm mb-6 relative z-10">Butuh panduan dalam mengoperasikan panel administrasi? Cek dokumentasi atau hubungi tim IT.</p>
            <div class="space-y-3 relative z-10">
                <a href="#" class="flex items-center p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all border border-white/10 group">
                    <div class="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mr-3 group-hover:bg-blue-500 transition-all">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                        </svg>
                    </div>
                    <span class="text-sm font-medium">Buku Panduan Admin</span>
                </a>
                <a href="#" class="flex items-center p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-all border border-white/10 group">
                    <div class="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mr-3 group-hover:bg-emerald-500 transition-all">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path>
                        </svg>
                    </div>
                    <span class="text-sm font-medium">Tiket Dukungan IT</span>
                </a>
            </div>
            <!-- Decorative circle -->
            <div class="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
        </div>

        <!-- System Information -->
        <div class="card-premium">
            <h3 class="font-bold text-slate-800 text-lg mb-4 flex items-center">
                <svg class="w-5 h-5 mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Info Sistem
            </h3>
            <div class="space-y-4">
                <div class="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                    <span class="text-slate-500">Versi App</span>
                    <span class="font-mono bg-slate-100 px-2 py-0.5 rounded text-[10px] font-bold text-slate-700">v1.2.0-stable</span>
                </div>
                <div class="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                    <span class="text-slate-500">Server Time</span>
                    <span class="text-slate-800 font-bold uppercase text-[11px]">{{ now()->format('H:i T') }}</span>
                </div>
                <div class="flex justify-between items-center text-sm border-b border-slate-50 pb-2">
                    <span class="text-slate-500">Framework</span>
                    <span class="text-indigo-600 font-bold text-[11px]">Laravel 10.x</span>
                </div>
                <div class="flex justify-between items-center text-sm">
                    <span class="text-slate-500">Security State</span>
                    <span class="flex items-center text-emerald-600 font-bold text-[11px]">
                        <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M2.166 4.9L10 .155 17.834 4.9a2 2 0 011.166 1.8v10.333a2 2 0 01-1.166 1.8l-7.834 4.745L2.166 18.833A2 2 0 011 17.033V6.7a2 2 0 011.166-1.8zM10 2.044L3 6.3V16.7l7 4.241 7-4.241V6.3l-7-4.256z" clip-rule="evenodd"></path>
                        </svg>
                        Protected
                    </span>
                </div>
            </div>
        </div>
    </div>
</div>
@push('scripts')
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const ctx = document.getElementById('visitorChart').getContext('2d');
        
        // Data from Controller
        const chartData = @json($visitor_chart_data);
        const labels = chartData.map(item => item.label);
        const counts = chartData.map(item => item.count);

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Visits',
                    data: counts,
                    fill: true,
                    backgroundColor: 'rgba(79, 70, 229, 0.1)',
                    borderColor: 'rgb(79, 70, 229)',
                    borderWidth: 3,
                    pointBackgroundColor: 'rgb(255, 255, 255)',
                    pointBorderColor: 'rgb(79, 70, 229)',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: '#1e293b',
                        titleFont: { size: 13, weight: 'bold' },
                        bodyFont: { size: 12 },
                        padding: 10,
                        cornerRadius: 8,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            color: 'rgba(0, 0, 0, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            precision: 0,
                            font: { size: 10, weight: 'bold' },
                            color: '#94a3b8'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: { size: 10, weight: 'bold' },
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    });
</script>
@endpush
@endsection
