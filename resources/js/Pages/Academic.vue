<script setup>
import { ref } from 'vue';
import { Head } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    academicCalendars: { type: Array, default: () => [] },
    announcements: { type: Array, default: () => [] },
    services: { type: Array, default: () => [] }
});

const activeTab = ref('calendar');

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' });
};
</script>

<template>
    <AppLayout title="Akademik - Politeknik Krakatau">
        <!-- Header -->
        <section class="relative py-16 bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white px-6 text-center">
            <div class="max-w-4xl mx-auto space-y-4">
                <span class="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/20">
                    Informasi Akademik
                </span>
                <h1 class="text-4xl sm:text-5xl font-black tracking-tight text-white">
                    Pusat Informasi Akademik
                </h1>
                <p class="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
                    Kalender perkuliahan, jadwal kegiatan mahasiswa, dan pengumuman resmi kampus.
                </p>
            </div>
        </section>

        <!-- Tabs & Content -->
        <section class="max-w-6xl mx-auto px-6 py-12">
            <!-- Tab Buttons -->
            <div class="flex justify-center mb-10">
                <div class="inline-flex p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <button
                        @click="activeTab = 'calendar'"
                        class="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all"
                        :class="activeTab === 'calendar' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'"
                        type="button"
                    >
                        📅 Kalender Akademik
                    </button>
                    <button
                        @click="activeTab = 'announcements'"
                        class="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all"
                        :class="activeTab === 'announcements' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'"
                        type="button"
                    >
                        📢 Pengumuman ({{ announcements.length }})
                    </button>
                </div>
            </div>

            <!-- Tab 1: Calendar -->
            <div v-if="activeTab === 'calendar'" class="space-y-4">
                <div v-if="academicCalendars.length > 0" class="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div
                        v-for="item in academicCalendars"
                        :key="item.id"
                        class="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                        <div class="space-y-1">
                            <span class="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                                {{ item.semester || 'Akademik' }}
                            </span>
                            <h3 class="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                                {{ item.title || item.event_name }}
                            </h3>
                            <p v-if="item.description" class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                {{ item.description }}
                            </p>
                        </div>
                        <div class="sm:text-right shrink-0">
                            <div class="inline-block px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 font-bold text-xs sm:text-sm">
                                {{ formatDate(item.start_date) }}
                                <span v-if="item.end_date"> - {{ formatDate(item.end_date) }}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div v-else class="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                    <p class="text-slate-400 text-sm">Belum ada data kalender akademik yang dipublikasikan.</p>
                </div>
            </div>

            <!-- Tab 2: Announcements -->
            <div v-if="activeTab === 'announcements'" class="space-y-4">
                <div v-if="announcements.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                        v-for="item in announcements"
                        :key="item.id"
                        class="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3"
                    >
                        <div class="flex items-center justify-between">
                            <span class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900">
                                Pengumuman
                            </span>
                            <time class="text-xs text-slate-400 font-medium">{{ formatDate(item.published_at || item.created_at) }}</time>
                        </div>
                        <h3 class="text-lg font-black text-slate-900 dark:text-white leading-snug">
                            {{ item.title }}
                        </h3>
                        <p class="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                            {{ item.content?.replace(/<[^>]*>?/gm, '') }}
                        </p>
                    </div>
                </div>
                <div v-else class="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                    <p class="text-slate-400 text-sm">Tidak ada pengumuman terbaru saat ini.</p>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
