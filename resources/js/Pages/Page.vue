<script setup>
import { computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    page: { type: Object, required: true },
    settings: { type: Object, default: () => ({}) }
});

const pageTitle = computed(() => {
    return props.page.meta_title || `${props.page.title} - ${props.settings?.site_name || 'Politeknik Krakatau'}`;
});

const pageDescription = computed(() => {
    return props.page.meta_description || props.page.excerpt || props.page.title;
});

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};
</script>

<template>
    <AppLayout :title="pageTitle">
        <Head>
            <meta name="description" :content="pageDescription" />
            <component :is="'style'" v-if="page.custom_css">
                {{ page.custom_css }}
            </component>
        </Head>

        <!-- Page Header matching pages/show.blade.php lines 16-47 -->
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
                                    <span class="text-white font-medium">{{ page.title }}</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="text-center mt-12 reveal">
                    <!-- Badge -->
                    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                        <span class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                        <span class="text-[10px] font-black text-blue-200 uppercase tracking-[0.2em]">Informasi Halaman</span>
                    </div>

                    <h1 class="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight leading-tight">
                        {{ page.title }}
                    </h1>

                    <p v-if="page.excerpt" class="text-blue-100/80 text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
                        {{ page.excerpt }}
                    </p>
                </div>
            </div>
        </section>

        <!-- Page Content matching pages/show.blade.php lines 50-71 -->
        <section class="py-16 bg-gray-50 dark:bg-black">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <!-- Featured Image -->
                <div v-if="page.featured_image" class="rounded-2xl overflow-hidden shadow-xl mb-10">
                    <img :src="page.featured_image.startsWith('http') ? page.featured_image : `/storage/${page.featured_image}`" :alt="page.title" class="w-full h-auto" />
                </div>

                <!-- Content Wrapper -->
                <article class="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl p-6 md:p-16 overflow-hidden border border-slate-100 dark:border-slate-800">
                    <div class="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-medium" v-html="page.content"></div>
                </article>

                <!-- Last Updated -->
                <div v-if="page.updated_at" class="mt-12 text-center text-sm text-slate-400 font-bold uppercase tracking-widest">
                    Terakhir diperbarui: {{ formatDate(page.updated_at) }}
                </div>
            </div>
        </section>
    </AppLayout>
</template>
