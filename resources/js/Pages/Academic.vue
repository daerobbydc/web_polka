<script setup>
import { ref, computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    academicCalendars: { type: Array, default: () => [] },
    announcements: { type: Array, default: () => [] },
    services: { type: Array, default: () => [] },
    settings: { type: Object, default: () => ({}) }
});

const activeTab = ref('calendar');

// Calendar filters
const filterYear = ref('');
const filterSemester = ref('');

const years = computed(() => {
    const list = new Set(props.academicCalendars.map(c => c.academic_year).filter(Boolean));
    return Array.from(list).sort().reverse();
});

const filteredEvents = computed(() => {
    return props.academicCalendars.filter(item => {
        const matchesYear = !filterYear.value || item.academic_year === filterYear.value;
        const matchesSemester = !filterSemester.value || (item.semester && item.semester.toLowerCase() === filterSemester.value.toLowerCase());
        return matchesYear && matchesSemester;
    });
});

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return {
        day: d.getDate(),
        month: d.toLocaleDateString('id-ID', { month: 'short' }),
        full: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
        dayMonth: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
    };
};

const formatRange = (startStr, endStr) => {
    if (!startStr) return '';
    const s = formatDate(startStr);
    if (!endStr || startStr.split('T')[0] === endStr.split('T')[0]) {
        return s.full;
    }
    const e = formatDate(endStr);
    return `${s.dayMonth} - ${e.full}`;
};
</script>

