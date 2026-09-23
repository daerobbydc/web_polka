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
    <div class="antialiased min-h-screen flex flex-col bg-[#f8fafc] dark:bg-black text-[#1e293b] dark:text-slate-100">
        <Head :title="title" />

        <!-- Toast Notifications -->
        <Toast />

        <!-- Header / Navbar with exact Blade structure -->
        <Navbar @open-search="searchModalOpen = true" />

        <!-- Main Content without artificial padding (spacer is inside Navbar matching Blade) -->
        <main id="main-content" class="page-transition flex-grow">
            <slot />
        </main>

        <!-- Footer matching Blade -->
        <Footer />

        <!-- Search Modal Dialog -->
        <SearchModal :show="searchModalOpen" @close="searchModalOpen = false" />

        <!-- Polka AI Floating Chatbot -->
        <Chatbot />

        <!-- Scroll to Top Button matching Blade -->
        <button
            id="scrollToTop"
            :class="{ 'show': showScrollTop }"
            @click="scrollToTop"
            aria-label="Kembali ke atas"
            type="button"
        >
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
            </svg>
        </button>
    </div>
</template>
