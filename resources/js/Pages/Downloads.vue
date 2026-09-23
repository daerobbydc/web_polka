<script setup>
import { ref, computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    downloads: { type: Object, default: () => ({}) }
});

const search = ref('');
const activeCategory = ref('all');

const categories = computed(() => Object.keys(props.downloads || {}));

const filteredDownloadsGrouped = computed(() => {
    const result = {};
    const query = search.value.trim().toLowerCase();

    for (const [cat, items] of Object.entries(props.downloads || {})) {
        if (activeCategory.value !== 'all' && activeCategory.value !== cat) {
            continue;
        }

        const filteredItems = items.filter(item => {
            if (!query) return true;
            return (item.title && item.title.toLowerCase().includes(query)) ||
                   (item.description && item.description.toLowerCase().includes(query));
        });

        if (filteredItems.length > 0) {
            result[cat] = filteredItems;
        }
    }
    return result;
});

const totalFilesCount = computed(() => {
    return Object.values(filteredDownloadsGrouped.value).reduce((acc, items) => acc + items.length, 0);
});
</script>

<template>
    <AppLayout title="Download Center - Politeknik Krakatau">
        <!-- Header Section matching downloads/index.blade.php lines 7-30 -->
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
                                    <span class="text-white font-medium">Download Center</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="text-center mt-12 reveal">
                    <span class="inline-flex items-center px-4 py-1.5 bg-white/10 backdrop-blur-md text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20 mb-6">
                        📥 Pusat Unduhan
                    </span>
                    <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">Download Center</h1>
                    <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Akses cepat dokumen penting, formulir pendaftaran, dan panduan akademik kami dalam satu tempat.
                    </p>
                </div>
            </div>
        </section>

        <!-- Content Section matching livewire/download-center.blade.php -->
        <section class="py-24 bg-slate-50 dark:bg-black relative overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <!-- Search & Tab Navigation -->
                <div class="mb-16 flex flex-col md:flex-row gap-6 md:items-end justify-between">
                    <div class="flex-grow max-w-xl">
                        <label class="block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3 ml-1">Pencarian Dokumen</label>
                        <div class="relative">
                            <input
                                v-model="search"
                                type="text"
                                class="w-full bg-white dark:bg-slate-900 border-none rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white font-medium transition-all"
                                placeholder="Cari file panduan, formulir, atau dokumen..."
                            />
                            <div class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-2">
                        <button
                            @click="activeCategory = 'all'"
                            class="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer"
                            :class="activeCategory === 'all' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white dark:bg-slate-900 text-slate-400 hover:text-slate-600 dark:hover:text-white border border-slate-100 dark:border-slate-800'"
                            type="button"
                        >
                            Semua
                        </button>
                        <button
                            v-for="cat in categories"
                            :key="cat"
                            @click="activeCategory = cat"
                            class="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer"
                            :class="activeCategory === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white dark:bg-slate-900 text-slate-400 hover:text-slate-600 dark:hover:text-white border border-slate-100 dark:border-slate-800'"
                            type="button"
                        >
                            {{ cat }}
                        </button>
                    </div>
                </div>

                <!-- Main Grouped List -->
                <div v-if="totalFilesCount > 0" class="space-y-20">
                    <div v-for="(items, category) in filteredDownloadsGrouped" :key="category" class="scroll-mt-32 reveal">
                        <div class="flex items-center gap-6 mb-10">
                            <h2 class="text-2xl font-black text-slate-900 dark:text-white leading-none">{{ category }}</h2>
                            <span class="h-px flex-grow bg-slate-200 dark:bg-slate-800"></span>
                            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                                {{ items.length }} Files
                            </span>
                        </div>

                        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div
                                v-for="download in items"
                                :key="download.id"
                                class="group bg-white dark:bg-slate-900 p-7 rounded-[2.5rem] border border-slate-50 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-blue-900/5 transition-all duration-500 hover:-translate-y-2 flex flex-col relative overflow-hidden"
                            >
                                <!-- Background Accent -->
                                <div class="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>

                                <div class="flex items-start gap-5 mb-6 relative z-10">
                                    <div class="w-14 h-14 shrink-0 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                                        <svg v-if="download.file_type && download.file_type.includes('pdf')" class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                                        </svg>
                                        <svg v-else class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                                        </svg>
                                    </div>
                                    <div class="flex-grow pt-1">
                                        <h3 class="font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors mb-2 leading-tight">
                                            {{ download.title }}
                                        </h3>
                                        <p class="text-xs text-slate-400 font-medium leading-relaxed">{{ download.description }}</p>
                                    </div>
                                </div>

                                <div class="mt-auto pt-6 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between relative z-10">
                                    <div class="flex flex-col">
                                        <span class="text-[9px] font-black uppercase tracking-widest text-slate-400">Ukuran</span>
                                        <span class="text-xs font-bold text-slate-700 dark:text-slate-300">{{ download.file_size || 'N/A' }}</span>
                                    </div>

                                    <a
                                        :href="download.file_path ? (download.file_path.startsWith('http') ? download.file_path : `/storage/${download.file_path}`) : '#'"
                                        target="_blank"
                                        class="px-5 py-2.5 bg-slate-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-xl text-xs font-black uppercase tracking-wider group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 flex items-center gap-2"
                                        download
                                    >
                                        Unduh
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Empty State -->
                <div v-else class="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                    <div class="text-6xl mb-4">📥</div>
                    <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Tidak Ada Dokumen</h3>
                    <p class="text-slate-500 dark:text-slate-400 text-sm">Tidak ada dokumen yang ditemukan untuk kriteria pencarian ini.</p>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
