<script setup>
import { computed } from 'vue';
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

const siteName = computed(() => props.settings?.app_name || 'Politeknik Krakatau');
const siteTagline = computed(() => props.settings?.app_tagline || 'Pendidikan Vokasi Unggul');
const heroTitle = computed(() => props.settings?.hero_title || 'Membangun Generasi Vokasi Kompeten & Siap Kerja');
const heroSubtitle = computed(() => props.settings?.hero_subtitle || 'Politeknik Krakatau menghadirkan kurikulum berbasis industri terkini, didukung fasilitas modern dan sinergi bersama industri terkemuka.');

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' });
};
</script>

<template>
    <AppLayout :title="`${siteName} - ${siteTagline}`">
        <!-- Hero Section -->
        <section class="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white px-6 py-20">
            <!-- Ambient Glowing Orbs -->
            <div class="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] pointer-events-none"></div>
            <div class="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none"></div>

            <div class="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <!-- Text Column -->
                <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
                    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-bold tracking-wide">
                        <span class="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                        Penerimaan Mahasiswa Baru Telah Dibuka
                    </div>

                    <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                        {{ heroTitle }}
                    </h1>

                    <p class="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        {{ heroSubtitle }}
                    </p>

                    <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                        <Link href="/program-studi" class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-center shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95">
                            Jelajahi Program Studi
                        </Link>
                        <Link href="/kontak" class="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold text-center backdrop-blur-md transition-all hover:scale-105 active:scale-95">
                            Konsultasi Pendaftaran
                        </Link>
                    </div>
                </div>

                <!-- Mascot & Visual Column -->
                <div class="lg:col-span-5 flex justify-center relative">
                    <div class="relative w-72 sm:w-96 aspect-square flex items-center justify-center">
                        <div class="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/30 to-indigo-600/30 animate-pulse-glow"></div>
                        <img
                            src="/images/mascot.png"
                            alt="Maskot Polka"
                            class="relative z-10 w-full h-full object-contain animate-float drop-shadow-2xl"
                            loading="eager"
                            onerror="this.style.display='none'"
                        />
                    </div>
                </div>
            </div>
        </section>

        <!-- Stats Section -->
        <section v-if="statistics && Object.keys(statistics).length > 0" class="relative z-20 -mt-10 max-w-7xl mx-auto px-6">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <div v-for="(stat, key) in statistics" :key="key" class="text-center p-4">
                    <div class="text-3xl sm:text-4xl lg:text-5xl font-black text-blue-600 dark:text-blue-400 tracking-tight">
                        {{ stat.value }}<span class="text-amber-500 text-2xl sm:text-3xl">{{ stat.suffix }}</span>
                    </div>
                    <p class="text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                        {{ stat.label }}
                    </p>
                </div>
            </div>
        </section>

        <!-- Featured Programs Section -->
        <section class="py-20 max-w-7xl mx-auto px-6">
            <div class="text-center max-w-2xl mx-auto mb-14">
                <span class="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">Pendidikan Vokasi Terakreditasi</span>
                <h2 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mt-2">
                    Program Studi Unggulan
                </h2>
                <p class="text-slate-600 dark:text-slate-400 text-sm mt-3 leading-relaxed">
                    Dirancang bersama para pakar industri guna menghasilkan tenaga kerja profesional yang tersertifikasi dan berdaya saing global.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div
                    v-for="prog in (lecturerPrograms.length > 0 ? lecturerPrograms.slice(0, 6) : [])"
                    :key="prog.id"
                    class="group bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl border border-slate-200/80 dark:border-slate-800 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between"
                >
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <span class="px-3 py-1 rounded-xl text-xs font-black bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
                                {{ prog.degree || 'Vokasi' }}
                            </span>
                            <span v-if="prog.accreditation" class="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                Akreditasi {{ prog.accreditation }}
                            </span>
                        </div>

                        <h3 class="text-xl font-black text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                            {{ prog.name }}
                        </h3>

                        <p class="text-slate-500 dark:text-slate-400 text-sm line-clamp-3 leading-relaxed">
                            {{ prog.short_description || prog.description }}
                        </p>
                    </div>

                    <div class="pt-6 border-t border-slate-100 dark:border-slate-800/80 mt-6">
                        <Link :href="`/program-studi/${prog.slug}`" class="inline-flex items-center gap-2 text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700">
                            Lihat Profil Jurusan
                            <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>

            <div class="text-center mt-12">
                <Link href="/program-studi" class="btn btn-primary px-8 py-3.5 rounded-xl font-bold">
                    Lihat Semua Program Studi
                </Link>
            </div>
        </section>

        <!-- Latest News Section -->
        <section v-if="news && news.length > 0" class="py-20 bg-slate-100/60 dark:bg-slate-950/60 border-y border-slate-200/60 dark:border-slate-800/60">
            <div class="max-w-7xl mx-auto px-6">
                <div class="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
                    <div>
                        <span class="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">Kilas Berita</span>
                        <h2 class="text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
                            Kabar Terkini Kampus
                        </h2>
                    </div>
                    <Link href="/news" class="btn bg-white dark:bg-slate-800 hover:bg-slate-50 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-2.5 text-sm font-bold shadow-sm">
                        Arsip Berita &rarr;
                    </Link>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <article
                        v-for="item in news.slice(0, 3)"
                        :key="item.id"
                        class="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 dark:border-slate-800 transition-all duration-300 hover:-translate-y-2 flex flex-col"
                    >
                        <div class="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                            <img
                                :src="item.image ? (item.image.startsWith('http') ? item.image : `/storage/${item.image}`) : '/images/news-placeholder.jpg'"
                                :alt="item.title"
                                class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                loading="lazy"
                            />
                            <span v-if="item.category" class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-blue-600/90 text-white backdrop-blur-md">
                                {{ item.category }}
                            </span>
                        </div>

                        <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                                <time class="text-xs font-semibold text-slate-400">{{ formatDate(item.published_at) }}</time>
                                <h3 class="text-lg font-black text-slate-900 dark:text-white mt-1 leading-snug line-clamp-2 hover:text-blue-600 transition-colors">
                                    <Link :href="`/news/${item.slug}`">{{ item.title }}</Link>
                                </h3>
                                <p class="text-slate-500 dark:text-slate-400 text-xs sm:text-sm line-clamp-2 mt-2 leading-relaxed">
                                    {{ item.excerpt || item.content?.replace(/<[^>]*>?/gm, '') }}
                                </p>
                            </div>

                            <Link :href="`/news/${item.slug}`" class="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
                                Baca Selengkapnya &rarr;
                            </Link>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <!-- Industrial Partners -->
        <section v-if="partners && partners.length > 0" class="py-16 max-w-7xl mx-auto px-6 text-center">
            <h3 class="text-xs font-black uppercase tracking-widest text-slate-400 mb-8">
                Bermitra dengan Industri Skala Nasional & Multinasional
            </h3>
            <div class="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-80">
                <div v-for="partner in partners" :key="partner.id" class="p-3">
                    <img
                        :src="partner.logo ? (partner.logo.startsWith('http') ? partner.logo : `/storage/${partner.logo}`) : '/images/partner-placeholder.png'"
                        :alt="partner.name"
                        class="h-10 sm:h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all hover:scale-110"
                        :title="partner.name"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-20 px-6">
            <div class="max-w-7xl mx-auto rounded-[2.5rem] bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 p-10 sm:p-16 text-white text-center shadow-2xl relative overflow-hidden">
                <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"></div>

                <div class="relative z-10 max-w-2xl mx-auto space-y-6">
                    <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                        Siap Memulai Langkah Menuju Karir Gemilang?
                    </h2>
                    <p class="text-blue-100 text-sm sm:text-base leading-relaxed">
                        Bergabunglah bersama ribuan mahasiswa dan alumni Politeknik Krakatau yang telah sukses berkontribusi di berbagai sektor industri.
                    </p>
                    <div class="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                        <Link href="/kontak" class="px-8 py-4 rounded-2xl bg-white text-blue-900 font-extrabold hover:bg-blue-50 shadow-xl transition-all hover:scale-105 active:scale-95">
                            Daftar Sekarang
                        </Link>
                        <Link href="/download-center" class="px-8 py-4 rounded-2xl bg-blue-900/60 border border-white/20 text-white font-bold hover:bg-blue-900/80 transition-all">
                            Unduh Brosur & Panduan
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
