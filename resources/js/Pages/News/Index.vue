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
let searchTimeout = null;

watch(search, (newVal) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        router.get(
            '/news',
            { search: newVal },
            { preserveState: true, replace: true, preserveScroll: true }
        );
    }, 350);
});

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' });
};
</script>

<template>
    <AppLayout title="Berita & Informasi - Politeknik Krakatau">
        <div class="max-w-7xl mx-auto px-6 py-12">
            <!-- Header Banner -->
            <div class="text-center max-w-2xl mx-auto mb-10">
                <span class="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">Portal Informasi</span>
                <h1 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mt-2">
                    Berita & Kabar Kampus
                </h1>
                <p class="text-slate-600 dark:text-slate-400 text-sm mt-3">
                    Ikuti perkembangan terbaru, prestasi akademik, riset, dan agenda kegiatan di Politeknik Krakatau.
                </p>
            </div>

            <!-- Search Bar -->
            <div class="max-w-xl mx-auto mb-12">
                <div class="relative">
                    <svg class="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        v-model="search"
                        type="text"
                        placeholder="Cari berita atau pengumuman..."
                        class="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-sm placeholder:text-slate-400"
                    />
                </div>
            </div>

            <!-- News Grid -->
            <div v-if="news.data && news.data.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <article
                    v-for="item in news.data"
                    :key="item.id"
                    class="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 dark:border-slate-800 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                    <div>
                        <div class="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                            <img
                                :src="item.image ? (item.image.startsWith('http') ? item.image : `/storage/${item.image}`) : '/images/news-placeholder.jpg'"
                                :alt="item.title"
                                class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                loading="lazy"
                            />
                            <span v-if="item.category" class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-blue-600/90 text-white backdrop-blur-md">
                                {{ item.category }}
                            </span>
                        </div>

                        <div class="p-6 space-y-3">
                            <time class="text-xs font-semibold text-slate-400 block">{{ formatDate(item.published_at) }}</time>
                            <h2 class="text-lg font-black text-slate-900 dark:text-white line-clamp-2 hover:text-blue-600 transition-colors">
                                <Link :href="`/news/${item.slug}`">{{ item.title }}</Link>
                            </h2>
                            <p class="text-slate-500 dark:text-slate-400 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                                {{ item.excerpt || item.content?.replace(/<[^>]*>?/gm, '') }}
                            </p>
                        </div>
                    </div>

                    <div class="p-6 pt-0">
                        <Link :href="`/news/${item.slug}`" class="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
                            Baca Selengkapnya
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </article>
            </div>

            <!-- Empty State -->
            <div v-else class="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm max-w-lg mx-auto">
                <div class="text-5xl mb-4">🔍</div>
                <h3 class="text-lg font-bold text-slate-900 dark:text-white">Tidak ada berita ditemukan</h3>
                <p class="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">Coba gunakan kata kunci pencarian yang lain.</p>
                <button v-if="search" @click="search = ''" class="mt-4 btn btn-primary text-xs px-4 py-2 rounded-xl" type="button">
                    Reset Pencarian
                </button>
            </div>

            <!-- Pagination -->
            <Pagination :links="news.links" />
        </div>
    </AppLayout>
</template>
