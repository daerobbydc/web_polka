<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    news: { type: Array, default: () => [] },
    partners: { type: Array, default: () => [] },
    services: { type: Array, default: () => [] },
    facilities: { type: Array, default: () => [] },
    lecturers: { type: Array, default: () => [] },
    lecturerPrograms: { type: Array, default: () => [] },
    statistics: { type: Object, default: () => ({}) },
    settings: { type: Object, default: () => ({}) },
    testimonials: { type: Array, default: () => [] }
});

const siteName = computed(() => props.settings?.site_name || props.settings?.app_name || 'Politeknik Krakatau');
const activeProdi = ref('all');

// Counter animation logic
const counts = ref({
    mahasiswa: 0,
    dosen: 0,
    kepuasan: 0,
    mitra: 0
});

const animateCounters = () => {
    Object.keys(props.statistics || {}).forEach((key) => {
        const target = parseInt(props.statistics[key]?.value || 0);
        let startTime = null;
        const duration = 2000;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            counts.value[key] = Math.floor(progress * target);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    });
};

// Typewriter strings
const typewriterKeywords = ['Masa Depan', 'Profesional', 'Global', 'Sukses'];
const currentKeywordIndex = ref(0);
const currentKeywordText = ref(typewriterKeywords[0]);
let typewriterInterval = null;

const runTypewriter = () => {
    let charIdx = 0;
    let isDeleting = false;
    let wordIdx = 0;

    const tick = () => {
        const currentWord = typewriterKeywords[wordIdx];
        if (isDeleting) {
            charIdx--;
            currentKeywordText.value = currentWord.substring(0, charIdx);
            if (charIdx <= 0) {
                isDeleting = false;
                wordIdx = (wordIdx + 1) % typewriterKeywords.length;
                setTimeout(tick, 500);
                return;
            }
            setTimeout(tick, 40);
        } else {
            charIdx++;
            currentKeywordText.value = currentWord.substring(0, charIdx);
            if (charIdx === currentWord.length) {
                isDeleting = true;
                setTimeout(tick, 2500);
                return;
            }
            setTimeout(tick, 80);
        }
    };
    tick();
};

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return {
        day: d.toLocaleDateString('id-ID', { day: 'numeric' }),
        month: d.toLocaleDateString('id-ID', { month: 'short' }),
        full: d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    };
};

onMounted(() => {
    runTypewriter();
    animateCounters();

    // Intersection observer for reveal animations
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});
</script>

