<script setup>
import { Link } from '@inertiajs/vue3';

defineProps({
    links: {
        type: Array,
        default: () => []
    }
});
</script>

<template>
    <div v-if="links && links.length > 3" class="flex flex-wrap justify-center items-center gap-1.5 mt-8">
        <template v-for="(link, index) in links" :key="index">
            <div
                v-if="link.url === null"
                class="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-800 text-slate-400 bg-white/50 dark:bg-slate-900/50 cursor-not-allowed select-none"
                v-html="link.label"
            ></div>
            <Link
                v-else
                :href="link.url"
                class="px-3.5 py-2 text-xs font-bold rounded-xl border transition-all duration-200"
                :class="link.active
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/30'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:text-blue-600'"
                v-html="link.label"
                preserve-scroll
            />
        </template>
    </div>
</template>
