import { useState, useMemo } from 'react';
import { Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';
import ScrollReveal from '@/Components/ScrollReveal';

const formatDate = (dateStr) => {
    if (!dateStr) return { day: '-', month: '-', full: '-', dayMonth: '-' };
    const d = new Date(dateStr);
    return {
        day: d.getDate(),
        month: d.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase(),
        full: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
        dayMonth: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
    };
};

const formatRange = (startStr, endStr) => {
    if (!startStr) return '';
    const s = formatDate(startStr);
    if (!endStr || startStr.split('T')[0] === endStr.split('T')[0]) {
        return s.full;
    }
    const e = formatDate(endStr);
    return `${s.dayMonth} – ${e.full}`;
};

const getEventStatus = (startStr, endStr) => {
    if (!startStr) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const start = new Date(startStr);
    start.setHours(0, 0, 0, 0);
    const end = endStr ? new Date(endStr) : new Date(startStr);
    end.setHours(23, 59, 59, 999);

    if (now >= start && now <= end) {
        return {
            label: 'Berlangsung',
            className: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
            dot: 'bg-emerald-500 animate-pulse',
        };
    }
    if (now < start) {
        return {
            label: 'Mendatang',
            className: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/60',
            dot: 'bg-blue-500',
        };
    }
    return {
        label: 'Selesai',
        className: 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
        dot: 'bg-slate-400',
    };
};

const isExternalUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url);

const resolveStorageUrl = (path) => {
    if (!path) return '';
    return path.startsWith('http') || path.startsWith('/') ? path : `/storage/${path}`;
};