<template>
    <AppLayout :title="siteName">
        <!-- Exact Inline Style matching home.blade.php lines 9-81 -->
        <component :is="'style'">
            @keyframes gradient-x {
                0%, 100% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
            }
            .animate-gradient-x {
                background-size: 200% 200%;
                animation: gradient-x 5s ease infinite;
            }
            .shadow-glow {
                text-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
            }
            .hero-text-block {
                transition: transform 0.1s ease-out;
                will-change: transform;
            }
            .typed-cursor {
                color: #60a5fa;
                font-size: 0.8em;
                margin-left: 4px;
            }
            .reveal {
                opacity: 0;
                transform: translateY(30px);
                transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
                will-change: transform, opacity;
            }
            .reveal.active {
                opacity: 1;
                transform: translateY(0);
            }
            .reveal-delay-1 { transition-delay: 100ms; }
            .reveal-delay-2 { transition-delay: 200ms; }
            .reveal-delay-3 { transition-delay: 300ms; }
            .reveal-delay-4 { transition-delay: 400ms; }
            .reveal-delay-5 { transition-delay: 500ms; }
            @media (max-width: 768px) {
                .reveal { transition-duration: 0.8s; }
            }
        </component>

        <!-- Hero Section matching home.blade.php line 84 -->
        <section class="relative min-h-[70vh] lg:min-h-[85vh] bg-[#0f172a] dark:bg-slate-950 pt-20 md:pt-28 overflow-hidden">
            <!-- Advanced Background Effects matching home.blade.php lines 86-107 -->
            <div class="absolute inset-0 overflow-hidden pointer-events-none">
                <div id="hero-mouse-glow" class="absolute inset-0 z-0 opacity-0 transition-opacity duration-1000" style="background: radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59, 130, 246, 0.15), transparent 80%);"></div>
                <div class="bg-parallax absolute top-[-10%] right-[-10%] w-[50%] h-[60%] bg-blue-600/20 blur-[120px] rounded-full" data-speed="0.05"></div>
                <div class="bg-parallax absolute bottom-[-10%] left-[-10%] w-[40%] h-[50%] bg-indigo-600/10 blur-[100px] rounded-full" data-speed="-0.03"></div>
                <div class="absolute inset-0 opacity-[0.15] dark:opacity-[0.05]" style="background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0); background-size: 32px 32px;"></div>
                <div class="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-white/10 via-white/5 to-transparent"></div>
            </div>

            <!-- Main Content Container matching home.blade.php lines 110-278 -->
            <div class="relative w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12 pt-8 pb-16 md:pt-12 md:pb-20 z-10">
                <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <!-- Left Content -->
                    <div class="text-left order-2 lg:order-1 max-w-2xl mx-auto lg:mx-0">
                        <!-- Elite Badge matching home.blade.php lines 116-127 -->
                        <div class="reveal mb-8">
                            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-md">
                                <span class="relative flex h-2 w-2">
                                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                </span>
                                <span class="text-[10px] md:text-xs font-bold text-blue-300 uppercase tracking-widest">Kampus Perjuangan</span>
                            </div>
                        </div>

                        <!-- Main Heading matching home.blade.php lines 130-140 -->
                        <div class="hero-text-block">
                            <h1 class="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[1.1] tracking-tighter">
                                Bangun Karir<br>
                                <span id="typed-keyword" class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-600 to-yellow-400 animate-gradient-x shadow-glow">
                                    {{ currentKeywordText }}
                                </span><span class="typed-cursor">_</span>
                            </h1>
                            <p class="text-lg md:text-2xl font-bold text-slate-400 mb-10 italic opacity-80">di Politeknik Krakatau</p>
                        </div>

                        <!-- Description matching home.blade.php lines 143-150 -->
                        <div class="reveal">
                            <div class="border-l-4 border-blue-600 pl-6 mb-12 max-w-xl">
                                <p class="text-slate-400 text-sm md:text-lg leading-relaxed">
                                    Menghasilkan tenaga ahli profesional yang siap kerja melalui kurikulum berbasis industri dan fasilitas laboratorium lengkap.
                                </p>
                            </div>
                        </div>

                        <!-- CTA Buttons matching home.blade.php lines 153-173 -->
                        <div class="reveal">
                            <div class="flex flex-row gap-3 md:gap-6 mb-16">
                                <a href="https://pmb.polka.ac.id" target="_blank" class="flex-1 px-4 py-3.5 !bg-white dark:!bg-blue-600 !text-slate-950 dark:!text-white rounded-full font-black text-[9px] sm:text-xs md:text-sm uppercase tracking-widest hover:bg-blue-50 dark:hover:bg-blue-700 transition-all text-center flex items-center justify-center gap-1.5 group shadow-xl shadow-white/10">
                                    Daftar
                                    <svg class="w-3 h-3 group-hover:translate-x-1 transition-transform !text-slate-950 dark:!text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </a>
                                <Link href="/peta-kampus" class="flex-1 px-4 py-3.5 !bg-yellow-400 dark:!bg-yellow-500 !text-slate-950 rounded-full font-black text-[9px] sm:text-xs md:text-sm uppercase tracking-widest hover:bg-yellow-500 dark:hover:bg-yellow-600 transition-all text-center flex items-center justify-center gap-1.5 group shadow-lg shadow-yellow-400/20">
                                    Peta
                                    <svg class="w-3 h-3 group-hover:translate-x-1 transition-transform !text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                            </div>

                            <!-- Partners Mini List matching home.blade.php lines 176-196 -->
                            <div v-if="partners && partners.length > 0" class="flex flex-wrap items-center gap-6 md:gap-8 transition-all duration-700">
                                <span class="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Industry Partners:</span>
                                <div class="flex flex-wrap items-center gap-6">
                                    <div v-for="partner in partners.slice(0, 3)" :key="partner.id" class="h-6 md:h-8 flex items-center">
                                        <img :src="partner.logo ? (partner.logo.startsWith('http') ? partner.logo : `/storage/${partner.logo}`) : ''" class="h-full w-auto object-contain hover:scale-110 transition-transform brightness-100 dark:brightness-125" :alt="partner.name" :title="partner.name" loading="lazy" />
                                    </div>
                                    <span v-if="partners.length > 3" class="text-[10px] text-slate-500 font-bold">+{{ partners.length - 3 }} Others</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Content - Student Image & Floating Stats matching home.blade.php lines 200-277 -->
                    <div class="hidden lg:flex reveal reveal-delay-5 relative items-center justify-center">
                        <div class="absolute w-[120%] h-[120%] bg-blue-500/10 rounded-full blur-[100px]"></div>

                        <div class="relative z-10 w-[500px] xl:w-[620px] group">
                            <!-- Main Image matching Blade -->
                            <div class="relative transition-all duration-700 group-hover:scale-[1.03]">
                                <img src="/images/hero/student.png" alt="Mahasiswa Politeknik Krakatau" class="w-full h-auto object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.4)]" loading="eager" />
                            </div>

                            <!-- Tag 1: Akreditasi matching Blade line 215 -->
                            <div class="absolute top-[10%] -left-24 z-20 animate-float opacity-90 hover:opacity-100 transition-opacity">
                                <div class="glass px-5 py-3 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
                                        <svg class="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div class="text-[9px] text-white/40 uppercase font-black tracking-widest mb-0.5">Status</div>
                                        <div class="text-[11px] font-bold text-white uppercase tracking-wider">Terakreditasi</div>
                                    </div>
                                </div>
                            </div>

                            <!-- Tag 2: Praktikum matching Blade line 235 -->
                            <div class="absolute top-[10%] -right-6 z-20 animate-float-slow opacity-80 hover:opacity-100 transition-opacity">
                                <div class="glass px-4 py-2.5 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                                    <div class="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
                                        <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                        </svg>
                                    </div>
                                    <div class="hidden sm:block">
                                        <div class="text-[8px] text-white/40 uppercase font-black tracking-widest">Metode</div>
                                        <div class="text-[10px] font-bold text-white uppercase tracking-wider">70% Praktikum</div>
                                    </div>
                                </div>
                            </div>

                            <!-- Tag 3: Karir matching Blade line 255 -->
                            <div class="absolute bottom-[15%] -left-20 z-20 animate-float opacity-90 hover:opacity-100 transition-opacity">
                                <div class="glass px-5 py-3 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl flex items-center gap-3">
                                    <div class="w-9 h-9 rounded-xl bg-cyan-500/20 flex items-center justify-center shrink-0">
                                        <svg class="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div class="text-[9px] text-white/40 uppercase font-black tracking-widest mb-0.5">Lulusan</div>
                                        <div class="text-[11px] font-bold text-white uppercase tracking-wider">Siap Kerja</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Scroll Indicator matching home.blade.php lines 280-286 -->
            <div class="absolute bottom-10 left-12 hidden xl:block">
                <div class="flex items-center gap-4 text-white/20 overflow-hidden">
                    <span class="text-[10px] font-bold uppercase tracking-[0.5em] origin-left -rotate-90">Scroll</span>
                    <div class="w-px h-24 bg-gradient-to-b from-white/40 to-transparent"></div>
                </div>
            </div>
        </section>

        <!-- Services Section matching home.blade.php lines 289-372 -->
        <section class="py-16 md:py-24 relative overflow-hidden bg-white dark:bg-slate-950">
            <div class="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none" style="background-image: radial-gradient(circle at 1px 1px, #000 1px, transparent 0); background-size: 32px 32px;"></div>
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-cyan-500/5 blur-[120px] rounded-full"></div>

            <div class="relative w-full max-w-[1400px] mx-auto px-6">
                <div class="text-center mb-12 reveal">
                    <span class="inline-flex items-center px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-600 text-[10px] font-black uppercase tracking-widest mb-6">🚀 Layanan Digital</span>
                    <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                        Layanan <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Unggulan</span>
                    </h2>
                    <p class="text-slate-500 mx-auto max-w-xl font-medium">
                        Sistem informasi terintegrasi untuk mendukung efisiensi akademik dan administrasi.
                    </p>
                </div>

                <div v-if="services && services.length > 0" class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
                    <div v-for="(service, sIdx) in services" :key="service.id" class="reveal" :style="`transition-delay: ${sIdx * 100}ms;`">
                        <div class="service-card group relative p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] hover:border-blue-500/30 transition-all duration-500 flex flex-col items-center text-center h-full overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/10">
                            <div class="relative mb-8">
                                <div class="relative w-24 h-24 rounded-3xl flex items-center justify-center text-5xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 shadow-inner border border-white/50 dark:border-slate-700/50 overflow-hidden group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                                    <img v-if="service.image" :src="service.image.startsWith('http') ? service.image : `/storage/${service.image}`" class="w-full h-full object-cover" :alt="service.title" loading="lazy" />
                                    <div v-else-if="service.icon" v-html="service.icon" class="drop-shadow-sm"></div>
                                    <svg v-else class="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                            </div>
                            <div class="relative z-10 flex-grow">
                                <h3 class="text-xl font-extrabold text-slate-800 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors tracking-tight">
                                    {{ service.title }}
                                </h3>
                                <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                                    {{ service.description }}
                                </p>
                            </div>
                            <div class="mt-8 flex items-center gap-2 px-6 py-2 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                <span class="text-[9px] font-black uppercase tracking-[0.2em]">Buka Layanan</span>
                                <svg class="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </div>
                            <a v-if="service.href" :href="service.href" class="absolute inset-0 z-20" :aria-label="`Akses ${service.title}`"></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- News Section matching home.blade.php lines 374-503 -->
        <section id="news-section" class="py-16 md:py-24 bg-white dark:bg-black relative overflow-hidden border-t border-slate-100 dark:border-white/5">
            <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 reveal">
                    <div class="max-w-2xl">
                        <span class="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-4">📰 Informasi Terkini</span>
                        <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                            Berita & <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Pengumuman</span>
                        </h2>
                        <p class="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed max-w-xl font-medium">
                            Tetap ikuti perkembangan terbaru mengenai kegiatan akademik, prestasi mahasiswa, dan inovasi kampus kami.
                        </p>
                    </div>
                    <div class="mt-8 md:mt-0">
                        <Link href="/news" class="group inline-flex items-center gap-3 px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full text-slate-600 dark:text-slate-400 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-600 transition-all text-[10px] font-black uppercase tracking-widest shadow-sm">
                            Lihat Semua
                            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </Link>
                    </div>
                </div>

                <div v-if="news && news.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <article v-for="newsItem in news.slice(0, 3)" :key="newsItem.id" class="group h-full bg-white dark:bg-slate-900/50 backdrop-blur-md border border-slate-100 dark:border-white/10 rounded-[2.5rem] hover:shadow-[0_20px_60px_rgba(59,130,246,0.15)] hover:border-blue-500/50 transition-all duration-500 flex flex-col relative overflow-hidden">
                        <div class="relative h-64 overflow-hidden group/img bg-slate-100 dark:bg-slate-800">
                            <img v-if="newsItem.image" :src="newsItem.image.startsWith('http') ? newsItem.image : `/storage/${newsItem.image}`" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" :alt="newsItem.title" loading="lazy" />
                            <div v-else class="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center text-4xl">📰</div>
                            <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 dark:opacity-80 transition-opacity duration-500"></div>

                            <div class="absolute top-6 left-6">
                                <div class="px-4 py-2 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-xl flex flex-col items-center border border-white/20 dark:border-white/5">
                                    <span class="text-[14px] font-black text-blue-600 dark:text-blue-400 leading-none">{{ formatDate(newsItem.published_at).day }}</span>
                                    <span class="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter">{{ formatDate(newsItem.published_at).month }}</span>
                                </div>
                            </div>
                            <div class="absolute bottom-6 left-6">
                                <span class="px-4 py-1.5 bg-blue-600/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-xl shadow-lg border border-white/10">Berita</span>
                            </div>
                        </div>

                        <div class="p-8 flex flex-col flex-grow">
                            <h3 class="text-xl font-extrabold text-slate-800 dark:text-white mb-4 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug tracking-tight">
                                {{ newsItem.title }}
                            </h3>
                            <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 mb-8 opacity-80">
                                {{ newsItem.excerpt || newsItem.content?.replace(/<[^>]*>?/gm, '') }}
                            </p>
                            <div class="mt-auto pt-6 border-t border-slate-50 dark:border-slate-800/50 flex items-center justify-between">
                                <Link :href="`/news/${newsItem.slug}`" class="group/btn inline-flex items-center gap-3 text-blue-600 dark:text-blue-400 font-black text-[10px] uppercase tracking-[0.2em]">
                                    BACA SELENGKAPNYA
                                    <div class="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-900/30 group-hover/btn:bg-blue-600 group-hover/btn:text-white flex items-center justify-center transition-all duration-300">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <!-- Facilities Section matching home.blade.php lines 505-571 -->
        <section class="py-16 md:py-24 bg-white dark:bg-black relative overflow-hidden border-y border-slate-100 dark:border-white/5">
            <div class="w-full max-w-[1400px] mx-auto px-6 relative z-10">
                <div class="text-center mb-12 reveal">
                    <span class="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6">🏢 Fasilitas Modern</span>
                    <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                        Fasilitas <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Kampus</span>
                    </h2>
                    <p class="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-16 font-medium">
                        Mendukung proses belajar mengajar dengan fasilitas berstandar industri dan teknologi terkini.
                    </p>

                    <div v-if="facilities && facilities.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        <div v-for="(facility, fIdx) in facilities.slice(0, 6)" :key="facility.id" class="reveal" :style="`transition-delay: ${fIdx * 50}ms;`">
                            <div class="p-8 bg-white dark:bg-[#050505]/60 backdrop-blur-md border border-slate-200/60 dark:border-white/10 rounded-[2.5rem] flex items-start gap-6 group hover:shadow-[0_20px_50px_rgba(6,182,212,0.1)] hover:border-blue-200 dark:hover:border-blue-500/30 transition-all duration-500 text-left relative overflow-hidden">
                                <div class="absolute top-0 right-0 w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full -mr-12 -mt-12 transition-transform duration-700 group-hover:scale-150"></div>
                                <div class="relative z-10 shrink-0 w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 text-3xl overflow-hidden group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                                    <img v-if="facility.image" :src="facility.image.startsWith('http') ? facility.image : `/storage/${facility.image}`" class="w-full h-full object-cover" loading="lazy" />
                                    <span v-else class="text-2xl">🏢</span>
                                </div>
                                <div class="relative z-10">
                                    <h3 class="font-bold text-slate-800 dark:text-white mb-2 text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {{ facility.title }}
                                    </h3>
                                    <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 opacity-80">
                                        {{ facility.description }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="text-center mt-20 reveal">
                        <Link href="/peta-kampus" class="inline-flex items-center gap-3 px-10 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-full font-black text-xs uppercase tracking-widest hover:bg-blue-600 hover:text-white hover:border-blue-600 dark:hover:bg-blue-600 dark:hover:text-white dark:hover:border-blue-600 transition-all group shadow-sm hover:shadow-blue-500/20">
                            Lihat Semua Fasilitas
                            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>

        <!-- Lecturers Section matching home.blade.php lines 574-694 -->
        <section class="py-16 md:py-24 bg-white dark:bg-black relative overflow-hidden border-b border-slate-100 dark:border-white/5">
            <div class="w-full max-w-[1400px] mx-auto px-6 relative z-10">
                <div class="text-center mb-12 reveal">
                    <span class="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6">
                        <span class="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
                        Dosen Kami
                    </span>
                    <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                        Dosen <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Profesional</span>
                    </h2>
                    <p class="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium text-base md:text-lg">
                        Dibimbing oleh para ahli dan praktisi industri yang berdedikasi tinggi di setiap program studi.
                    </p>
                </div>

                <!-- Prodi Navigation Tabs matching Blade lines 594-607 -->
                <div class="flex flex-wrap justify-center gap-3 mb-16 reveal">
                    <button
                        @click="activeProdi = 'all'"
                        :class="activeProdi === 'all' ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'bg-white dark:bg-[#0a0a0a] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-black border border-slate-200 dark:border-white/5'"
                        class="px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-300"
                        type="button"
                    >
                        Semua Dosen
                    </button>
                    <button
                        v-for="prog in lecturerPrograms"
                        :key="prog.id"
                        @click="activeProdi = String(prog.id)"
                        :class="activeProdi === String(prog.id) ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'bg-white dark:bg-[#0a0a0a] text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-black border border-slate-200 dark:border-white/5'"
                        class="px-8 py-3 rounded-full font-black text-[10px] uppercase tracking-[0.2em] transition-all duration-300"
                        type="button"
                    >
                        {{ prog.name }}
                    </button>
                </div>

                <!-- Lecturers Grid matching partials.lecturer-card.blade.php -->
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    <template v-for="lecturer in (activeProdi === 'all' ? lecturers : lecturerPrograms.find(p => String(p.id) === activeProdi)?.lecturers || [])" :key="lecturer.id">
                        <div class="reveal group relative bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-[2.5rem] p-8 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-[0_20px_50px_rgba(37,99,235,0.08)] transition-all duration-500 text-center h-full flex flex-col items-center">
                            <div class="relative w-32 h-32 md:w-36 md:h-36 mb-6 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl group-hover:scale-105 transition-transform duration-500">
                                <img :src="lecturer.photo_url || (lecturer.photo ? (lecturer.photo.startsWith('http') ? lecturer.photo : `/storage/${lecturer.photo}`) : '/images/lecturer-placeholder.png')" class="w-full h-full object-cover" :alt="lecturer.name" loading="lazy" />
                            </div>
                            <div class="mb-4 flex-grow">
                                <h3 class="font-bold text-slate-800 dark:text-white text-base md:text-lg leading-tight mb-2 min-h-[3rem] flex items-center justify-center group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {{ lecturer.name }}
                                </h3>
                                <p class="text-[10px] font-black text-blue-500 dark:text-blue-400 uppercase tracking-widest">
                                    {{ lecturer.position || 'Dosen Pengajar' }}
                                </p>
                            </div>
                            <!-- Social/Academic Icons matching partials.lecturer-card.blade.php -->
                            <div class="flex items-center justify-center gap-3 mb-8 min-h-[2.5rem]">
                                <a v-if="lecturer.scholar_url" :href="lecturer.scholar_url" target="_blank"
                                   class="w-9 h-9 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-2 flex items-center justify-center hover:scale-110 hover:bg-blue-600 hover:text-white text-blue-600 dark:text-blue-400 transition-all shadow-sm"
                                   title="Google Scholar">
                                    <svg role="img" viewBox="0 0 24 24" fill="currentColor" class="w-full h-full"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.858 3.703c.027.301.115.73.332 1.29.187.483.437.89.75 1.22l.71 2.235h10.6l.76-2.4c.31-.33.56-.737.75-1.22.217-.56.305-.99.332-1.29L24 9.5 12 0z"/></svg>
                                </a>
                                <a v-if="lecturer.sinta_url" :href="lecturer.sinta_url" target="_blank"
                                   class="w-9 h-9 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 p-2 flex items-center justify-center hover:scale-110 hover:bg-emerald-600 hover:text-white text-emerald-600 dark:text-emerald-400 transition-all shadow-sm"
                                   title="SINTA">
                                    <svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full"><path d="M12 2L1 21h22L12 2zm0 3.45l8.15 14.1H3.85L12 5.45zM11 10v2h2v-2h-2zm0 4v4h2v-4h-2z"/></svg>
                                </a>
                                <a v-if="lecturer.scopus_url" :href="lecturer.scopus_url" target="_blank"
                                   class="w-9 h-9 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800 p-2 flex items-center justify-center hover:scale-110 hover:bg-orange-600 hover:text-white text-orange-600 dark:text-orange-400 transition-all shadow-sm"
                                   title="Scopus">
                                    <svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
                                </a>
                                <div v-if="!lecturer.scholar_url && !lecturer.sinta_url && !lecturer.scopus_url" class="flex flex-col items-center opacity-30">
                                    <div class="w-8 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mb-1"></div>
                                    <span class="text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">Akademik</span>
                                </div>
                            </div>
                            <a :href="`/dosen/${lecturer.id}`" class="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300">
                                Lihat Profil
                            </a>
                        </div>
                    </template>
                </div>
            </div>
        </section>

        <!-- Testimonials Section matching home.blade.php lines 696-824 -->
        <section class="py-16 md:py-28 bg-white dark:bg-black relative overflow-hidden">
            <div class="w-full max-w-[1400px] mx-auto px-6 relative z-10">
                <div class="text-center mb-20 reveal">
                    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6">
                        <span class="relative flex h-2 w-2">
                            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Kisah Sukses
                    </div>
                    <h2 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter">
                        Apa Kata <span class="text-blue-600">Alumni</span> Kami?
                    </h2>
                    <p class="text-slate-500 dark:text-slate-400 mx-auto max-w-xl text-lg opacity-80 leading-relaxed font-medium">
                        Testimoni asli dari lulusan yang telah meraih kesuksesan di dunia kerja.
                    </p>
                </div>

                <div v-if="testimonials && testimonials.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div v-for="testimonial in testimonials" :key="testimonial.id" class="bg-white dark:bg-[#020617]/60 backdrop-blur-xl border border-slate-200/60 dark:border-white/10 rounded-[2rem] p-10 md:p-12 flex flex-col relative group transition-all duration-500 hover:border-blue-500/20 hover:shadow-[0_20px_50px_rgba(59,130,246,0.08)]">
                        <!-- Accent Quote SVG matching Blade line 729 -->
                        <div class="absolute top-10 right-10 text-slate-100 dark:text-white/5 group-hover:text-blue-50 dark:group-hover:text-blue-900/30 transition-colors duration-500">
                            <svg width="60" height="60" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                        </div>

                        <div class="relative z-10 flex flex-col h-full justify-between">
                            <div class="flex-grow">
                                <p class="text-slate-600 dark:text-slate-400 italic leading-relaxed text-lg md:text-xl font-medium mb-12 border-l-4 border-blue-500/20 pl-6">
                                    "{{ testimonial.message || testimonial.content }}"
                                </p>
                            </div>
                            <div class="flex items-center gap-6 pt-10 border-t border-slate-100 dark:border-white/5">
                                <div class="relative shrink-0">
                                    <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20">
                                        {{ (testimonial.name || 'A').charAt(0).toUpperCase() }}
                                    </div>
                                    <!-- Online Green Pulse Badge matching Blade line 753 -->
                                    <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-md">
                                        <div class="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                                    </div>
                                </div>
                                <div class="min-w-0">
                                    <h4 class="font-black text-slate-900 dark:text-white text-lg md:text-xl leading-tight truncate">
                                        {{ testimonial.name }}
                                    </h4>
                                    <p class="text-[11px] md:text-xs text-blue-600 dark:text-blue-400 font-extrabold uppercase tracking-widest mt-1.5 flex items-center gap-2">
                                        {{ testimonial.program }}
                                        <span class="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
                                        <span class="text-slate-400">Class of {{ testimonial.graduation_year }}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Statistics Section matching home.blade.php lines 827-835 & statistics-counter.blade.php -->
        <section class="py-24 bg-white dark:bg-black relative overflow-hidden">
            <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                    <div v-for="(stat, key, sIdx) in statistics" :key="key" class="reveal" :style="`transition-delay: ${sIdx * 150}ms;`">
                        <div class="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-premium p-8 text-center border border-slate-100 dark:border-slate-800 hover-lift group relative overflow-hidden transition-all duration-500">
                            <div class="absolute -top-12 -right-12 w-24 h-24 bg-blue-500/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                            <div class="w-16 h-16 mx-auto mb-6 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-inner">
                                <svg v-if="key === 'mahasiswa'" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                                <svg v-else-if="key === 'dosen'" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-10V4m0 10V4m-4 12h.01M15 16h.01m-4-12h.01M15 4h.01"/></svg>
                                <svg v-else-if="key === 'kepuasan'" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                <svg v-else class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                            </div>
                            <div class="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-2 tracking-tighter">
                                <span>{{ counts[key] || stat.value }}</span>{{ stat.suffix }}
                            </div>
                            <div class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] pl-1">{{ stat.label }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Partners Marquee matching home.blade.php lines 837-864 -->
        <section class="py-16 bg-white dark:bg-black border-t border-slate-100 dark:border-white/5 overflow-hidden">
            <div class="w-full max-w-[1400px] mx-auto px-6">
                <div class="text-center mb-12 reveal">
                    <span class="text-[10px] font-black text-blue-400 dark:text-blue-500 uppercase tracking-[0.4em] mb-4 block">Trusted by Industry</span>
                </div>
                <div v-if="partners && partners.length > 0" class="reveal overflow-hidden relative">
                    <div class="flex animate-scroll gap-20 py-8 transition-opacity">
                        <div v-for="partner in partners" :key="partner.id" class="shrink-0 transition-all duration-500 brightness-100 dark:brightness-200 dark:grayscale">
                            <img :src="partner.logo ? (partner.logo.startsWith('http') ? partner.logo : `/storage/${partner.logo}`) : ''" class="h-8 md:h-12 w-auto object-contain" :alt="partner.name" />
                        </div>
                        <!-- Seamless Loop Duplicate matching Blade -->
                        <div v-for="partner in partners" :key="'dup-' + partner.id" class="shrink-0 transition-all duration-500 brightness-100 dark:brightness-200 dark:grayscale">
                            <img :src="partner.logo ? (partner.logo.startsWith('http') ? partner.logo : `/storage/${partner.logo}`) : ''" class="h-8 md:h-12 w-auto object-contain" :alt="partner.name" />
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Final PMB CTA Section matching home.blade.php lines 866-900 -->
        <section class="py-24 relative overflow-hidden bg-slate-950 border-t border-white/5">
            <div class="absolute inset-0">
                <div class="absolute top-0 right-0 w-[50%] h-full bg-blue-600/10 blur-[120px] rounded-full"></div>
                <div class="absolute bottom-0 left-0 w-[30%] h-full bg-indigo-600/10 blur-[100px] rounded-full"></div>
            </div>

            <div class="relative w-full max-w-[1400px] mx-auto px-6 text-center">
                <div class="reveal">
                    <h2 class="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
                        Mulailah Langkah <span class="text-blue-400">Transformasi</span> Anda
                    </h2>
                    <p class="text-slate-400 mb-12 mx-auto max-w-2xl leading-relaxed text-lg">
                        Bergabunglah dengan ekosistem pendidikan terbaik untuk mencetak karir masa depan yang gemilang.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-6 justify-center">
                        <a href="https://pmb.polka.ac.id" target="_blank" class="px-10 py-5 !bg-white dark:!bg-blue-600 !text-slate-950 dark:!text-white rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-white/10 flex items-center justify-center gap-2 group">
                            Daftar PMB Sekarang
                            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                        <Link href="/kontak" class="px-10 py-5 !bg-yellow-400 dark:!bg-yellow-500 !text-slate-950 rounded-full font-black text-sm uppercase tracking-widest hover:bg-yellow-500 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-yellow-400/20">
                            Hubungi Tim PMB
                            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
