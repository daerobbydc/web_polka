<script setup>
import { ref, computed, onMounted } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';

const emit = defineEmits(['open-search']);
const page = usePage();

const settings = computed(() => page.props.settings || {});
const menus = computed(() => page.props.menus || []);
const currentUrl = computed(() => page.url);

const siteName = computed(() => settings.value.app_name || 'Politeknik Krakatau');
const siteTagline = computed(() => settings.value.app_tagline || 'Pendidikan Vokasi Unggul');
const contactPhone = computed(() => settings.value.contact_phone || '(0254) 123456');
const contactEmail = computed(() => settings.value.contact_email || 'info@poltek-krakatau.ac.id');
const socialFacebook = computed(() => settings.value.social_facebook || '');
const socialInstagram = computed(() => settings.value.social_instagram || '');
const appLogo = computed(() => {
    const logo = settings.value.app_logo;
    return logo ? (logo.startsWith('http') ? logo : `/storage/${logo}`) : '/images/mascot.png';
});

const isDark = ref(false);
const mobileMenuOpen = ref(false);
const activeDropdown = ref(null);

onMounted(() => {
    isDark.value = document.documentElement.classList.contains('dark');
});

const toggleDarkMode = () => {
    isDark.value = !isDark.value;
    if (isDark.value) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('color-theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('color-theme', 'light');
    }
};

const isMenuActive = (menu) => {
    if (menu.children && menu.children.length > 0) {
        return menu.children.some(child => currentUrl.value === child.url || (child.url !== '/' && currentUrl.value.startsWith(child.url))) || currentUrl.value === menu.url;
    }
    return currentUrl.value === menu.url || (menu.url !== '/' && currentUrl.value.startsWith(menu.url));
};
</script>