const EVENT_TYPE_STYLES = {
    registration: { label: 'Pendaftaran', pill: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30', dot: 'bg-emerald-500' },
    lecture: { label: 'Perkuliahan', pill: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30', dot: 'bg-blue-600' },
    mid_exam: { label: 'UTS', pill: 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-500/40', dot: 'bg-amber-500' },
    final_exam: { label: 'UAS', pill: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30', dot: 'bg-rose-500' },
    holiday: { label: 'Libur', pill: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30', dot: 'bg-purple-500' },
    graduation: { label: 'Wisuda', pill: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30', dot: 'bg-indigo-500' },
    other: { label: 'Lainnya', pill: 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700', dot: 'bg-slate-500' },
};

const toDateKey = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
};

export default function Academic({ academicCalendars = [], announcements = [], services = [] }) {
    const [activeTab, setActiveTab] = useState('calendar');
    const [calendarView, setCalendarView] = useState('grid'); // 'grid' | 'list'
    const [searchQuery, setSearchQuery] = useState('');
    const [filterYear, setFilterYear] = useState('');
    const [filterSemester, setFilterSemester] = useState('');

    const initialDate = useMemo(() => {
        if (academicCalendars.length > 0 && academicCalendars[0].start_date) {
            const first = new Date(academicCalendars[0].start_date);
            if (!Number.isNaN(first.getTime())) return first;
        }
        return new Date();
    }, [academicCalendars]);

    const [semesterStart, setSemesterStart] = useState(() => {
        const m = initialDate.getMonth();
        // Feb-Jul -> Genap (Feb), Aug-Jan -> Ganjil (Aug)
        if (m >= 1 && m <= 6) {
            return new Date(initialDate.getFullYear(), 1, 1);
        }
        return new Date(m === 0 ? initialDate.getFullYear() - 1 : initialDate.getFullYear(), 7, 1);
    });
    const [selectedDateKey, setSelectedDateKey] = useState(null);

    const handleSemesterFilterChange = (val) => {
        setFilterSemester(val);
        setSelectedDateKey(null);
        const y = semesterStart.getFullYear();
        if (val === 'ganjil') {
            setSemesterStart(new Date(y, 7, 1));
        } else if (val === 'genap') {
            setSemesterStart(new Date(y, 1, 1));
        }
    };

    const years = useMemo(() => {
        const list = new Set(academicCalendars.map((c) => c.academic_year).filter(Boolean));
        return Array.from(list).sort().reverse();
    }, [academicCalendars]);

    const filteredEvents = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return academicCalendars.filter((item) => {
            const matchesYear = !filterYear || item.academic_year === filterYear;
            const matchesSemester =
                !filterSemester || (item.semester && item.semester.toLowerCase() === filterSemester.toLowerCase());
            const matchesSearch =
                !q ||
                (item.title && item.title.toLowerCase().includes(q)) ||
                (item.description && item.description.toLowerCase().includes(q));
            return matchesYear && matchesSemester && matchesSearch;
        });
    }, [academicCalendars, filterYear, filterSemester, searchQuery]);

    const resetCalendarFilters = () => {
        setSearchQuery('');
        setFilterYear('');
        setFilterSemester('');
    };

    const semesterMonths = useMemo(() => {
        const baseYear = semesterStart.getFullYear();
        const baseMonth = semesterStart.getMonth();
        const todayKey = toDateKey(new Date());

        return Array.from({ length: 6 }, (_, offset) => {
            const monthDate = new Date(baseYear, baseMonth + offset, 1);
            const year = monthDate.getFullYear();
            const month = monthDate.getMonth();
            const firstDayOfMonth = new Date(year, month, 1);
            const lastDayOfMonth = new Date(year, month + 1, 0);
            const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
            const totalCells = Math.ceil((startOffset + lastDayOfMonth.getDate()) / 7) * 7;

            const days = [];
            for (let i = 0; i < totalCells; i++) {
                const cellDate = new Date(year, month, 1 - startOffset + i);
                const key = toDateKey(cellDate);
                const inMonth = cellDate.getMonth() === month;
                const dayEvents = inMonth
                    ? filteredEvents.filter((ev) => {
                          if (!ev.start_date) return false;
                          const sKey = ev.start_date.split('T')[0];
                          const eKey = (ev.end_date || ev.start_date).split('T')[0];
                          return key >= sKey && key <= eKey;
                      })
                    : [];
                days.push({
                    date: cellDate,
                    key,
                    inMonth,
                    isToday: key === todayKey,
                    events: dayEvents,
                });
            }

            const monthStartKey = toDateKey(firstDayOfMonth);
            const monthEndKey = toDateKey(lastDayOfMonth);
            const events = filteredEvents.filter((ev) => {
                if (!ev.start_date) return false;
                const sKey = ev.start_date.split('T')[0];
                const eKey = (ev.end_date || ev.start_date).split('T')[0];
                return eKey >= monthStartKey && sKey <= monthEndKey;
            });

            return {
                key: `${year}-${month}`,
                monthDate,
                label: monthDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
                days,
                events,
            };
        });
    }, [semesterStart, filteredEvents]);

    const semesterEvents = useMemo(() => {
        const firstMonth = semesterMonths[0]?.monthDate || semesterStart;
        const lastMonth = semesterMonths[5]?.monthDate || semesterStart;
        const rangeStart = toDateKey(new Date(firstMonth.getFullYear(), firstMonth.getMonth(), 1));
        const rangeEnd = toDateKey(new Date(lastMonth.getFullYear(), lastMonth.getMonth() + 1, 0));
        return filteredEvents.filter((ev) => {
            if (!ev.start_date) return false;
            const sKey = ev.start_date.split('T')[0];
            const eKey = (ev.end_date || ev.start_date).split('T')[0];
            return eKey >= rangeStart && sKey <= rangeEnd;
        });
    }, [semesterMonths, semesterStart, filteredEvents]);

    const semesterRangeLabel = useMemo(() => {
        const startLabel = semesterStart.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
        const endDate = new Date(semesterStart.getFullYear(), semesterStart.getMonth() + 5, 1);
        const endLabel = endDate.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
        return `${startLabel} – ${endLabel}`;
    }, [semesterStart]);

    const displayedSideEvents = useMemo(() => {
        if (selectedDateKey) {
            for (const m of semesterMonths) {
                const found = m.days.find((d) => d.inMonth && d.key === selectedDateKey);
                if (found) return found.events;
            }
            return [];
        }
        return semesterEvents;
    }, [selectedDateKey, semesterMonths, semesterEvents]);

    const tabs = [
        { id: 'calendar', label: 'Kalender Akademik', count: academicCalendars.length },
        { id: 'announcements', label: 'Pengumuman', count: announcements.length },
        ...(services.length > 0 ? [{ id: 'services', label: 'Layanan Akademik', count: services.length }] : []),
    ];

    return (
        <AppLayout title="Akademik - Politeknik Krakatau">
            <PublicPageHeader
                breadcrumbs={[{ label: 'Akademik' }]}
                badge="Informasi & Layanan Akademik"
                title="Portal Akademik"
                subtitle="Pusat informasi kalender perkuliahan, pengumuman resmi, dan akses layanan akademik terpadu bagi mahasiswa dan dosen."
            />

            <section className="py-14 md:py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
                <div className="w-full max-w-[1400px] mx-auto px-6 relative z-10">
                    {/* Quick Summary Strip */}
                    <ScrollReveal direction="blur-up">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                                        {academicCalendars.length}
                                    </div>
                                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Agenda Kalender Akademik
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                                        {announcements.length}
                                    </div>
                                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Pengumuman Resmi Aktif
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xl font-black text-slate-900 dark:text-white tabular-nums">
                                        {services.length}
                                    </div>
                                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                        Layanan Digital Terpadu
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Tab Navigation */}
                    <ScrollReveal delay={50}>
                        <div className="flex justify-center mb-12">
                            <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                                {tabs.map((tab) => {
                                    const isActive = activeTab === tab.id;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all duration-200 inline-flex items-center gap-2 cursor-pointer ${
                                                isActive
                                                    ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-sm'
                                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                            }`}
                                            type="button"
                                        >
                                            <span>{tab.label}</span>
                                            <span
                                                className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                                    isActive
                                                        ? 'bg-amber-400 text-slate-950'
                                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                                                }`}
                                            >
                                                {tab.count}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* TAB 1: KALENDER AKADEMIK */}
                    {activeTab === 'calendar' && (
                        <div className="space-y-8">
                            {/* View Mode Switcher + Filter Bar */}
                            <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                                    <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700">
                                        <button
                                            type="button"
                                            onClick={() => setCalendarView('grid')}
                                            className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                                                calendarView === 'grid'
                                                    ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-xs'
                                                    : 'text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <span>Kalender Bulanan</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setCalendarView('list')}
                                            className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                                                calendarView === 'list'
                                                    ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-xs'
                                                    : 'text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                            </svg>
                                            <span>Daftar Timeline</span>
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                        {Object.entries(EVENT_TYPE_STYLES).slice(0, 6).map(([k, cfg]) => (
                                            <span key={k} className="inline-flex items-center gap-1.5">
                                                <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                                                <span>{cfg.label}</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                                    <div className="md:col-span-5">
                                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                                            Cari Agenda
                                        </label>
                                        <div className="relative">
                                            <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                            </svg>
                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder="Cari perkuliahan, UTS, UAS, wisuda..."
                                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-3">
                                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                                            Tahun Akademik
                                        </label>
                                        <select
                                            value={filterYear}
                                            onChange={(e) => setFilterYear(e.target.value)}
                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white py-2.5 px-3 focus:ring-2 focus:ring-blue-500/30 outline-none"
                                        >
                                            <option value="">Semua Tahun</option>
                                            {years.map((y) => (
                                                <option key={y} value={y}>{y}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="md:col-span-3">
                                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                                            Semester
                                        </label>
                                        <select
                                            value={filterSemester}
                                            onChange={(e) => handleSemesterFilterChange(e.target.value)}
                                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white py-2.5 px-3 focus:ring-2 focus:ring-blue-500/30 outline-none"
                                        >
                                            <option value="">Semua Semester</option>
                                            <option value="ganjil">Ganjil</option>
                                            <option value="genap">Genap</option>
                                            <option value="antara">Antara</option>
                                        </select>
                                    </div>

                                    <div className="md:col-span-1 flex justify-end">
                                        {(searchQuery || filterYear || filterSemester) && (
                                            <button
                                                type="button"
                                                onClick={resetCalendarFilters}
                                                className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                                            >
                                                Reset
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* VIEW A: INTERACTIVE 1-SEMESTER (6-MONTH) CALENDAR GRID */}
                            {calendarView === 'grid' && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                                    {/* 6-Month Semester Grid (Left 8 Cols) */}
                                    <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
                                        {/* Semester Header */}
                                        <div className="px-6 py-4 bg-gradient-to-r from-[#061844] to-[#0a2563] text-white flex flex-wrap items-center justify-between gap-3">
                                            <div>
                                                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-300 mb-0.5">
                                                    Kalender 1 Semester (6 Bulan)
                                                </span>
                                                <h3 className="text-lg font-black capitalize tracking-tight">
                                                    {semesterRangeLabel}
                                                </h3>
                                                <p className="text-[11px] text-blue-200/80">
                                                    {semesterEvents.length} agenda akademik pada rentang semester ini
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedDateKey(null);
                                                        setSemesterStart(new Date(semesterStart.getFullYear(), semesterStart.getMonth() - 6, 1));
                                                    }}
                                                    className="px-2.5 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold cursor-pointer"
                                                    aria-label="Semester sebelumnya"
                                                >
                                                    ← 6 Bln
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const now = new Date();
                                                        const m = now.getMonth();
                                                        setSelectedDateKey(toDateKey(now));
                                                        if (m >= 1 && m <= 6) {
                                                            setSemesterStart(new Date(now.getFullYear(), 1, 1));
                                                        } else {
                                                            setSemesterStart(new Date(m === 0 ? now.getFullYear() - 1 : now.getFullYear(), 7, 1));
                                                        }
                                                    }}
                                                    className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
                                                >
                                                    Semester Ini
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedDateKey(null);
                                                        setSemesterStart(new Date(semesterStart.getFullYear(), semesterStart.getMonth() + 6, 1));
                                                    }}
                                                    className="px-2.5 h-8 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold cursor-pointer"
                                                    aria-label="Semester berikutnya"
                                                >
                                                    6 Bln →
                                                </button>
                                            </div>
                                        </div>

                                        {/* 6 Mini-Month Cards Grid */}
                                        <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 bg-slate-50/50 dark:bg-slate-950/40">
                                            {semesterMonths.map((monthObj) => (
                                                <div
                                                    key={monthObj.key}
                                                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs flex flex-col"
                                                >
                                                    <div className="px-3.5 py-2.5 bg-[#061844] text-white flex items-center justify-between gap-2">
                                                        <span className="text-xs font-black capitalize tracking-tight">
                                                            {monthObj.label}
                                                        </span>
                                                        {monthObj.events.length > 0 && (
                                                            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-[#061844] text-[10px] font-black">
                                                                {monthObj.events.length}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="grid grid-cols-7 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 text-center">
                                                        {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((d, idx) => (
                                                            <div key={idx} className="py-1.5 text-[10px] font-black text-slate-400">
                                                                {d}
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="grid grid-cols-7 gap-0.5 p-1.5 flex-1">
                                                        {monthObj.days.map((day) => {
                                                            if (!day.inMonth) {
                                                                return <div key={day.key} className="h-8" />;
                                                            }
                                                            const isSelected = selectedDateKey === day.key;
                                                            const hasEvents = day.events.length > 0;
                                                            const primaryCfg = hasEvents
                                                                ? EVENT_TYPE_STYLES[day.events[0].event_type] || EVENT_TYPE_STYLES.other
                                                                : null;

                                                            return (
                                                                <button
                                                                    key={day.key}
                                                                    type="button"
                                                                    onClick={() => setSelectedDateKey(isSelected ? null : day.key)}
                                                                    title={hasEvents ? day.events.map((e) => e.title).join(' • ') : ''}
                                                                    className={`h-8 rounded-lg flex flex-col items-center justify-center relative text-[11px] font-bold transition-all cursor-pointer ${
                                                                        isSelected
                                                                            ? 'bg-blue-600 text-white ring-2 ring-blue-600/30'
                                                                            : day.isToday
                                                                            ? 'bg-amber-400 text-[#061844] font-black'
                                                                            : hasEvents
                                                                            ? `${primaryCfg.pill} border`
                                                                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                                                    }`}
                                                                >
                                                                    <span>{day.date.getDate()}</span>
                                                                    {hasEvents && !isSelected && (
                                                                        <span className={`w-1 h-1 rounded-full mt-0.5 ${primaryCfg.dot}`} />
                                                                    )}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Side Agenda Detail Panel (Right 4 Cols) */}
                                    <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs p-5 sm:p-6 space-y-4">
                                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                                            <div>
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                                                    {selectedDateKey ? 'Agenda Tanggal Dipilih' : 'Agenda 1 Semester'}
                                                </span>
                                                <h4 className="text-base font-black text-slate-900 dark:text-white mt-0.5">
                                                    {selectedDateKey ? formatDate(selectedDateKey).full : semesterRangeLabel}
                                                </h4>
                                            </div>
                                            {selectedDateKey && (
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedDateKey(null)}
                                                    className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                                                >
                                                    Lihat 1 Semester
                                                </button>
                                            )}
                                        </div>

                                        {displayedSideEvents.length > 0 ? (
                                            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                                                {displayedSideEvents.map((ev) => {
                                                    const cfg = EVENT_TYPE_STYLES[ev.event_type] || EVENT_TYPE_STYLES.other;
                                                    return (
                                                        <div key={ev.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 space-y-1.5">
                                                            <div className="flex items-center justify-between gap-2">
                                                                <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${cfg.pill}`}>
                                                                    {cfg.label}
                                                                </span>
                                                                <span className="text-[11px] font-semibold text-slate-400">
                                                                    {formatRange(ev.start_date, ev.end_date)}
                                                                </span>
                                                            </div>
                                                            <div className="text-sm font-black text-slate-900 dark:text-white leading-snug">
                                                                {ev.title}
                                                            </div>
                                                            {ev.description && (
                                                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                                                    {ev.description}
                                                                </p>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        ) : (
                                            <div className="text-center py-10 text-xs text-slate-400">
                                                Tidak ada agenda pada {selectedDateKey ? 'tanggal ini' : 'bulan ini'}.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* VIEW B: TIMELINE LIST */}
                            {calendarView === 'list' && (filteredEvents.length > 0 ? (
                                <div className="space-y-4">
                                    {filteredEvents.map((event, idx) => {
                                        const startFormatted = formatDate(event.start_date);
                                        const status = getEventStatus(event.start_date, event.end_date);

                                        return (
                                            <ScrollReveal key={event.id} delay={(idx % 5) * 60}>
                                                <div className="group bg-white dark:bg-slate-900 rounded-xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 flex flex-col md:flex-row md:items-center gap-5">
                                                    {/* Date Tile */}
                                                    <div className="shrink-0 w-20 h-20 rounded-xl bg-gradient-to-br from-[#061844] to-[#0a2563] text-white flex flex-col items-center justify-center shadow-md border-t-2 border-amber-400 group-hover:scale-105 transition-transform duration-300">
                                                        <span className="text-2xl font-black leading-none">{startFormatted.day}</span>
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 mt-1">
                                                            {startFormatted.month}
                                                        </span>
                                                    </div>

                                                    {/* Content */}
                                                    <div className="flex-grow min-w-0">
                                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                                            {status && (
                                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${status.className}`}>
                                                                    <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                                                                    <span>{status.label}</span>
                                                                </span>
                                                            )}
                                                            {event.academic_year && (
                                                                <span className="px-2.5 py-0.5 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                                                    {event.academic_year}
                                                                </span>
                                                            )}
                                                            {event.semester && (
                                                                <span className="px-2.5 py-0.5 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                                                    Semester {event.semester}
                                                                </span>
                                                            )}
                                                            {event.event_type && (
                                                                <span className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                                                    {event.event_type.replace(/_/g, ' ')}
                                                                </span>
                                                            )}
                                                        </div>

                                                        <h3 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors mb-1">
                                                            {event.title}
                                                        </h3>
                                                        {event.description && (
                                                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                                                {event.description}
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* Date Range */}
                                                    <div className="shrink-0 bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 px-4 py-2.5 rounded-xl inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                                                        <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                        <span>{formatRange(event.start_date, event.end_date)}</span>
                                                    </div>
                                                </div>
                                            </ScrollReveal>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-20 px-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <div className="text-5xl mb-3">📅</div>
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Tidak Ada Agenda</h3>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-5">
                                        Tidak ditemukan jadwal kegiatan akademik untuk filter yang dipilih.
                                    </p>
                                    {(searchQuery || filterYear || filterSemester) && (
                                        <button
                                            type="button"
                                            onClick={resetCalendarFilters}
                                            className="px-5 py-2.5 rounded-xl bg-[#061844] text-white text-xs font-bold cursor-pointer"
                                        >
                                            Reset Filter
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* TAB 2: PENGUMUMAN */}
                    {activeTab === 'announcements' && (
                        <div className="space-y-8">
                            {announcements && announcements.length > 0 ? (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {announcements.map((announcement, idx) => {
                                        const isUrgent = announcement.priority === 'urgent' || announcement.priority === 'high';
                                        return (
                                            <ScrollReveal key={announcement.id} delay={(idx % 3) * 80} className="h-full">
                                                <div className="group h-full bg-white dark:bg-slate-900 rounded-xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 flex flex-col relative overflow-hidden">
                                                    <div className="flex items-center justify-between gap-3 mb-4">
                                                        {isUrgent ? (
                                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider rounded-full">
                                                                <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping" />
                                                                <span>Penting</span>
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase tracking-wider rounded-full">
                                                                Informasi
                                                            </span>
                                                        )}
                                                        <span className="text-[11px] font-semibold text-slate-400">
                                                            {formatDate(announcement.published_at).full}
                                                        </span>
                                                    </div>

                                                    <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2.5 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors leading-snug">
                                                        {announcement.title}
                                                    </h3>

                                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3 flex-grow">
                                                        {announcement.excerpt || announcement.content?.replace(/<[^>]*>?/gm, '')}
                                                    </p>

                                                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                                        <Link
                                                            href={announcement.slug ? `/news/${announcement.slug}` : '/news'}
                                                            className="inline-flex items-center justify-between w-full text-xs font-bold text-[#061844] dark:text-blue-400 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors"
                                                        >
                                                            <span>Baca Pengumuman</span>
                                                            <span className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all">
                                                                →
                                                            </span>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </ScrollReveal>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <div className="text-5xl mb-3">📢</div>
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Belum Ada Pengumuman</h3>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                        Saat ini belum ada pengumuman akademik terbaru.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* TAB 3: LAYANAN AKADEMIK */}
                    {activeTab === 'services' && services.length > 0 && (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {services.map((service, idx) => (
                                <ScrollReveal key={service.id} delay={(idx % 3) * 80} className="h-full">
                                    <div className="group h-full p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 flex flex-col justify-between relative">
                                        <div>
                                            <div className="w-12 h-12 rounded-xl bg-[#061844]/5 dark:bg-blue-950/60 border border-slate-200/60 dark:border-blue-900 flex items-center justify-center mb-4 overflow-hidden p-2.5 group-hover:bg-[#061844] group-hover:text-amber-400 transition-all duration-300">
                                                {service.image ? (
                                                    <img
                                                        src={resolveStorageUrl(service.image)}
                                                        alt={service.title}
                                                        className="w-full h-full object-contain"
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <svg className="w-6 h-6 text-[#061844] dark:text-blue-400 group-hover:text-amber-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                    </svg>
                                                )}
                                            </div>
                                            <h3 className="text-base font-black text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors">
                                                {service.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
                                                {service.description}
                                            </p>
                                        </div>

                                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#061844] dark:text-blue-400">
                                            <span>Buka Layanan</span>
                                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                                        </div>

                                        {service.href && isExternalUrl(service.href) ? (
                                            <a
                                                href={service.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="absolute inset-0 z-10"
                                                aria-label={service.title}
                                            />
                                        ) : (
                                            service.href && (
                                                <Link
                                                    href={service.href}
                                                    className="absolute inset-0 z-10"
                                                    aria-label={service.title}
                                                />
                                            )
                                        )}
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    )}

                    {/* Bottom Quick Action Banner */}
                    <ScrollReveal delay={80}>
                        <div className="mt-14 p-7 sm:p-9 rounded-xl bg-gradient-to-br from-[#061844] via-[#0a2563] to-[#051336] text-white border border-white/10 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                            <div>
                                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-400 mb-1.5">
                                    Dokumen &amp; Panduan Akademik
                                </span>
                                <h3 className="text-xl font-black text-white">
                                    Butuh Formulir atau Buku Pedoman Akademik?
                                </h3>
                                <p className="text-xs sm:text-sm text-blue-100/80 mt-1">
                                    Unduh pedoman akademik, kalender resmi PDF, dan formulir administrasi melalui Pusat Unduhan.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 shrink-0">
                                <Link
                                    href="/download-center"
                                    className="portal-btn-sheen px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-all"
                                >
                                    Buka Pusat Unduhan →
                                </Link>
                                <Link
                                    href="/program-studi"
                                    className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs transition-all"
                                >
                                    Lihat Program Studi
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </AppLayout>
    );
}
