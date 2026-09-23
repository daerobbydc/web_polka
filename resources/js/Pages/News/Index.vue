<script setup>
import { ref, watch } from 'vue';
import { Head, Link, router } from '@inertiajs/vue3';
import AppLayout from '../../Layouts/AppLayout.vue';
import Pagination from '../../Components/Pagination.vue';

const props = defineProps({
    news: { type: Object, default: () => ({ data: [], links: [] }) },
    filters: { type: Object, default: () => ({ search: '' }) }
});

const search = ref(props.filters.search || '');
const loading = ref(false);
let searchTimeout = null;

watch(search, (newVal) => {
    clearTimeout(searchTimeout);
    loading.value = true;
    searchTimeout = setTimeout(() => {
        router.get(
            '/news',
            { search: newVal },
            {
                preserveState: true,
                replace: true,
                preserveScroll: true,
                onFinish: () => { loading.value = false; }
            }
        );
    }, 300);
});

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};
</script>

<template>
    <AppLayout title="Berita & Pengumuman - Politeknik Krakatau">
        <!-- Header Section matching news/index.blade.php lines 6-30 -->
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
                                    <span class="text-white font-medium">Berita & Pengumuman</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="text-center mt-12 reveal">
                    <span class="inline-flex items-center px-4 py-1.5 bg-white/10 backdrop-blur-md text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 mb-6">📰 Update Terkini</span>
                    <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">Berita & Pengumuman</h1>
                    <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Informasi terbaru seputar kegiatan akademik, kemahasiswaan, dan pengumuman penting kampus.
                    </p>
                </div>
            </div>
        </section>

        <!-- News Grid matching news/index.blade.php & livewire/news-list.blade.php -->
        <section class="py-12 md:py-16 bg-slate-50 dark:bg-black">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Search Bar matching livewire/news-list.blade.php lines 29-47 -->
                <div class="mb-12 relative max-w-xl mx-auto reveal">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg class="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                        </svg>
                    </div>
                    <input
                        v-model="search"
                        type="text"
                        class="block w-full pl-10 pr-10 py-4 border-none bg-white dark:bg-slate-900 rounded-2xl shadow-premium focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white placeholder-slate-400 sm:text-sm transition-all"
                        placeholder="Cari berita atau pengumuman..."
                    />
                    <div v-if="loading" class="absolute inset-y-0 right-0 pr-3 flex items-center">
                        <svg class="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    </div>
                </div>

                <!-- Articles Grid matching livewire/news-list.blade.php lines 49-89 -->
                <div v-if="news.data && news.data.length > 0" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    <article
                        v-for="(newsItem, idx) in news.data"
                        :key="newsItem.id"
                        class="card-modern overflow-hidden flex flex-col reveal bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800"
                        :style="`transition-delay: ${idx * 50}ms;`"
                    >
                        <!-- Image -->
                        <div class="relative h-48 overflow-hidden group">
                            <img
                                v-if="newsItem.image"
                                :src="newsItem.image.startsWith('http') ? newsItem.image : `/storage/${newsItem.image}`"
                                :alt="newsItem.title"
                                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                loading="lazy"
                            />
                            <div v-else class="w-full h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center">
                                <span class="text-5xl">📰</span>
                            </div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                            <div class="absolute top-4 left-4">
                                <span class="badge badge-primary text-xs px-2.5 py-1 bg-blue-600 text-white rounded-full font-bold">BERITA</span>
                            </div>
                        </div>

                        <!-- Content -->
                        <div class="p-6 flex flex-col flex-grow">
                            <div class="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-3">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                </svg>
                                {{ formatDate(newsItem.published_at) }}
                            </div>
                            <h2 class="font-bold text-lg text-slate-900 dark:text-white mb-3 line-clamp-2 hover:text-blue-600 transition-colors">
                                <Link :href="`/news/${newsItem.slug}`">{{ newsItem.title }}</Link>
                            </h2>
                            <div class="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                                {{ newsItem.excerpt || newsItem.content?.replace(/<[^>]*>?/gm, '') }}
                            </div>
                            <Link :href="`/news/${newsItem.slug}`" class="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold text-sm mt-auto hover:gap-2 transition-all">
                                Baca Selengkapnya
                                <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                </svg>
                            </Link>
                        </div>
                    </article>
                </div>

                <!-- Empty State matching livewire/news-list.blade.php lines 96-102 -->
                <div v-else class="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl shadow-sm reveal">
                    <div class="text-6xl mb-4">🔍</div>
                    <h3 class="text-xl font-semibold text-slate-900 dark:text-white mb-2">Tidak ditemukan hasil untuk "{{ search }}"</h3>
                    <p class="text-slate-600 dark:text-slate-400">Coba gunakan kata kunci lain atau periksa ejaan Anda.</p>
                    <button @click="search = ''" class="mt-6 text-blue-600 dark:text-blue-400 font-semibold hover:underline" type="button">
                        Tampilkan semua berita
                    </button>
                </div>

                <!-- Pagination -->
                <div class="mt-12">
                    <Pagination :links="news.links" />
                </div>
            </div>
        </section>
    </AppLayout>
</template>
