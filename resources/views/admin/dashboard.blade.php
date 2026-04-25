@extends('admin.layout')

@section('title', 'Dashboard Admin - Politeknik Krakatau')
@section('page-title', 'Overview Dashboard')

@section('content')
<div class="space-y-10 animate-fade-in">
    <!-- Welcome Header Section -->
    <div class="relative overflow-hidden rounded-[2.5rem] bg-indigo-900 text-white shadow-2xl shadow-indigo-500/20">
        {{-- Decorative Mesh --}}
        <div class="absolute inset-0 opacity-20">
            <div class="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
            <div class="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div class="relative z-10 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div class="max-w-2xl">
                @php
                    $hour = date('H');
                    $greeting = $hour < 12 ? 'Selamat Pagi' : ($hour < 15 ? 'Selamat Siang' : ($hour < 18 ? 'Selamat Sore' : 'Selamat Malam'));
                @endphp
                <h2 class="text-3xl sm:text-4xl font-black mb-4 leading-tight tracking-tight">
                    {{ $greeting }}, {{ explode(' ', auth()->user()->name)[0] }}! <span class="animate-bounce inline-block">👋</span>
                </h2>
                <p class="text-indigo-100/80 text-base sm:text-lg font-medium leading-relaxed">
                    Senang melihat Anda kembali. Berikut adalah rangkuman aktivitas dan statistik terbaru dari portal Politeknik Krakatau hari ini.
                </p>
                
                <div class="mt-8 flex flex-wrap gap-4">
                    <a href="{{ route('admin.news.create') }}" class="group flex items-center gap-3 px-6 py-3.5 bg-white text-indigo-900 rounded-2xl font-black text-sm transition-all hover:scale-105 hover:shadow-xl active:scale-95">
                        <svg class="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
                        Buat Konten Baru
                    </a>
                    <a href="{{ route('admin.settings.index') }}" class="flex items-center gap-3 px-6 py-3.5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-black text-sm transition-all hover:bg-white/20 active:scale-95">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path></svg>
                        Pengaturan Sistem
                    </a>
                </div>
            </div>

            {{-- Illustration or Badge --}}
            <div class="hidden lg:block relative">
                <div class="w-48 h-48 bg-white/10 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-3xl animate-pulse">
                    <span class="text-7xl">📊</span>
                </div>
                <div class="absolute -top-4 -right-4 w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg border-4 border-indigo-900 animate-bounce">
                    <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
                </div>
            </div>
        </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        @php
            $statItems = [
                ['label' => 'Berita Kampus', 'val' => $stats['total_news'], 'sub' => $stats['published_news'] . ' Live', 'icon' => 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z', 'color' => 'indigo'],
                ['label' => 'Pengumuman', 'val' => $stats['total_announcements'], 'sub' => $stats['active_announcements'] . ' Aktif', 'icon' => 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', 'color' => 'amber'],
                ['label' => 'Program Studi', 'val' => $stats['total_programs'], 'sub' => $stats['active_programs'] . ' Prodi', 'icon' => 'M12 14l9-5-9-5-9 5 9 5z', 'color' => 'emerald'],
                ['label' => 'Admin & Editor', 'val' => $stats['total_users'], 'sub' => 'Staf Internal', 'icon' => 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z', 'color' => 'blue'],
            ];
        @endphp

        @foreach($statItems as $item)
            <div class="card-premium group hover:-translate-y-2">
                <div class="flex items-start justify-between mb-6">
                    <div class="w-14 h-14 rounded-2xl bg-{{ $item['color'] }}-50 dark:bg-{{ $item['color'] }}-900/20 flex items-center justify-center text-{{ $item['color'] }}-600 dark:text-{{ $item['color'] }}-400 group-hover:bg-{{ $item['color'] }}-600 group-hover:text-white transition-all duration-500 shadow-inner">
                        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="{{ $item['icon'] }}"/></svg>
                    </div>
                    <div class="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-200 dark:border-slate-800">
                        Overview
                    </div>
                </div>
                <h4 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{{ $item['label'] }}</h4>
                <div class="flex items-baseline gap-3">
                    <span class="text-3xl font-black text-slate-800 dark:text-white">{{ $item['val'] }}</span>
                    <span class="text-xs font-bold text-{{ $item['color'] }}-600 dark:text-{{ $item['color'] }}-400">{{ $item['sub'] }}</span>
                </div>
            </div>
        @endforeach
    </div>

    <!-- Main Content Section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <!-- Visitor Analytics (2/3) -->
        <div class="lg:col-span-2 space-y-8">
            <div class="card-premium h-full">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                    <div>
                        <h3 class="text-xl font-black text-slate-800 dark:text-white tracking-tight">Grafik Pengunjung</h3>
                        <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Aktivitas Traffic 7 Hari Terakhir</p>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="text-right hidden sm:block">
                            <p class="text-[10px] font-black text-slate-400 uppercase">Total Hits</p>
                            <p class="text-lg font-black text-indigo-600">{{ number_format($stats['total_visits']) }}</p>
                        </div>
                        <div class="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-2"></div>
                        <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                        </div>
                    </div>
                </div>
                
                <div class="h-80 w-full">
                    <canvas id="visitorChart"></canvas>
                </div>
            </div>
        </div>

        <!-- System Info & Logs (1/3) -->
        <div class="space-y-8">
            <!-- Quick Link Cards -->
            <div class="grid grid-cols-2 gap-4">
                <div class="card-premium !p-4 text-center group cursor-pointer hover:border-indigo-500 transition-colors">
                    <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                    </div>
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visit Site</p>
                </div>
                <div class="card-premium !p-4 text-center group cursor-pointer hover:border-emerald-500 transition-colors">
                    <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                    </div>
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Backup</p>
                </div>
            </div>

            <!-- Device Info -->
            <div class="card-premium">
                <h4 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Device Usage</h4>
                <div class="space-y-6">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l2-1h2l2 1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                            </div>
                            <span class="text-sm font-bold text-slate-700 dark:text-slate-300">Desktop</span>
                        </div>
                        <span class="text-sm font-black text-slate-900 dark:text-white">{{ number_format($stats['desktop_users']) }}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                            </div>
                            <span class="text-sm font-bold text-slate-700 dark:text-slate-300">Mobile</span>
                        </div>
                        <span class="text-sm font-black text-slate-900 dark:text-white">{{ number_format($stats['mobile_users']) }}</span>
                    </div>
                </div>
            </div>

            <!-- Recent Log -->
            <div class="card-premium">
                <h4 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Recent Activity</h4>
                <div class="space-y-5">
                    @foreach($recent_news->take(3) as $news)
                        <div class="flex gap-4">
                            <div class="w-1 h-10 bg-indigo-500 rounded-full shrink-0"></div>
                            <div>
                                <p class="text-xs font-bold text-slate-800 dark:text-white line-clamp-1">{{ $news->title }}</p>
                                <p class="text-[10px] text-slate-400 font-bold uppercase mt-1">{{ $news->created_at->diffForHumans() }}</p>
                            </div>
                        </div>
                    @endforeach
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
        const chartData = @json($visitor_chart_data);
        
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(79, 70, 229, 0.4)');
        gradient.addColorStop(1, 'rgba(79, 70, 229, 0.0)');

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: chartData.map(d => d.label),
                datasets: [{
                    data: chartData.map(d => d.count),
                    fill: true,
                    backgroundColor: gradient,
                    borderColor: '#4f46e5',
                    borderWidth: 4,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#4f46e5',
                    pointBorderWidth: 3,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { display: true, color: 'rgba(0,0,0,0.05)', drawBorder: false },
                        ticks: { font: { size: 10, weight: '900' }, color: '#94a3b8' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 10, weight: '900' }, color: '#94a3b8' }
                    }
                }
            }
        });
    });
</script>
@endpush
@endsection
