<script setup>
import { Head } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

defineProps({
    downloads: { type: Object, default: () => ({}) }
});
</script>

<template>
    <AppLayout title="Download Center - Politeknik Krakatau">
        <section class="relative py-16 bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white px-6 text-center">
            <div class="max-w-4xl mx-auto space-y-4">
                <span class="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/20">
                    Pusat Berkas & Dokumen
                </span>
                <h1 class="text-4xl sm:text-5xl font-black tracking-tight text-white">
                    Download Center
                </h1>
                <p class="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
                    Unduh formulir akademik, panduan mahasiswa baru, pedoman tugas akhir, dan dokumen penting lainnya.
                </p>
            </div>
        </section>

        <section class="max-w-6xl mx-auto px-6 py-16 space-y-12">
            <template v-if="downloads && Object.keys(downloads).length > 0">
                <div v-for="(files, category) in downloads" :key="category" class="space-y-4">
                    <h2 class="text-xl font-black text-slate-900 dark:text-white capitalize flex items-center gap-3">
                        <span class="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                        {{ category || 'Umum' }}
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div
                            v-for="file in files"
                            :key="file.id"
                            class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4 hover:border-blue-500 transition-all"
                        >
                            <div class="space-y-1">
                                <h3 class="font-bold text-sm text-slate-900 dark:text-white">{{ file.title }}</h3>
                                <p v-if="file.description" class="text-xs text-slate-400">{{ file.description }}</p>
                                <span class="text-[11px] text-slate-400 font-medium">Ukuran: {{ file.file_size || 'N/A' }}</span>
                            </div>

                            <a
                                :href="file.file_path ? (file.file_path.startsWith('http') ? file.file_path : `/storage/${file.file_path}`) : '#'"
                                target="_blank"
                                class="btn btn-primary text-xs px-4 py-2 rounded-xl shrink-0 font-bold"
                                download
                            >
                                Unduh ↓
                            </a>
                        </div>
                    </div>
                </div>
            </template>
            <div v-else class="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                <p class="text-slate-400 text-sm">Belum ada dokumen yang tersedia untuk diunduh.</p>
            </div>
        </section>
    </AppLayout>
</template>
