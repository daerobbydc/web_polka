<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Head } from '@inertiajs/vue3';
import Navbar from '../Components/Navbar.vue';
import Footer from '../Components/Footer.vue';
import Chatbot from '../Components/Chatbot.vue';
import SearchModal from '../Components/SearchModal.vue';
import Toast from '../Components/Toast.vue';

defineProps({
    title: {
        type: String,
        default: ''
    }
});

const searchModalOpen = ref(false);
const showScrollTop = ref(false);

const handleScroll = () => {
    showScrollTop.value = window.scrollY > 400;
};

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleGlobalKeydown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchModalOpen.value = true;
    }
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleGlobalKeydown);
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('keydown', handleGlobalKeydown);
});
</script>

<template>
    <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-black text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
        <Head :title="title" />

        <!-- Toast Notifications -->
        <Toast />

        <!-- Header / Navbar -->
        <Navbar @open-search="searchModalOpen = true" />

        <!-- Search Modal Dialog -->
        <SearchModal :show="searchModalOpen" @close="searchModalOpen = false" />

        <!-- Main Page Content Slot -->
        <main class="flex-1 pt-20 lg:pt-28">
            <slot />
        </main>

        <!-- Footer -->
        <Footer />

        <!-- Polka AI Floating Chatbot -->
        <Chatbot />

        <!-- Scroll to Top Button -->
        <button
            v-if="showScrollTop"
            @click="scrollToTop"
            class="fixed bottom-6 left-6 z-[1020] w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1 active:scale-95"
            aria-label="Kembali ke atas"
            type="button"
        >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
        </button>
    </div>
</template>
