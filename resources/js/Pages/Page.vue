<script setup>
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    page: { type: Object, required: true }
});
</script>

<template>
    <AppLayout :title="`${page.title} - Politeknik Krakatau`">
        <!-- Header -->
        <section class="relative py-16 bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white px-6">
            <div class="max-w-4xl mx-auto space-y-4">
                <nav class="flex items-center gap-2 text-xs text-blue-300/80 font-semibold">
                    <Link href="/" class="hover:text-white">Beranda</Link>
                    <span>/</span>
                    <span class="text-white">{{ page.title }}</span>
                </nav>
                <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
                    {{ page.title }}
                </h1>
            </div>
        </section>

        <!-- Dynamic Body Content -->
        <section class="max-w-4xl mx-auto px-6 py-12">
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <div class="jodit-content text-slate-700 dark:text-slate-300 text-base leading-relaxed space-y-4" v-html="page.content"></div>
            </div>
        </section>
    </AppLayout>
</template>
