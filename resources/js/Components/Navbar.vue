<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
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
const socialFacebook = computed(() => settings.value.social_facebook || '#');
const socialTwitter = computed(() => settings.value.social_twitter || '#');
const socialInstagram = computed(() => settings.value.social_instagram || '#');
const socialYoutube = computed(() => settings.value.social_youtube || '#');

const appLogo = computed(() => {
    const logo = settings.value.app_logo;
    return logo ? (logo.startsWith('http') ? logo : `/storage/${logo}`) : '/images/mascot.png';
});

const isDark = ref(false);
const isScrolled = ref(false);
const mobileMenuOpen = ref(false);
const openMobileDropdowns = ref({});

const toggleMobileDropdown = (menuId) => {
    openMobileDropdowns.value[menuId] = !openMobileDropdowns.value[menuId];
};

const handleScroll = () => {
    isScrolled.value = window.scrollY > 40;
};

onMounted(() => {
    isDark.value = document.documentElement.classList.contains('dark') ||
        localStorage.getItem('color-theme') === 'dark' ||
        (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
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
        return menu.children.some(child => currentUrl.value === child.url || (child.url !== '/' && currentUrl.value.includes(child.url))) || currentUrl.value === menu.url;
    }
    return currentUrl.value === menu.url || (menu.url !== '/' && currentUrl.value.includes(menu.url));
};
</script>

<template>
    <header id="mainHeader" class="fixed top-0 left-0 right-0 z-[1030] transition-all duration-500" :class="{ 'header-scrolled': isScrolled }">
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

                        <!-- Dark Mode Toggle matching header.blade.php -->
                        <button id="theme-toggle-frontend" @click="toggleDarkMode" class="group relative w-10 h-5 rounded-full bg-white/10 flex items-center transition-all duration-300 p-0.5 hover:bg-white/20" aria-label="Toggle Dark Mode" type="button">
                            <div class="indicator w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300 transform dark-indicator flex items-center justify-center relative" :class="{ 'translate-x-5': isDark, 'translate-x-0': !isDark }">
                                <svg class="dark-icon w-2.5 h-2.5 text-slate-900 transition-opacity" :class="{ 'opacity-0': isDark, 'opacity-100': !isDark }" fill="currentColor" viewBox="0 0 20 20">
                                    <path clip-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fill-rule="evenodd"></path>
                                </svg>
                                <svg class="moon-icon w-2.5 h-2.5 text-slate-800 absolute transition-opacity" :class="{ 'opacity-100': isDark, 'opacity-0': !isDark }" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
                                </svg>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Main Navbar -->
        <nav id="navbar" class="w-full bg-blue-900/95 dark:bg-slate-950/90 backdrop-blur-2xl border-b border-white/5 px-6 md:px-12 py-1.5 md:py-2 transition-all duration-500 shadow-xl">
            <div class="w-full max-w-[1400px] mx-auto flex items-center justify-between">
                <!-- Logo with Shine effect -->
                <Link class="flex items-center gap-4 relative z-[2] group" href="/">
                    <div class="relative w-10 md:w-14 h-10 md:h-14 overflow-hidden transition-transform duration-500 group-hover:scale-105">
                        <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shine transition-none pointer-events-none"></div>
                        <img :src="appLogo" :alt="siteName" class="w-full h-full object-contain" loading="eager" />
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

                <!-- Desktop Navigation matching Blade -->
                <div class="hidden lg:flex items-center gap-x-6 gap-y-2 flex-wrap justify-end">
                    <template v-for="menu in menus" :key="menu.id">
                        <div v-if="menu.children && menu.children.length > 0" class="relative group/menu w-fit flex-shrink-0">
                            <button
                                class="flex items-center gap-1.5 py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight"
                                :class="{ 'text-white bg-white/10': isMenuActive(menu) }"
                                type="button"
                            >
                                {{ menu.name }}
                                <svg class="w-3.5 h-3.5 transition-transform duration-300 group-hover/menu:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <!-- Dropdown with Caret -->
                            <div class="absolute top-full left-0 pt-4 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all duration-300 z-50 pointer-events-none group-hover/menu:pointer-events-auto">
                                <div class="absolute top-2.5 left-8 w-4 h-4 bg-slate-900 border-t border-l border-white/10 rotate-45 z-0"></div>
                                <div class="relative bg-slate-900/95 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-2 min-w-[280px] overflow-hidden">
                                    <div class="flex flex-col gap-1">
                                        <Link
                                            v-for="child in menu.children"
                                            :key="child.id"
                                            :href="child.url"
                                            class="flex items-center justify-between px-5 py-4 rounded-xl transition-all hover:bg-white/10 group/child"
                                        >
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
                        <Link
                            v-else
                            :href="menu.url"
                            class="py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight"
                            :class="{ 'text-white': isMenuActive(menu) }"
                        >
                            {{ menu.name }}
                        </Link>
                    </template>

                    <!-- Peta Kampus Link matching Blade -->
                    <Link
                        href="/peta-kampus"
                        class="py-3 px-5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all text-sm font-bold tracking-tight"
                        :class="{ 'text-white': currentUrl === '/peta-kampus' }"
                    >
                        Peta Kampus
                    </Link>

                    <div class="w-px h-8 bg-white/10 mx-4"></div>

                    <!-- Search Button -->
                    <button
                        @click="emit('open-search')"
                        class="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-white/70 hover:bg-white/10 hover:text-white transition-all group/search"
                        title="Cari (Ctrl+K)"
                        type="button"
                    >
                        <svg class="w-5 h-5 group-hover/search:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </div>

                <!-- Mobile Actions matching Blade -->
                <div class="flex lg:hidden items-center gap-2">
                    <button
                        @click="emit('open-search')"
                        class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/70 hover:text-white transition-all"
                        aria-label="Cari"
                        type="button"
                    >
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                    <button
                        id="mobileMenuBtn"
                        @click="mobileMenuOpen = !mobileMenuOpen"
                        :class="{ 'active': mobileMenuOpen }"
                        class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group"
                        type="button"
                    >
                        <div class="w-6 h-5 relative flex flex-col justify-between overflow-hidden">
                            <span class="line-1 block h-0.5 w-full bg-white rounded-full transition-all duration-300"></span>
                            <span class="line-2 block h-0.5 w-full bg-white rounded-full transition-all duration-300"></span>
                            <span class="line-3 block h-0.5 w-full bg-white rounded-full transition-all duration-300"></span>
                        </div>
                    </button>
                </div>
            </div>
        </nav>
    </header>

    <!-- Mobile Menu Overlay matching Blade -->
    <div id="mobileMenu" class="mobile-menu-container" :class="{ 'open': mobileMenuOpen }">
        <button id="mobileMenuClose" class="mobile-menu-close" @click="mobileMenuOpen = false" type="button">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>

        <div class="mobile-menu-header flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
            <h2 class="text-xl font-bold text-slate-800 dark:text-white">Menu</h2>
            <div class="flex items-center gap-2">
                <button @click="emit('open-search')" class="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-blue-400" type="button">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>
                <button id="theme-toggle-mobile" @click="toggleDarkMode" class="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-amber-400 transition-all" type="button">
                    <svg class="sun-icon-mobile w-5 h-5" :class="{ 'hidden': isDark, 'block': !isDark }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                    </svg>
                    <svg class="moon-icon-mobile w-5 h-5" :class="{ 'block': isDark, 'hidden': !isDark }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                    </svg>
                </button>
            </div>
        </div>

        <div class="mobile-menu-content">
            <ul class="mobile-menu-list">
                <template v-for="menu in menus" :key="menu.id">
                    <li v-if="menu.children && menu.children.length > 0" class="mobile-menu-item">
                        <button class="mobile-dropdown-btn" @click="toggleMobileDropdown(menu.id)" type="button">
                            <span>{{ menu.name }}</span>
                            <svg class="dropdown-arrow transition-transform duration-300" :class="{ 'rotate-180': openMobileDropdowns[menu.id] }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        <ul class="mobile-dropdown" :class="{ 'hidden': !openMobileDropdowns[menu.id] }">
                            <li v-for="child in menu.children" :key="child.id">
                                <Link class="mobile-submenu-link" :class="{ 'active': currentUrl === child.url }" :href="child.url" @click="mobileMenuOpen = false">
                                    <span>{{ child.name }}</span>
                                </Link>
                            </li>
                        </ul>
                    </li>
                    <li v-else class="mobile-menu-item">
                        <Link class="mobile-menu-link" :class="{ 'active': isMenuActive(menu) }" :href="menu.url" @click="mobileMenuOpen = false">
                            {{ menu.name }}
                        </Link>
                    </li>
                </template>
                <li class="mobile-menu-item">
                    <Link class="mobile-menu-link" :class="{ 'active': currentUrl === '/peta-kampus' }" href="/peta-kampus" @click="mobileMenuOpen = false">
                        Peta Kampus
                    </Link>
                </li>
            </ul>
        </div>
    </div>

    <!-- Spacer for fixed header matching header.blade.php line 315 -->
    <div class="header-spacer h-[56px] md:h-[88px]"></div>
</template>

<style>
/* Shine animation matching header.blade.php */
@keyframes shine {
    0% { transform: translateX(-100%) skewX(-15deg); }
    30%, 100% { transform: translateX(100%) skewX(-15deg); }
}
.animate-shine {
    animation: shine 5s infinite linear;
}

/* Scroll State matching header.blade.php */
.header-scrolled #topBar {
    height: 0;
    opacity: 0;
}
.header-scrolled #navbar {
    background-color: rgba(15, 23, 42, 0.95);
    padding-top: 0.75rem;
    padding-bottom: 0.75rem;
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
}
.dark .header-scrolled #navbar {
    background-color: rgba(2, 6, 23, 0.98);
}
#mobileMenu.open {
    transform: translateX(0) !important;
    opacity: 1 !important;
    visibility: visible !important;
}
#mobileMenuBtn.active .line-1 {
    transform: translateY(8px) rotate(45deg);
}
#mobileMenuBtn.active .line-2 {
    transform: translateX(100%);
    opacity: 0;
}
#mobileMenuBtn.active .line-3 {
    transform: translateY(-8px) rotate(-45deg);
}
</style>
