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
                        <h3 class="text-xl font-black text-slate-800 dark:text-white tracking-tight">Tren Pengunjung</h3>
                        <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Aktivitas Traffic 7 Hari Terakhir</p>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="text-right hidden sm:block">
                            <p class="text-[10px] font-black text-slate-400 uppercase">Hits Hari Ini</p>
                            <p class="text-lg font-black text-indigo-600">{{ number_format($stats['visits_today']) }}</p>
                        </div>
                        <div class="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-2"></div>
                        <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                        </div>
                    </div>
                </div>
                
                <div id="visitorChart" class="h-80 w-full"></div>
            </div>

            <!-- Top News Bar Chart -->
            <div class="card-premium">
                <div class="flex items-center justify-between mb-8">
                    <div>
                        <h3 class="text-xl font-black text-slate-800 dark:text-white tracking-tight">Performa Berita</h3>
                        <p class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Top 5 Berita dengan View Terbanyak</p>
                    </div>
                    <div class="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m0 0a2 2 0 002 2h2a2 2 0 002-2v-7a2 2 0 00-2-2h-2a2 2 0 00-2 2v7"/></svg>
                    </div>
                </div>
                <div id="newsChart" class="h-80 w-full"></div>
            </div>
        </div>

        <!-- System Info & Logs (1/3) -->
        <div class="space-y-8">
            <!-- Device Distribution Pie Chart -->
            <div class="card-premium">
                <h4 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Device Distribution</h4>
                <div id="deviceChart" class="h-64 w-full"></div>
                
                <div class="mt-6 space-y-4">
                    <div class="flex items-center justify-between p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-900/10">
                        <div class="flex items-center gap-3">
                            <div class="w-2 h-2 rounded-full bg-indigo-500"></div>
                            <span class="text-xs font-bold text-slate-600 dark:text-slate-400">Desktop</span>
                        </div>
                        <span class="text-xs font-black text-slate-900 dark:text-white">{{ number_format($stats['desktop_users']) }}</span>
                    </div>
                    <div class="flex items-center justify-between p-3 rounded-2xl bg-purple-50 dark:bg-purple-900/10">
                        <div class="flex items-center gap-3">
                            <div class="w-2 h-2 rounded-full bg-purple-500"></div>
                            <span class="text-xs font-bold text-slate-600 dark:text-slate-400">Mobile</span>
                        </div>
                        <span class="text-xs font-black text-slate-900 dark:text-white">{{ number_format($stats['mobile_users']) }}</span>
                    </div>
                </div>
            </div>

            <!-- Recent Log -->
            <div class="card-premium">
                <div class="flex items-center justify-between mb-6">
                    <h4 class="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Recent Activity</h4>
                    <a href="{{ route('admin.audit-logs.index') }}" class="text-[10px] font-black text-indigo-500 uppercase hover:underline">View All</a>
                </div>
                <div class="space-y-5">
                    @foreach($recent_news->take(4) as $news)
                        <div class="flex gap-4 group">
                            <div class="w-1 h-10 bg-indigo-500 rounded-full shrink-0 group-hover:h-12 transition-all"></div>
                            <div>
                                <p class="text-xs font-bold text-slate-800 dark:text-white line-clamp-1 group-hover:text-indigo-500 transition-colors">{{ $news->title }}</p>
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
<script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        // Visitor Chart
        const visitorData = @json($visitor_chart_data);
        const visitorOptions = {
            series: [{
                name: 'Pengunjung',
                data: visitorData.map(d => d.count)
            }],
            chart: {
                height: 320,
                type: 'area',
                toolbar: { show: false },
                zoom: { enabled: false },
                fontFamily: 'Plus Jakarta Sans, sans-serif'
            },
            dataLabels: { enabled: false },
            stroke: { curve: 'smooth', width: 4, colors: ['#4f46e5'] },
            fill: {
                type: 'gradient',
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: 0.45,
                    opacityTo: 0.05,
                    stops: [20, 100, 100, 100]
                }
            },
            xaxis: {
                categories: visitorData.map(d => d.label),
                axisBorder: { show: false },
                axisTicks: { show: false },
                labels: { style: { colors: '#94a3b8', fontWeight: 700 } }
            },
            yaxis: {
                labels: { style: { colors: '#94a3b8', fontWeight: 700 } }
            },
            grid: {
                borderColor: 'rgba(148, 163, 184, 0.1)',
                strokeDashArray: 4
            },
            tooltip: { theme: 'dark' }
        };
        new ApexCharts(document.querySelector("#visitorChart"), visitorOptions).render();

        // News Performance Chart
        const topNews = @json($top_news);
        const newsOptions = {
            series: [{
                name: 'Views',
                data: topNews.map(n => n.views)
            }],
            chart: {
                height: 320,
                type: 'bar',
                toolbar: { show: false },
                fontFamily: 'Plus Jakarta Sans, sans-serif'
            },
            plotOptions: {
                bar: {
                    borderRadius: 8,
                    horizontal: true,
                    barHeight: '60%',
                    distributed: true
                }
            },
            colors: ['#4f46e5', '#6366f1', '#818cf8', '#94a3b8', '#cbd5e1'],
            dataLabels: { enabled: false },
            xaxis: {
                categories: topNews.map(n => n.title.substring(0, 20) + '...'),
                labels: { style: { colors: '#94a3b8', fontWeight: 700 } }
            },
            yaxis: {
                labels: { style: { colors: '#94a3b8', fontWeight: 700 } }
            },
            grid: { show: false },
            legend: { show: false },
            tooltip: { theme: 'dark' }
        };
        new ApexCharts(document.querySelector("#newsChart"), newsOptions).render();

        // Device Chart
        const deviceOptions = {
            series: [{{ $stats['desktop_users'] }}, {{ $stats['mobile_users'] }}],
            chart: {
                height: 250,
                type: 'donut',
                fontFamily: 'Plus Jakarta Sans, sans-serif'
            },
            labels: ['Desktop', 'Mobile'],
            colors: ['#4f46e5', '#a855f7'],
            stroke: { show: false },
            plotOptions: {
                pie: {
                    donut: {
                        size: '75%',
                        labels: {
                            show: true,
                            total: {
                                show: true,
                                label: 'Total Visits',
                                color: '#94a3b8',
                                formatter: function (w) {
                                    return w.globals.seriesTotals.reduce((a, b) => a + b, 0)
                                }
                            }
                        }
                    }
                }
            },
            dataLabels: { enabled: false },
            legend: { show: false },
            tooltip: { theme: 'dark' }
        };
        new ApexCharts(document.querySelector("#deviceChart"), deviceOptions).render();
    });
</script>
@endpush
@endsection
