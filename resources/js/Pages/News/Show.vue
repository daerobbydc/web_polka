<script setup>
import { computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../Layouts/AppLayout.vue';

const props = defineProps({
    newsItem: { type: Object, required: true },
    relatedNews: { type: Array, default: () => [] },
    settings: { type: Object, default: () => ({}) }
});

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

const imageUrl = computed(() => {
    const img = props.newsItem.image;
    return img ? (img.startsWith('http') ? img : `/storage/${img}`) : '/images/og-image.jpg';
});

const pageTitle = computed(() => `${props.newsItem.title} - ${props.settings?.site_name || 'Politeknik Krakatau'}`);
const pageDescription = computed(() => props.newsItem.excerpt || props.newsItem.title);
</script>

<template>
    <AppLayout :title="pageTitle">
        <Head>
            <meta name="description" :content="pageDescription" />
            <meta property="og:title" :content="pageTitle" />
            <meta property="og:description" :content="pageDescription" />
            <meta property="og:image" :content="imageUrl" />
        </Head>

        <!-- Article Header matching news/show.blade.php lines 27-82 -->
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
                                    <Link href="/news" class="hover:text-white transition-colors">Berita</Link>
                                </div>
                            </li>
                            <li>
                                <div class="flex items-center">
                                    <svg class="w-3 h-3 mx-1 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                    </svg>
                                    <span class="text-white font-medium line-clamp-1 max-w-xs md:max-w-md">{{ newsItem.title }}</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="reveal mt-8">
                    <div class="flex items-center gap-3 mb-6">
                        <span class="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-100 text-[10px] font-black uppercase tracking-wider">
                            {{ newsItem.category || 'Berita Kampus' }}
                        </span>
                        <span class="text-blue-300/40">•</span>
                        <span class="text-blue-200 text-xs font-medium flex items-center gap-1.5">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {{ formatDate(newsItem.published_at) }}
                        </span>
                    </div>

                    <h1 class="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-[1.1] tracking-tight max-w-4xl">
                        {{ newsItem.title }}
                    </h1>

                    <div v-if="newsItem.user" class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-full border-2 border-white/20 p-0.5 overflow-hidden">
                            <div class="w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-lg">
                                {{ (newsItem.user.name || 'A').charAt(0).toUpperCase() }}
                            </div>
                        </div>
                        <div>
                            <p class="text-[10px] text-blue-300 uppercase font-black tracking-widest leading-none mb-1">
                                Diterbitkan Oleh
                            </p>
                            <p class="text-white font-bold">{{ newsItem.user.name }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Article Content matching news/show.blade.php lines 84-177 -->
        <section class="py-12 md:py-16 bg-slate-50 dark:bg-black">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Featured Image -->
                <div v-if="newsItem.image" class="rounded-2xl overflow-hidden shadow-xl mb-10 reveal">
                    <img :src="imageUrl" :alt="newsItem.title" class="w-full h-auto" />
                </div>

                <!-- Content Card with Jodit styles -->
                <article class="card-modern p-6 md:p-12 reveal bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm">
                    <div class="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-medium" v-html="newsItem.content"></div>

                    <!-- Share Buttons matching Blade lines 103-132 -->
                    <div class="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
                        <h4 class="font-semibold text-slate-900 dark:text-white mb-4">Bagikan:</h4>
                        <div class="flex gap-3">
                            <a :href="`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent($page.url)}`" target="_blank" rel="noopener" class="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 hover:-translate-y-1 transition-all" aria-label="Bagikan ke Facebook">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a :href="`https://twitter.com/intent/tweet?url=${encodeURIComponent($page.url)}&text=${encodeURIComponent(newsItem.title)}`" target="_blank" rel="noopener" class="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 hover:-translate-y-1 transition-all" aria-label="Bagikan ke Twitter / X">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                </svg>
                            </a>
                            <a :href="`https://wa.me/?text=${encodeURIComponent(newsItem.title + ' ' + $page.url)}`" target="_blank" rel="noopener" class="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 hover:-translate-y-1 transition-all" aria-label="Bagikan ke WhatsApp">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </article>

                <!-- Back Button matching Blade lines 135-145 -->
                <div class="mt-8 reveal">
                    <Link href="/news" class="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium hover:gap-3 transition-all">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Kembali ke Daftar Berita
                    </Link>
                </div>

                <!-- Related News matching Blade lines 147-175 -->
                <div v-if="relatedNews && relatedNews.length > 0" class="mt-12 reveal">
                    <h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-6">Berita Terkait</h3>
                    <div class="grid md:grid-cols-3 gap-6">
                        <Link
                            v-for="related in relatedNews"
                            :key="related.id"
                            :href="`/news/${related.slug}`"
                            class="card-modern overflow-hidden hover-lift bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800"
                        >
                            <div class="h-32 bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center overflow-hidden">
                                <img
                                    v-if="related.image"
                                    :src="related.image.startsWith('http') ? related.image : `/storage/${related.image}`"
                                    :alt="related.title"
                                    class="w-full h-full object-cover"
                                />
                                <span v-else class="text-4xl">📰</span>
                            </div>
                            <div class="p-4">
                                <p class="text-xs text-slate-500 dark:text-slate-400 mb-2">{{ formatDate(related.published_at) }}</p>
                                <h4 class="font-semibold text-slate-900 dark:text-white line-clamp-2 hover:text-blue-600 transition-colors">
                                    {{ related.title }}
                                </h4>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
