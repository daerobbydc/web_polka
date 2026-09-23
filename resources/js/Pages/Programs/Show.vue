<script setup>
import { computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../Layouts/AppLayout.vue';

const props = defineProps({
    program: { type: Object, required: true },
    settings: { type: Object, default: () => ({}) }
});

const pageTitle = computed(() => `${props.program.name} - ${props.settings?.site_name || 'Politeknik Krakatau'}`);
</script>

<template>
    <AppLayout :title="pageTitle">
        <!-- Program Header matching programs/show.blade.php lines 26-94 -->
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
                                    <Link href="/program-studi" class="hover:text-white transition-colors">Program Studi</Link>
                                </div>
                            </li>
                            <li>
                                <div class="flex items-center">
                                    <svg class="w-3 h-3 mx-1 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                    </svg>
                                    <span class="text-white font-medium">{{ program.name }}</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="flex flex-col lg:flex-row items-center gap-12 mt-10">
                    <div class="lg:w-1/2 reveal">
                        <div class="flex items-center gap-2 mb-6">
                            <span class="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-blue-100 text-[10px] font-black uppercase tracking-wider">
                                {{ program.degree }}
                            </span>
                            <span class="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 text-[10px] font-black uppercase tracking-wider">
                                Terakreditasi
                            </span>
                        </div>

                        <h1 class="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
                            {{ program.name }}
                        </h1>

                        <div class="flex flex-wrap gap-6 text-blue-100/80">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    </svg>
                                </div>
                                <div>
                                    <p class="text-[10px] uppercase font-black tracking-widest leading-none mb-1 opacity-50">Durasi</p>
                                    <p class="text-sm font-bold text-white">{{ program.duration_years || '3' }} Tahun</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                                    </svg>
                                </div>
                                <div>
                                    <p class="text-[10px] uppercase font-black tracking-widest leading-none mb-1 opacity-50">Status</p>
                                    <p class="text-sm font-bold text-white">Reguler</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="lg:w-1/2 reveal" style="transition-delay: 200ms;">
                        <div v-if="program.image" class="relative group">
                            <div class="absolute -inset-4 bg-blue-500/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <img
                                :src="program.image.startsWith('http') ? program.image : `/storage/${program.image}`"
                                :alt="program.name"
                                class="relative rounded-[2rem] shadow-2xl border border-white/10 w-full object-cover aspect-[4/3]"
                            />
                        </div>
                        <div v-else class="aspect-[4/3] bg-gradient-to-br from-blue-500/30 to-indigo-600/30 backdrop-blur-xl rounded-[2rem] border border-white/10 flex items-center justify-center relative overflow-hidden group">
                            <div class="absolute inset-0 bg-blue-500/10 animate-pulse"></div>
                            <span class="text-9xl relative z-10 group-hover:scale-110 transition-transform duration-500">🎓</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Program Content matching programs/show.blade.php lines 96-210 -->
        <section class="py-16 bg-slate-50 dark:bg-black">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid lg:grid-cols-3 gap-12">
                    <!-- Main Content (2 Cols) -->
                    <div class="lg:col-span-2">
                        <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-8 md:p-12 border border-slate-100 dark:border-slate-800">
                            <!-- Description -->
                            <div class="mb-10">
                                <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Deskripsi Program</h2>
                                <div class="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-medium" v-html="program.description"></div>
                            </div>

                            <!-- Curriculum -->
                            <div v-if="program.curriculum" class="mb-10">
                                <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Kurikulum</h2>
                                <div class="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-medium" v-html="program.curriculum"></div>
                            </div>

                            <!-- Career Prospects -->
                            <div v-if="program.career_prospects" class="mb-10">
                                <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">Prospek Karir</h2>
                                <div class="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-medium" v-html="program.career_prospects"></div>
                            </div>

                            <!-- Lecturers -->
                            <div v-if="program.lecturers && program.lecturers.length > 0" class="mt-12 pt-12 border-t border-slate-100 dark:border-slate-800">
                                <h2 class="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                                    <span class="w-2 h-8 bg-blue-600 rounded-full"></span>
                                    Dosen Pengajar
                                </h2>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div
                                        v-for="lecturer in program.lecturers"
                                        :key="lecturer.id"
                                        class="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-700 hover:bg-blue-50/50 dark:hover:bg-slate-800 transition-all group"
                                    >
                                        <div class="relative flex-shrink-0">
                                            <div class="absolute -inset-1 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur shadow"></div>
                                            <img
                                                :src="lecturer.photo_url || (lecturer.photo ? (lecturer.photo.startsWith('http') ? lecturer.photo : `/storage/${lecturer.photo}`) : '/images/lecturer-placeholder.png')"
                                                :alt="lecturer.name"
                                                class="relative w-16 h-16 rounded-full object-cover border-2 border-white dark:border-slate-800 shadow-sm"
                                            />
                                        </div>
                                        <div class="min-w-0">
                                            <h4 class="font-bold text-slate-900 dark:text-white truncate">{{ lecturer.name }}</h4>
                                            <p class="text-sm text-slate-500 dark:text-slate-400 mb-1 capitalize">{{ lecturer.position || 'Dosen' }}</p>
                                            <p class="text-xs text-blue-600 dark:text-blue-400 font-medium truncate">{{ lecturer.education }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Sidebar (1 Col) -->
                    <div class="lg:col-span-1">
                        <!-- Info Card -->
                        <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 mb-6 border border-slate-100 dark:border-slate-800">
                            <h3 class="font-bold text-lg text-slate-900 dark:text-white mb-4">Informasi Program</h3>
                            <ul class="space-y-4">
                                <li class="flex items-start gap-3">
                                    <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                        </svg>
                                    </div>
                                    <div>
                                        <p class="font-medium text-slate-900 dark:text-white">Durasi</p>
                                        <p class="text-sm text-slate-600 dark:text-slate-400">{{ program.duration_years || '3' }} Tahun</p>
                                    </div>
                                </li>
                                <li class="flex items-start gap-3">
                                    <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                                        </svg>
                                    </div>
                                    <div>
                                        <p class="font-medium text-slate-900 dark:text-white">Gelar</p>
                                        <p class="text-sm text-slate-600 dark:text-slate-400">{{ program.degree }}</p>
                                    </div>
                                </li>
                                <li class="flex items-start gap-3">
                                    <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                        </svg>
                                    </div>
                                    <div>
                                        <p class="font-medium text-slate-900 dark:text-white">Status</p>
                                        <p class="text-sm text-slate-600 dark:text-slate-400">Aktif</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <!-- CTA Card -->
                        <div class="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-lg p-6 text-white">
                            <h3 class="font-bold text-lg mb-2">Tertarik?</h3>
                            <p class="text-blue-100 text-sm mb-6">Daftar sekarang dan mulai perjalanan akademik Anda</p>
                            <Link href="/kontak" class="block w-full py-3 bg-white text-blue-600 font-bold text-center rounded-xl hover:shadow-lg transition-all duration-300">
                                Daftar Sekarang
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Back Button matching programs/show.blade.php lines 212-222 -->
        <section class="py-8 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link href="/program-studi" class="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
                    </svg>
                    Kembali ke Daftar Program Studi
                </Link>
            </div>
        </section>
    </AppLayout>
</template>
