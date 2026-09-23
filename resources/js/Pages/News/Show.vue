<script setup>
import { computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../Layouts/AppLayout.vue';

const props = defineProps({
    newsItem: { type: Object, required: true },
    relatedNews: { type: Array, default: () => [] }
});

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
};

const imageUrl = computed(() => {
    const img = props.newsItem.image;
    return img ? (img.startsWith('http') ? img : `/storage/${img}`) : '/images/news-placeholder.jpg';
});

const currentUrl = computed(() => (typeof window !== 'undefined' ? window.location.href : ''));

const shareTo = (platform) => {
    if (typeof window === 'undefined') return;
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(props.newsItem.title);

    let shareUrl = '';
    if (platform === 'whatsapp') shareUrl = `https://api.whatsapp.com/send?text=${title}%20${url}`;
    if (platform === 'facebook') shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    if (platform === 'twitter') shareUrl = `https://twitter.com/intent/tweet?text=${title}&url=${url}`;
    if (platform === 'linkedin') shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;

    if (shareUrl) window.open(shareUrl, '_blank', 'width=600,height=400');
};
</script>

<template>
    <AppLayout :title="newsItem.title">
        <Head>
            <meta name="description" :content="newsItem.excerpt || newsItem.title" />
            <meta property="og:title" :content="newsItem.title" />
            <meta property="og:description" :content="newsItem.excerpt || newsItem.title" />
            <meta property="og:image" :content="imageUrl" />
        </Head>

        <article class="max-w-4xl mx-auto px-6 py-12">
            <!-- Breadcrumbs -->
            <nav class="flex items-center gap-2 text-xs text-slate-400 mb-6 font-semibold">
                <Link href="/" class="hover:text-blue-600 transition-colors">Beranda</Link>
                <span>/</span>
                <Link href="/news" class="hover:text-blue-600 transition-colors">Berita</Link>
                <span>/</span>
                <span class="text-slate-600 dark:text-slate-300 line-clamp-1 max-w-xs">{{ newsItem.title }}</span>
            </nav>

            <!-- Category & Metadata -->
            <div class="space-y-4 mb-8">
                <span v-if="newsItem.category" class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white">
                    {{ newsItem.category }}
                </span>
                <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                    {{ newsItem.title }}
                </h1>
                <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 pt-2 border-b border-slate-100 dark:border-slate-800 pb-6">
                    <span class="flex items-center gap-1.5 font-medium">
                        <svg class="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {{ formatDate(newsItem.published_at) }}
                    </span>
                    <span v-if="newsItem.author" class="flex items-center gap-1.5">
                        • Oleh <span class="font-bold text-slate-700 dark:text-slate-300">{{ newsItem.author?.name || newsItem.author }}</span>
                    </span>
                    <span v-if="newsItem.views !== undefined" class="flex items-center gap-1.5">
                        • Dilihat {{ newsItem.views }} kali
                    </span>
                </div>
            </div>

            <!-- Featured Image -->
            <div v-if="newsItem.image" class="aspect-video w-full rounded-3xl overflow-hidden mb-10 shadow-lg border border-slate-200 dark:border-slate-800">
                <img :src="imageUrl" :alt="newsItem.title" class="w-full h-full object-cover" />
            </div>

            <!-- Content Area (rendered HTML from Jodit/WYSIWYG) -->
            <div class="jodit-content text-slate-700 dark:text-slate-300 text-base leading-relaxed space-y-4" v-html="newsItem.content"></div>

            <!-- Social Share Bar -->
            <div class="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Bagikan Berita Ini:</span>
                <div class="flex items-center gap-2">
                    <button @click="shareTo('whatsapp')" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 transition-all" type="button">
                        WhatsApp
                    </button>
                    <button @click="shareTo('facebook')" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all" type="button">
                        Facebook
                    </button>
                    <button @click="shareTo('twitter')" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold flex items-center gap-1.5 transition-all" type="button">
                        X / Twitter
                    </button>
                </div>
            </div>

            <!-- Related News Section -->
            <div v-if="relatedNews && relatedNews.length > 0" class="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
                <h3 class="text-2xl font-black text-slate-900 dark:text-white mb-8">Berita Terkait</h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <article v-for="rel in relatedNews" :key="rel.id" class="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col">
                        <div class="aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <img
                                :src="rel.image ? (rel.image.startsWith('http') ? rel.image : `/storage/${rel.image}`) : '/images/news-placeholder.jpg'"
                                :alt="rel.title"
                                class="w-full h-full object-cover"
                            />
                        </div>
                        <div class="p-4 flex-1 flex flex-col justify-between">
                            <h4 class="font-bold text-sm text-slate-900 dark:text-white line-clamp-2 hover:text-blue-600">
                                <Link :href="`/news/${rel.slug}`">{{ rel.title }}</Link>
                            </h4>
                            <span class="text-[11px] text-slate-400 mt-2 block">{{ formatDate(rel.published_at) }}</span>
                        </div>
                    </article>
                </div>
            </div>
        </article>
    </AppLayout>
</template>
