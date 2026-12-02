import { useEffect, useRef } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const timeAgo = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const now = new Date();
    const diffSec = Math.floor((now - date) / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHr = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHr / 24);

    if (diffDay > 0) return `${diffDay} hari lalu`;
    if (diffHr > 0) return `${diffHr} jam lalu`;
    if (diffMin > 0) return `${diffMin} mnt lalu`;
    return 'Baru saja';
};

export default function Dashboard({
    stats = {},
    recent_news = [],
    recent_announcements = [],
    visitor_chart_data = [],
    top_cities = [],
    top_news = [],
}) {
    const { props: pageProps } = usePage();
    const authUser = pageProps.auth?.user || {};

    const visitorChartRef = useRef(null);
    const newsChartRef = useRef(null);
    const deviceChartRef = useRef(null);

    const hour = new Date().getHours();
    const greeting =
        hour < 12 ? 'Selamat Pagi' : hour < 15 ? 'Selamat Siang' : hour < 18 ? 'Selamat Sore' : 'Selamat Malam';

    const firstName = (authUser.name || 'Admin').split(' ')[0];
    const todayFormatted = new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const desktopCount = stats.desktop_users || 0;
    const mobileCount = stats.mobile_users || 0;
    const tabletCount = stats.tablet_users || 0;
    const totalDevices = desktopCount + mobileCount + tabletCount;

    const maxCityTotal = top_cities.length > 0 ? Math.max(...top_cities.map((c) => c.total || 0), 1) : 1;

    useEffect(() => {
        const instances = [];

        const renderCharts = () => {
            if (typeof window === 'undefined' || !window.ApexCharts) return;

            if (visitorChartRef.current) {
                visitorChartRef.current.innerHTML = '';
                const vData = visitor_chart_data || [];
                const chart = new window.ApexCharts(visitorChartRef.current, {
                    series: [{ name: 'Pengunjung', data: vData.map((d) => d.count) }],
                    chart: {
                        height: 270,
                        type: 'area',
                        toolbar: { show: false },
                        zoom: { enabled: false },
                        fontFamily: 'inherit',
                    },
                    dataLabels: { enabled: false },
                    stroke: { curve: 'smooth', width: 3, colors: ['#2563eb'] },
                    fill: {
                        type: 'gradient',
                        gradient: {
                            shadeIntensity: 1,
                            opacityFrom: 0.35,
                            opacityTo: 0.03,
                            stops: [15, 100],
                        },
                    },
                    xaxis: {
                        categories: vData.map((d) => d.label),
                        axisBorder: { show: false },
                        axisTicks: { show: false },
                        labels: { style: { colors: '#94a3b8', fontSize: '11px', fontWeight: 600 } },
                    },
                    yaxis: {
                        labels: { style: { colors: '#94a3b8', fontSize: '11px' } },
                    },
                    grid: {
                        borderColor: 'rgba(148, 163, 184, 0.16)',
                        strokeDashArray: 4,
                        yaxis: { lines: { show: true } },
                    },
                    tooltip: { theme: 'dark' },
                });
                chart.render();
                instances.push(chart);
            }

            if (newsChartRef.current && top_news && top_news.length > 0) {
                newsChartRef.current.innerHTML = '';
                const chart = new window.ApexCharts(newsChartRef.current, {
                    series: [{ name: 'Views', data: top_news.map((n) => n.views || 0) }],
                    chart: {
                        height: 270,
                        type: 'bar',
                        toolbar: { show: false },
                        fontFamily: 'inherit',
                    },
                    plotOptions: {
                        bar: {
                            borderRadius: 8,
                            horizontal: true,
                            barHeight: '56%',
                            distributed: true,
                        },
                    },
                    colors: ['#061844', '#2563eb', '#3b82f6', '#f59e0b', '#059669'],
                    dataLabels: {
                        enabled: true,
                        style: { fontSize: '11px', colors: ['#fff'] },
                    },
                    xaxis: {
                        categories: top_news.map((n) => {
                            const t = n.title || '';
                            return t.length > 26 ? `${t.substring(0, 26)}...` : t;
                        }),
                        labels: { style: { colors: '#94a3b8', fontSize: '11px' } },
                    },
                    yaxis: {
                        labels: { style: { colors: '#94a3b8', fontSize: '11px', fontWeight: 600 } },
                    },
                    grid: { borderColor: 'rgba(148, 163, 184, 0.12)', strokeDashArray: 4 },
                    legend: { show: false },
                    tooltip: { theme: 'dark' },
                });
                chart.render();
                instances.push(chart);
            }

            if (deviceChartRef.current) {
                deviceChartRef.current.innerHTML = '';
                const chart = new window.ApexCharts(deviceChartRef.current, {
                    series: [desktopCount, mobileCount, tabletCount],
                    chart: {
                        height: 220,
                        type: 'donut',
                        fontFamily: 'inherit',
                    },
                    labels: ['Desktop', 'Mobile', 'Tablet'],
                    colors: ['#061844', '#2563eb', '#f59e0b'],
                    stroke: { show: false },
                    plotOptions: {
                        pie: {
                            donut: {
                                size: '74%',
                                labels: {
                                    show: true,
                                    total: {
                                        show: true,
                                        label: 'Total Akses',
                                        color: '#94a3b8',
                                        fontSize: '11px',
                                        formatter: (w) => w.globals.seriesTotals.reduce((a, b) => a + b, 0).toLocaleString(),
                                    },
                                },
                            },
                        },
                    },
                    dataLabels: { enabled: false },
                    legend: { show: false },
                    tooltip: { theme: 'dark' },
                });
                chart.render();
                instances.push(chart);
            }
        };

        if (!window.ApexCharts) {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/apexcharts';
            script.onload = renderCharts;
            document.head.appendChild(script);
        } else {
            renderCharts();
        }

        return () => {
            instances.forEach((c) => {
                try {
                    c.destroy();
                } catch (e) {}
            });
        };
    }, [visitor_chart_data, top_news, desktopCount, mobileCount, tabletCount]);

    return (
        <AdminLayout title="Dashboard" subtitle="Ringkasan & Analitik Portal">
            <Head title="Dashboard Admin - Politeknik Krakatau" />

            <div className="space-y-6">
                {/* Executive Greeting Hero Banner */}
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#061844] via-[#0a2563] to-[#051336] p-6 sm:p-8 text-white shadow-xl border border-white/10">
                    <div
                        className="absolute inset-0 pointer-events-none opacity-60"
                        style={{
                            backgroundImage:
                                'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                        }}
                    />
                    <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 left-1/3 w-72 h-72 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-amber-200 mb-3">
                                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                                <span>{todayFormatted}</span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                                {greeting}, <span className="text-amber-400">{firstName}!</span>
                            </h2>
                            <p className="text-sm text-blue-100/80 mt-1.5 max-w-2xl">
                                Pantau performa portal, statistik kunjungan, dan kelola publikasi akademik Politeknik Krakatau dari satu tempat.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <Link
                                href="/admin/news/create"
                                className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/30 transition-all"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 4v16m8-8H4" />
                                </svg>
                                <span>Tambah Berita</span>
                            </Link>
                            <Link
                                href="/admin/announcements/create"
                                className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-xl shadow-md transition-all"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                <span>Pengumuman</span>
                            </Link>
                            <Link
                                href="/admin/beranda-konten"
                                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold rounded-xl backdrop-blur-sm transition-all"
                            >
                                <span>Konten Beranda</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Primary Content KPIs (4 Cards) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link
                        href="/admin/news"
                        className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-blue-400 dark:hover:border-blue-600 transition-all"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Berita Kampus</span>
                            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex items-baseline justify-between">
                            <span className="text-3xl font-black text-slate-900 dark:text-white">
                                {(stats.total_news || 0).toLocaleString()}
                            </span>
                            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-xl">
                                {stats.published_news || 0} Tayang
                            </span>
                        </div>
                    </Link>

                    <Link
                        href="/admin/announcements"
                        className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-amber-300 dark:hover:border-amber-700 transition-all"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pengumuman</span>
                            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex items-baseline justify-between">
                            <span className="text-3xl font-black text-slate-900 dark:text-white">
                                {(stats.total_announcements || 0).toLocaleString()}
                            </span>
                            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-xl">
                                {stats.active_announcements || 0} Aktif
                            </span>
                        </div>
                    </Link>

                    <Link
                        href="/admin/programs"
                        className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-700 transition-all"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Program Studi</span>
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex items-baseline justify-between">
                            <span className="text-3xl font-black text-slate-900 dark:text-white">
                                {(stats.total_programs || 0).toLocaleString()}
                            </span>
                            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-xl">
                                {stats.active_programs || 0} Aktif
                            </span>
                        </div>
                    </Link>

                    <Link
                        href="/admin/users"
                        className="group p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Admin &amp; Staf</span>
                            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex items-baseline justify-between">
                            <span className="text-3xl font-black text-slate-900 dark:text-white">
                                {(stats.total_users || 0).toLocaleString()}
                            </span>
                            <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-xl">
                                Terdaftar
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Visitor Summary Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Kunjungan</p>
                            <p className="text-lg font-black text-slate-900 dark:text-white">
                                {(stats.total_visits || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Pengunjung Unik</p>
                            <p className="text-lg font-black text-slate-900 dark:text-white">
                                {(stats.unique_visitors || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Kunjungan Hari Ini</p>
                            <p className="text-lg font-black text-slate-900 dark:text-white">
                                {(stats.visits_today || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Unik Hari Ini</p>
                            <p className="text-lg font-black text-slate-900 dark:text-white">
                                {(stats.unique_today || 0).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Charts & Side Insights */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left 8 Cols: Visitor Trend & News Performance */}
                    <div className="lg:col-span-8 space-y-6">
                        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                                <div>
                                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Tren Pengunjung</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        Aktivitas traffic portal dalam 7 hari terakhir
                                    </p>
                                </div>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900 text-xs">
                                    <span className="text-slate-500 dark:text-slate-400">Hari Ini:</span>
                                    <span className="font-black text-blue-600 dark:text-blue-400">
                                        {(stats.visits_today || 0).toLocaleString()}
                                    </span>
                                </div>
                            </div>
                            <div ref={visitorChartRef} className="h-72 w-full" />
                        </div>

                        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-base font-bold text-slate-900 dark:text-white">Performa Berita Terpopuler</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        5 artikel dengan jumlah pembaca terbanyak
                                    </p>
                                </div>
                                <Link
                                    href="/admin/news"
                                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    Kelola Berita →
                                </Link>
                            </div>
                            {top_news && top_news.length > 0 ? (
                                <div ref={newsChartRef} className="h-72 w-full" />
                            ) : (
                                <div className="h-56 flex flex-col items-center justify-center text-slate-400 text-sm border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                                    <span>Belum ada data pembaca berita.</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right 4 Cols: Device Distribution & Top Cities */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                            <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">Distribusi Perangkat</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                Proporsi perangkat pengunjung portal
                            </p>
                            <div ref={deviceChartRef} className="h-56 w-full" />

                            <div className="mt-4 space-y-2.5">
                                {[
                                    { label: 'Desktop', count: desktopCount, color: 'bg-blue-500' },
                                    { label: 'Mobile', count: mobileCount, color: 'bg-cyan-500' },
                                    { label: 'Tablet', count: tabletCount, color: 'bg-amber-500' },
                                ].map((item) => {
                                    const pct = totalDevices > 0 ? Math.round((item.count / totalDevices) * 100) : 0;
                                    return (
                                        <div
                                            key={item.label}
                                            className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs"
                                        >
                                            <div className="flex items-center gap-2.5">
                                                <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                                                <span className="text-slate-700 dark:text-slate-300 font-semibold">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-slate-400 font-medium">{pct}%</span>
                                                <span className="font-bold text-slate-900 dark:text-white">
                                                    {item.count.toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Top Cities */}
                        <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                            <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">Kota Pengunjung Teratas</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                5 lokasi akses terbanyak
                            </p>

                            {top_cities && top_cities.length > 0 ? (
                                <div className="space-y-3.5">
                                    {top_cities.map((item, idx) => {
                                        const widthPct = Math.max(8, Math.round(((item.total || 0) / maxCityTotal) * 100));
                                        return (
                                            <div key={item.city || idx}>
                                                <div className="flex items-center justify-between text-xs mb-1.5">
                                                    <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                                                        {idx + 1}. {item.city || 'Tidak diketahui'}
                                                    </span>
                                                    <span className="font-bold text-slate-900 dark:text-white">
                                                        {(item.total || 0).toLocaleString()}
                                                    </span>
                                                </div>
                                                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                                    <div
                                                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                                                        style={{ width: `${widthPct}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="py-8 text-center text-xs text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                                    Belum ada data lokasi pengunjung.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Bottom Row: Recent News & Recent Announcements */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent News */}
                    <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="text-base font-bold text-slate-900 dark:text-white">Berita Terbaru</h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Publikasi konten berita terakhir</p>
                            </div>
                            <Link
                                href="/admin/news"
                                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                            >
                                Lihat Semua →
                            </Link>
                        </div>

                        {recent_news && recent_news.length > 0 ? (
                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {recent_news.map((item) => (
                                    <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                                        <div className="min-w-0 flex-1">
                                            <Link
                                                href={`/admin/news/${item.id}/edit`}
                                                className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate block hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                            >
                                                {item.title}
                                            </Link>
                                            <p className="text-xs text-slate-400 mt-0.5">
                                                {item.user?.name || 'Admin'} • {timeAgo(item.created_at)}
                                            </p>
                                        </div>
                                        <span
                                            className={`shrink-0 px-2.5 py-1 rounded-xl text-[10px] font-bold uppercase ${
                                                item.is_published
                                                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400'
                                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                                            }`}
                                        >
                                            {item.is_published ? 'Tayang' : 'Draft'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-10 text-center text-xs text-slate-400">Belum ada berita terbaru.</div>
                        )}
                    </div>

                    {/* Recent Announcements */}
                    <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="text-base font-bold text-slate-900 dark:text-white">Pengumuman Terbaru</h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Informasi resmi kampus terakhir</p>
                            </div>
                            <Link
                                href="/admin/announcements"
                                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                            >
                                Lihat Semua →
                            </Link>
                        </div>

                        {recent_announcements && recent_announcements.length > 0 ? (
                            <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {recent_announcements.map((item) => (
                                    <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                                        <div className="min-w-0 flex-1">
                                            <Link
                                                href={`/admin/announcements/${item.id}/edit`}
                                                className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate block hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                            >
                                                {item.title}
                                            </Link>
                                            <p className="text-xs text-slate-400 mt-0.5">
                                                {item.user?.name || 'Admin'} • {timeAgo(item.created_at)}
                                            </p>
                                        </div>
                                        <span
                                            className={`shrink-0 px-2.5 py-1 rounded-xl text-[10px] font-bold uppercase ${
                                                item.priority === 'urgent' || item.priority === 'high'
                                                    ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400'
                                                    : 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'
                                            }`}
                                        >
                                            {item.priority === 'urgent' || item.priority === 'high' ? 'Penting' : 'Info'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-10 text-center text-xs text-slate-400">Belum ada pengumuman terbaru.</div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