<template>
    <AppLayout title="Akademik - Politeknik Krakatau">
        <!-- Header Section matching academic.blade.php lines 6-34 -->
        <section class="relative pt-8 pb-20 md:pt-12 md:pb-28 bg-gradient-hero overflow-hidden">
            <div class="absolute inset-0 bg-grid-pattern opacity-20"></div>

            <!-- Decorative Blobs -->
            <div class="absolute -top-24 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
            <div class="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>

            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <!-- Breadcrumbs -->
                <div class="reveal">
                    <nav class="flex text-xs text-blue-200/80 mb-6" aria-label="Breadcrumb">
                        <ol class="inline-flex items-center space-x-1 md:space-x-2">
                            <li class="inline-flex items-center">
                                <Link href="/" class="hover:text-white transition-colors">Beranda</Link>
                            </li>
                            <li>
                                <div class="flex items-center">
                                    <svg class="w-3 h-3 mx-1 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                    </svg>
                                    <span class="text-white font-medium">Akademik</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="text-center mt-12 reveal">
                    <span class="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                        📚 Informasi Akademik
                    </span>
                    <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
                        Akademik
                    </h1>
                    <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Pusat kendali informasi akademik, kalender perkuliahan, dan pengumuman penting mahasiswa.
                    </p>
                </div>
            </div>
        </section>

        <!-- Tabs Section matching academic.blade.php lines 36-103 -->
        <section class="py-24 bg-white dark:bg-black relative overflow-hidden">
            <!-- Background accents -->
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div class="absolute bottom-0 left-0 w-1/3 h-1/3 bg-red-500/5 rounded-full blur-3xl -ml-20 -mb-20"></div>

            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <!-- Tab Navigation matching Blade lines 44-66 -->
                <div class="flex flex-col items-center mb-16">
                    <div class="inline-flex p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner">
                        <button
                            @click="activeTab = 'calendar'"
                            :class="activeTab === 'calendar' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'"
                            class="px-8 py-3.5 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2 cursor-pointer"
                            type="button"
                        >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Kalender Akademik
                        </button>
                        <button
                            @click="activeTab = 'announcements'"
                            :class="activeTab === 'announcements' ? 'bg-white dark:bg-slate-800 text-red-500 shadow-md' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'"
                            class="px-8 py-3.5 rounded-xl font-black text-[10px] sm:text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2 cursor-pointer"
                            type="button"
                        >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                            Pengumuman
                        </button>
                    </div>
                </div>

                <!-- Tab Content: Calendar matching livewire/academic-calendar.blade.php -->
                <div v-show="activeTab === 'calendar'" class="space-y-12">
                    <div class="text-center md:text-left">
                        <h4 class="text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Timeline Pendidikan</h4>
                        <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Kalender Akademik</h2>
                    </div>

                    <!-- Filters -->
                    <div class="flex flex-wrap gap-4 items-center bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                        <div class="flex-grow md:flex-grow-0 min-w-[150px]">
                            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 pl-1">Tahun Akademik</label>
                            <select v-model="filterYear" class="w-full bg-slate-50 dark:bg-slate-800 dark:text-white border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 p-2.5">
                                <option value="">Semua Tahun</option>
                                <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
                            </select>
                        </div>
                        <div class="flex-grow md:flex-grow-0 min-w-[150px]">
                            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 pl-1">Semester</label>
                            <select v-model="filterSemester" class="w-full bg-slate-50 dark:bg-slate-800 dark:text-white border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 p-2.5">
                                <option value="">Semua Semester</option>
                                <option value="ganjil">Ganjil</option>
                                <option value="genap">Genap</option>
                                <option value="antara">Antara</option>
                            </select>
                        </div>
                    </div>

                    <!-- Events List -->
                    <div v-if="filteredEvents.length > 0" class="grid gap-6">
                        <div
                            v-for="event in filteredEvents"
                            :key="event.id"
                            class="bg-white dark:bg-slate-900 rounded-3xl shadow-premium p-6 flex flex-col md:flex-row md:items-center gap-6 border border-slate-50 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-700 transition-all group reveal"
                        >
                            <!-- Date Badge -->
                            <div class="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[1.5rem] flex flex-col items-center justify-center text-white shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform">
                                <span class="text-2xl font-black leading-none">{{ formatDate(event.start_date).day }}</span>
                                <span class="text-[10px] font-black uppercase tracking-tighter opacity-80">{{ formatDate(event.start_date).month }}</span>
                            </div>

                            <!-- Content -->
                            <div class="flex-grow">
                                <div class="flex flex-wrap items-center gap-2 mb-3">
                                    <span v-if="event.academic_year" class="px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-100 dark:border-blue-900">
                                        {{ event.academic_year }}
                                    </span>
                                    <span v-if="event.semester" class="px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-[9px] font-black uppercase tracking-widest rounded-full border border-indigo-100 dark:border-indigo-900">
                                        Semester {{ event.semester }}
                                    </span>
                                    <span v-if="event.event_type" class="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[9px] font-black uppercase tracking-widest rounded-full">
                                        {{ event.event_type.replace(/_/g, ' ') }}
                                    </span>
                                </div>
                                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                                    {{ event.title }}
                                </h3>
                                <p v-if="event.description" class="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                                    {{ event.description }}
                                </p>
                            </div>

                            <!-- Date Range Pill -->
                            <div class="flex-shrink-0 text-sm text-slate-400 bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-2xl">
                                <div class="flex items-center gap-2">
                                    <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                    </svg>
                                    <span class="font-bold text-slate-700 dark:text-slate-200">
                                        {{ formatRange(event.start_date, event.end_date) }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-else class="text-center py-24 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-slate-800">
                        <div class="text-6xl mb-4">📅</div>
                        <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Tidak Ada Kegiatan</h3>
                        <p class="text-slate-500 dark:text-slate-400">Tidak ada jadwal kegiatan akademik untuk filter yang dipilih.</p>
                    </div>
                </div>

                <!-- Tab Content: Announcements matching livewire/announcements-grid.blade.php -->
                <div v-show="activeTab === 'announcements'" class="space-y-12">
                    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div class="text-center md:text-left">
                            <h4 class="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Informasi Terbaru</h4>
                            <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Pengumuman Terkini</h2>
                        </div>
                        <Link href="/news" class="inline-flex items-center mx-auto md:mx-0 text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors">
                            Lihat Semua Pengumuman
                            <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                    <div v-if="announcements && announcements.length > 0" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div
                            v-for="announcement in announcements"
                            :key="announcement.id"
                            class="group bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(37,99,235,0.1)]"
                        >
                            <!-- High Priority Accent -->
                            <div v-if="announcement.priority === 'urgent' || announcement.priority === 'high'" class="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-150"></div>

                            <div class="flex items-center justify-between gap-4 mb-6">
                                <span v-if="announcement.priority === 'urgent' || announcement.priority === 'high'" class="inline-flex items-center px-3 py-1 bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 text-[9px] font-black uppercase tracking-widest rounded-full border border-red-200 dark:border-red-900">
                                    <svg class="w-2.5 h-2.5 mr-1 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
                                    </svg>
                                    Penting
                                </span>
                                <span v-else class="inline-flex items-center px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-100 dark:border-blue-900">
                                    Info
                                </span>
                                <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    {{ formatDate(announcement.published_at).full }}
                                </span>
                            </div>

                            <h3 class="font-black text-xl text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                                {{ announcement.title }}
                            </h3>

                            <div class="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-8 line-clamp-3">
                                {{ announcement.excerpt || announcement.content?.replace(/<[^>]*>?/gm, '') }}
                            </div>

                            <Link :href="announcement.slug ? `/news/${announcement.slug}` : '/news'" class="inline-flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 group-hover:gap-3 transition-all">
                                Lihat Detail
                                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
