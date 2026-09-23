<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { Link } from '@inertiajs/vue3';
import axios from 'axios';

const props = defineProps({
    show: Boolean
});

const emit = defineEmits(['close']);

const searchQuery = ref('');
const results = ref({ news: [], programs: [], announcements: [] });
const isLoading = ref(false);
let debounceTimeout = null;

const handleKeydown = (e) => {
    if (e.key === 'Escape' && props.show) {
        emit('close');
    }
};

onMounted(() => {
    window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown);
});

watch(() => props.show, (newVal) => {
    if (newVal) {
        searchQuery.value = '';
        results.value = { news: [], programs: [], announcements: [] };
    }
});

const handleSearch = () => {
    clearTimeout(debounceTimeout);
    if (!searchQuery.value.trim()) {
        results.value = { news: [], programs: [], announcements: [] };
        isLoading.value = false;
        return;
    }

    isLoading.value = true;
    debounceTimeout = setTimeout(async () => {
        try {
            const res = await axios.get('/api/search', {
                params: { q: searchQuery.value }
            });
            results.value = res.data || { news: [], programs: [], announcements: [] };
        } catch (err) {
            console.error('Search error:', err);
        } finally {
            isLoading.value = false;
        }
    }, 300);
};

const hasResults = () => {
    return (
        (results.value.news && results.value.news.length > 0) ||
        (results.value.programs && results.value.programs.length > 0) ||
        (results.value.announcements && results.value.announcements.length > 0)
    );
};
</script>

<template>
    <div v-if="show" class="fixed inset-0 z-[1060] flex items-start justify-center pt-20 px-4 sm:px-6">
        <!-- Backdrop -->
        <div class="fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity" @click="emit('close')"></div>

        <!-- Modal Dialog -->
        <div class="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10 animate-scale-up">
            <!-- Search Input Header -->
            <div class="flex items-center px-6 py-4 border-b border-slate-100 dark:border-slate-800 gap-3">
                <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    v-model="searchQuery"
                    @input="handleSearch"
                    type="text"
                    placeholder="Ketik kata kunci pencarian (berita, prodi, info)..."
                    class="flex-1 bg-transparent text-base text-slate-900 dark:text-white outline-none placeholder:text-slate-400"
                    autofocus
                />
                <button
                    @click="emit('close')"
                    class="px-2 py-1 text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-lg hover:text-slate-600 dark:hover:text-white"
                >
                    ESC
                </button>
            </div>

            <!-- Results Body -->
            <div class="max-h-[60vh] overflow-y-auto p-6 space-y-6">
                <!-- Loading State -->
                <div v-if="isLoading" class="py-8 text-center text-slate-400 text-sm">
                    <svg class="w-6 h-6 animate-spin mx-auto text-blue-500 mb-2" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    Mencari informasi...
                </div>

                <!-- Empty Initial State -->
                <div v-else-if="!searchQuery.trim()" class="text-center py-8 text-slate-400 text-sm">
                    Ketik minimal 2 karakter untuk mulai mencari.
                </div>

                <!-- No Results State -->
                <div v-else-if="!hasResults()" class="text-center py-8 text-slate-400 text-sm">
                    Tidak ditemukan hasil untuk "<span class="font-semibold text-slate-600 dark:text-slate-300">{{ searchQuery }}</span>"
                </div>

                <!-- Results Group: News -->
                <div v-if="results.news && results.news.length > 0" class="space-y-2">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400">Berita</h4>
                    <div class="space-y-1">
                        <Link
                            v-for="item in results.news"
                            :key="item.id"
                            :href="`/news/${item.slug}`"
                            @click="emit('close')"
                            class="block p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <div class="font-bold text-sm text-slate-900 dark:text-white">{{ item.title }}</div>
                            <p class="text-xs text-slate-400 line-clamp-1 mt-0.5">{{ item.excerpt || item.content }}</p>
                        </Link>
                    </div>
                </div>

                <!-- Results Group: Programs -->
                <div v-if="results.programs && results.programs.length > 0" class="space-y-2">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400">Program Studi</h4>
                    <div class="space-y-1">
                        <Link
                            v-for="prog in results.programs"
                            :key="prog.id"
                            :href="`/program-studi/${prog.slug}`"
                            @click="emit('close')"
                            class="block p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                            <div class="font-bold text-sm text-slate-900 dark:text-white">{{ prog.name }} ({{ prog.degree }})</div>
                            <p class="text-xs text-slate-400 line-clamp-1 mt-0.5">{{ prog.short_description || prog.description }}</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