<template>
    <header id="mainHeader" class="fixed top-0 left-0 right-0 z-[1030] transition-all duration-500">
        <!-- Top Bar -->
        <div id="topBar" class="hidden lg:block bg-slate-900 border-b border-white/5 transition-all duration-500 overflow-hidden h-10">
            <div class="w-full max-w-[1400px] mx-auto px-6">
                <div class="flex justify-between items-center py-1.5 text-[11px] font-medium tracking-wide">
                    <div class="flex items-center gap-8">
                        <a :href="`tel:${contactPhone.replace(/[^0-9]/g, '')}`" class="text-white/40 hover:text-white transition-colors flex items-center gap-2 group/top">
                            <svg class="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <span>{{ contactPhone }}</span>
                        </a>
                        <a :href="`mailto:${contactEmail}`" class="text-white/40 hover:text-white transition-colors flex items-center gap-2 group/top">
                            <svg class="w-3.5 h-3.5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span>{{ contactEmail }}</span>
                        </a>
                    </div>
                    <div class="flex items-center gap-6">
                        <div class="flex items-center gap-4 pr-6 border-r border-white/10">
                            <a v-if="socialFacebook && socialFacebook !== '#'" :href="socialFacebook" target="_blank" rel="noopener" class="text-white/30 hover:text-white transition-all hover:-translate-y-0.5" aria-label="Facebook">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a v-if="socialInstagram && socialInstagram !== '#'" :href="socialInstagram" target="_blank" rel="noopener" class="text-white/30 hover:text-white transition-all hover:-translate-y-0.5" aria-label="Instagram">
                                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                                </svg>
                            </a>
                        </div>

                        <!-- Dark Mode Toggle -->
                        <button @click="toggleDarkMode" class="group relative w-10 h-5 rounded-full bg-white/10 flex items-center transition-all duration-300 p-0.5 hover:bg-white/20" aria-label="Toggle Dark Mode" type="button">
                            <div class="indicator w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300 transform flex items-center justify-center relative" :class="isDark ? 'translate-x-5' : 'translate-x-0'">
                                <svg v-if="!isDark" class="w-2.5 h-2.5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
                                </svg>
                                <svg v-else class="w-2.5 h-2.5 text-slate-800" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                                </svg>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Main Navbar -->
        <nav id="navbar" class="w-full bg-blue-900/95 dark:bg-slate-950/90 backdrop-blur-2xl border-b border-white/5 px-6 md:px-12 py-2 transition-all duration-500 shadow-xl">
            <div class="w-full max-w-[1400px] mx-auto flex items-center justify-between">
                <!-- Logo -->
                <Link class="flex items-center gap-4 relative z-[2] group" href="/">
                    <div class="relative w-10 md:w-14 h-10 md:h-14 overflow-hidden transition-transform duration-500 group-hover:scale-105">
                        <img :src="appLogo" :alt="siteName" class="w-full h-full object-contain" />
                    </div>
                    <div class="flex flex-col">
                        <h1 class="text-lg md:text-2xl font-black text-white leading-none tracking-tighter uppercase whitespace-nowrap">
                            {{ siteName }}
                        </h1>
                        <p class="text-[10px] md:text-[11px] text-blue-200/70 font-medium leading-none mt-1.5">
                            {{ siteTagline }}
                        </p>
                    </div>
                </Link>

                <!-- Desktop Navigation -->
                <div class="hidden lg:flex items-center gap-x-6 gap-y-2 flex-wrap justify-end">
                    <!-- Dynamic Menus -->
                    <template v-for="menu in menus" :key="menu.id">
                        <div v-if="menu.children && menu.children.length > 0" class="relative group/menu w-fit flex-shrink-0" @mouseenter="activeDropdown = menu.id" @mouseleave="activeDropdown = null">
                            <button class="flex items-center gap-1.5 py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight" :class="{ 'text-white bg-white/10': isMenuActive(menu) }" type="button">
                                {{ menu.name }}
                                <svg class="w-3.5 h-3.5 transition-transform duration-300" :class="{ 'rotate-180': activeDropdown === menu.id }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <!-- Dropdown -->
                            <div class="absolute top-full left-0 pt-4 transition-all duration-300 z-50" :class="activeDropdown === menu.id ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'">
                                <div class="relative bg-slate-900/95 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-2 min-w-[280px] overflow-hidden">
                                    <div class="flex flex-col gap-1">
                                        <Link v-for="child in menu.children" :key="child.id" :href="child.url" class="flex items-center justify-between px-5 py-4 rounded-xl transition-all hover:bg-white/10 group/child">
                                            <span class="text-sm font-bold text-white/70 group-hover/child:text-white transition-colors">
                                                {{ child.name }}
                                            </span>
                                            <svg class="w-4 h-4 text-white/0 group-hover/child:text-white/40 -translate-x-2 group-hover/child:translate-x-0 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Link v-else :href="menu.url" class="py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight" :class="{ 'text-white bg-white/10': isMenuActive(menu) }">
                            {{ menu.name }}
                        </Link>
                    </template>

                    <!-- Default Fallback Navigation if menus empty -->
                    <template v-if="!menus || menus.length === 0">
                        <Link href="/" class="py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight" :class="{ 'text-white bg-white/10': currentUrl === '/' }">
                            Beranda
                        </Link>
                        <Link href="/program-studi" class="py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight" :class="{ 'text-white bg-white/10': currentUrl.startsWith('/program-studi') }">
                            Program Studi
                        </Link>
                        <Link href="/news" class="py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight" :class="{ 'text-white bg-white/10': currentUrl.startsWith('/news') }">
                            Berita
                        </Link>
                        <Link href="/akademik" class="py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight" :class="{ 'text-white bg-white/10': currentUrl.startsWith('/akademik') }">
                            Akademik
                        </Link>
                        <Link href="/kontak" class="py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight" :class="{ 'text-white bg-white/10': currentUrl.startsWith('/kontak') }">
                            Kontak
                        </Link>
                    </template>

                    <div class="w-px h-8 bg-white/10 mx-2"></div>

                    <!-- Search Button -->
                    <button @click="emit('open-search')" class="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-white/70 hover:bg-white/10 hover:text-white transition-all group/search" title="Cari (Ctrl+K)" type="button">
                        <svg class="w-5 h-5 group-hover/search:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </div>

                <!-- Mobile Actions -->
                <div class="flex lg:hidden items-center gap-2">
                    <button @click="emit('open-search')" class="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center text-white/70 hover:text-white transition-all" aria-label="Cari" type="button">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                    <button @click="mobileMenuOpen = !mobileMenuOpen" class="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center text-white" type="button" aria-label="Menu">
                        <div class="w-6 h-5 relative flex flex-col justify-between">
                            <span class="block h-0.5 w-full bg-white rounded-full transition-all duration-300" :class="{ 'rotate-45 translate-y-2': mobileMenuOpen }"></span>
                            <span class="block h-0.5 w-full bg-white rounded-full transition-all duration-300" :class="{ 'opacity-0': mobileMenuOpen }"></span>
                            <span class="block h-0.5 w-full bg-white rounded-full transition-all duration-300" :class="{ '-rotate-45 -translate-y-2': mobileMenuOpen }"></span>
                        </div>
                    </button>
                </div>
            </div>
        </nav>
    </header>

    <!-- Mobile Menu Drawer Overlay -->
    <div v-if="mobileMenuOpen" class="fixed inset-0 z-[1050] bg-black/60 backdrop-blur-sm lg:hidden" @click="mobileMenuOpen = false"></div>
    <div class="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white dark:bg-slate-900 z-[1060] shadow-2xl transition-transform duration-300 transform lg:hidden flex flex-col" :class="mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'">
        <div class="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
            <h2 class="text-lg font-black text-slate-900 dark:text-white">Menu Navigasi</h2>
            <div class="flex items-center gap-3">
                <button @click="toggleDarkMode" class="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-amber-400" type="button">
                    <svg v-if="!isDark" class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <svg v-else class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                </button>
                <button @click="mobileMenuOpen = false" class="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white" type="button">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="flex-1 overflow-y-auto p-6 space-y-4">
            <template v-if="menus && menus.length > 0">
                <div v-for="menu in menus" :key="menu.id" class="space-y-2">
                    <div v-if="menu.children && menu.children.length > 0">
                        <div class="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                            {{ menu.name }}
                        </div>
                        <div class="pl-2 space-y-2">
                            <Link v-for="child in menu.children" :key="child.id" :href="child.url" @click="mobileMenuOpen = false" class="block py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400">
                                {{ child.name }}
                            </Link>
                        </div>
                    </div>
                    <Link v-else :href="menu.url" @click="mobileMenuOpen = false" class="block py-2.5 text-base font-bold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400">
                        {{ menu.name }}
                    </Link>
                </div>
            </template>
            <template v-else>
                <Link href="/" @click="mobileMenuOpen = false" class="block py-2.5 text-base font-bold text-slate-800 dark:text-slate-100">Beranda</Link>
                <Link href="/program-studi" @click="mobileMenuOpen = false" class="block py-2.5 text-base font-bold text-slate-800 dark:text-slate-100">Program Studi</Link>
                <Link href="/news" @click="mobileMenuOpen = false" class="block py-2.5 text-base font-bold text-slate-800 dark:text-slate-100">Berita</Link>
                <Link href="/akademik" @click="mobileMenuOpen = false" class="block py-2.5 text-base font-bold text-slate-800 dark:text-slate-100">Akademik</Link>
                <Link href="/kontak" @click="mobileMenuOpen = false" class="block py-2.5 text-base font-bold text-slate-800 dark:text-slate-100">Kontak</Link>
            </template>
        </div>

        <div class="p-6 border-t border-slate-100 dark:border-slate-800">
            <Link href="/kontak" @click="mobileMenuOpen = false" class="w-full btn btn-primary flex items-center justify-center py-3 text-center rounded-xl font-bold">
                Hubungi Kami
            </Link>
        </div>
    </div>
</template>
