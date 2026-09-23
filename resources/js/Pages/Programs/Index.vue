<script setup>
import { ref, computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../Layouts/AppLayout.vue';

const props = defineProps({
    programs: { type: Array, default: () => [] }
});

const activeSlug = ref(props.programs.length > 0 ? props.programs[0].slug : '');

// Modal state for activities gallery
const modalOpen = ref(false);
const modalUrl = ref('');
const modalType = ref('');

const openModal = (url, type) => {
    modalUrl.value = url;
    modalType.value = type;
    modalOpen.value = true;
};

const closeModal = () => {
    modalOpen.value = false;
    modalUrl.value = '';
    modalType.value = '';
};
</script>

<template>
    <AppLayout title="Program Studi - Politeknik Krakatau">
        <!-- Header Section matching programs/index.blade.php lines 6-30 -->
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
                                    <span class="text-white font-medium">Program Studi</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="text-center mt-12 reveal">
                    <span class="inline-flex items-center px-4 py-1.5 bg-white/10 backdrop-blur-md text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 mb-6">🎓 Pendidikan Vokasi</span>
                    <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">Program Studi</h1>
                    <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Temukan jalur akademik terbaik untuk masa depan karir profesional Anda melalui kurikulum berbasis industri.
                    </p>
                </div>
            </div>
        </section>

        <!-- Programs Explorer Section matching livewire/program-explorer.blade.php -->
        <section class="py-24 bg-slate-50 dark:bg-black relative overflow-hidden min-h-[800px]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div v-if="programs && programs.length > 0">
                    <!-- Modern Tab Navigation matching Blade lines 55-69 -->
                    <div class="mb-20 flex flex-wrap justify-center items-center gap-3 reveal">
                        <button
                            v-for="program in programs"
                            :key="program.id"
                            @click="activeSlug = program.slug"
                            class="group relative px-8 py-4 rounded-2xl text-xs font-black transition-all duration-500 cursor-pointer"
                            :class="activeSlug === program.slug ? 'text-white' : 'text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:bg-white hover:border-blue-200'"
                            type="button"
                        >
                            <div
                                class="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl transition-all duration-500 shadow-xl shadow-blue-600/30 pointer-events-none"
                                :class="activeSlug === program.slug ? 'opacity-100 scale-100' : 'scale-90 opacity-0'"
                            ></div>
                            <span class="relative z-10 uppercase tracking-[0.2em]">{{ program.name }}</span>
                        </button>
                    </div>

                    <!-- Active Tab Panel -->
                    <div v-for="program in programs" :key="program.id">
                        <div v-show="activeSlug === program.slug" class="program-panel transition-all duration-500">
                            <div class="flex flex-col lg:flex-row items-start gap-12 xl:gap-20">
                                <!-- Visual Side (Left) -->
                                <div class="w-full lg:w-[25%] md:flex md:justify-center lg:block">
                                    <div class="relative group max-w-sm">
                                        <div class="relative z-10 rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-2xl shadow-blue-900/10 border-8 border-white dark:border-slate-800">
                                            <img
                                                v-if="program.image"
                                                :src="program.image.startsWith('http') ? program.image : `/storage/${program.image}`"
                                                :alt="program.name"
                                                class="w-full h-full object-cover"
                                            />
                                            <div v-else class="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center">
                                                <span class="text-6xl opacity-20">🎓</span>
                                            </div>
                                        </div>
                                        <!-- Year Badge -->
                                        <div class="absolute -bottom-6 -right-4 z-20 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-xl ring-4 ring-white dark:ring-slate-900">
                                            <div class="font-black text-2xl leading-none">
                                                {{ program.duration_years || '3' }}
                                                <span class="text-[10px] uppercase tracking-tighter opacity-80 pl-1">Thn</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Content Side (Right) -->
                                <div class="w-full lg:w-[75%]">
                                    <div class="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
                                        <div class="flex-1">
                                            <div class="inline-flex items-center gap-3 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 rounded-full border border-blue-100 dark:border-blue-800 mb-6">
                                                <span class="text-blue-600 dark:text-blue-400 font-black uppercase tracking-[0.2em] text-[9px]">{{ program.degree }}</span>
                                            </div>
                                            <h3 class="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
                                                {{ program.name }}
                                            </h3>
                                            <div class="text-slate-500 dark:text-slate-400 text-base leading-relaxed max-w-3xl font-medium" v-html="program.description"></div>
                                        </div>
                                    </div>

                                    <!-- Premium Lecturer Cards matching Blade lines 119-158 -->
                                    <div v-if="program.lecturers && program.lecturers.length > 0" class="mb-16">
                                        <h4 class="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mb-10 flex items-center gap-4">
                                            <span class="w-12 h-0.5 bg-blue-600/30 rounded-full"></span>
                                            Dosen Pengajar
                                        </h4>
                                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div
                                                v-for="lecturer in program.lecturers"
                                                :key="lecturer.id"
                                                class="group/lecturer bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 flex items-center gap-8 border border-slate-100 dark:border-slate-800 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_60px_rgba(37,99,235,0.15)]"
                                            >
                                                <div class="absolute -top-12 -right-12 w-32 h-32 bg-blue-50 dark:bg-blue-900/20 rounded-full group-hover/lecturer:scale-125 transition-transform duration-700"></div>

                                                <div class="relative shrink-0">
                                                    <div class="w-28 h-28 rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-800 group-hover/lecturer:border-blue-100 transition-all p-1.5 bg-slate-100 dark:bg-slate-800 shadow-inner">
                                                        <img
                                                            :src="lecturer.photo_url || (lecturer.photo ? (lecturer.photo.startsWith('http') ? lecturer.photo : `/storage/${lecturer.photo}`) : '/images/lecturer-placeholder.png')"
                                                            :alt="lecturer.name"
                                                            class="w-full h-full rounded-full object-cover bg-white"
                                                            loading="lazy"
                                                        />
                                                    </div>
                                                    <div class="absolute bottom-2 right-2 w-6 h-6 bg-blue-500 border-4 border-white dark:border-slate-900 rounded-full z-10 shadow-lg group-hover/lecturer:scale-110 transition-transform"></div>
                                                </div>

                                                <div class="flex-1 min-w-0 relative z-10">
                                                    <h5 class="text-xl font-black text-slate-900 dark:text-white truncate leading-tight mb-1 group-hover/lecturer:text-blue-600 transition-colors">
                                                        {{ lecturer.name }}
                                                    </h5>
                                                    <p class="text-xs text-slate-400 font-black uppercase tracking-widest mb-5">
                                                        {{ lecturer.position || 'Lektor' }}
                                                    </p>

                                                    <div class="inline-flex items-center px-4 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-100 dark:border-blue-800 mb-6 max-w-full overflow-hidden">
                                                        <p class="text-[10px] text-blue-600 dark:text-blue-400 font-black truncate">
                                                            {{ lecturer.education || 'S2 Informatika | S1 Komputer' }}
                                                        </p>
                                                    </div>

                                                    <div class="flex gap-3">
                                                        <a
                                                            v-if="lecturer.email"
                                                            :href="`mailto:${lecturer.email}`"
                                                            class="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                                                        >
                                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                                            </svg>
                                                        </a>
                                                        <Link
                                                            :href="`/dosen/${lecturer.id}`"
                                                            class="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                                                            title="Lihat Profil"
                                                        >
                                                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                            </svg>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Program Activities Gallery matching Blade lines 160-192 -->
                                    <div v-if="program.galleries && program.galleries.length > 0" class="mb-20">
                                        <h4 class="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mb-10 flex items-center gap-4">
                                            <span class="w-12 h-0.5 bg-indigo-600/30 rounded-full"></span>
                                            Galeri Kegiatan {{ program.name }}
                                        </h4>
                                        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                            <div
                                                v-for="(gallery, gIdx) in program.galleries"
                                                :key="gallery.id"
                                                @click="openModal(gallery.file_url || `/storage/${gallery.file}`, gallery.type)"
                                                class="group relative overflow-hidden rounded-[1.5rem] cursor-pointer hover:shadow-2xl transition-all duration-500"
                                                :class="gIdx % 3 === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-square'"
                                            >
                                                <img
                                                    v-if="gallery.type === 'image'"
                                                    :src="gallery.file_url || (gallery.file?.startsWith('http') ? gallery.file : `/storage/${gallery.file}`)"
                                                    :alt="gallery.title"
                                                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                    loading="lazy"
                                                />
                                                <div v-else class="w-full h-full bg-slate-900 relative">
                                                    <video :src="gallery.file_url || `/storage/${gallery.file}`" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"></video>
                                                    <div class="absolute inset-0 flex items-center justify-center">
                                                        <div class="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-125 transition-transform">
                                                            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="absolute inset-0 bg-gradient-to-t from-blue-600/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                                                    <span class="text-[10px] font-black text-white uppercase tracking-widest">{{ gallery.title || 'Dokumentasi Prodi' }}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- Secondary Details (Curriculum & Prospects) matching Blade lines 194-215 -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-12 border-t border-slate-100 dark:border-slate-800">
                                        <div class="space-y-4">
                                            <h4 class="text-slate-900 dark:text-white text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3">
                                                <span class="w-2 h-2 rounded-full bg-blue-600"></span>
                                                Materi Unggulan
                                            </h4>
                                            <div class="text-slate-500 dark:text-slate-400 text-sm leading-relaxed prose prose-slate dark:prose-invert max-w-none" v-html="program.curriculum"></div>
                                        </div>
                                        <div class="space-y-4">
                                            <h4 class="text-slate-900 dark:text-white text-xs font-black uppercase tracking-[0.2em] flex items-center gap-3">
                                                <span class="w-2 h-2 rounded-full bg-indigo-600"></span>
                                                Prospek Karir
                                            </h4>
                                            <div class="text-slate-500 dark:text-slate-400 text-sm leading-relaxed prose prose-slate dark:prose-invert max-w-none" v-html="program.career_prospects"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Empty State matching Blade lines 246-252 -->
                <div v-else class="text-center py-32 bg-slate-50 dark:bg-slate-900 rounded-[4rem] border border-slate-100 dark:border-slate-800 reveal">
                    <div class="text-9xl mb-8 opacity-20">📚</div>
                    <h3 class="text-3xl font-bold text-slate-900 dark:text-white mb-4">Belum Ada Program Studi</h3>
                    <p class="text-slate-500 dark:text-slate-400 max-w-sm mx-auto">Informasi program studi sedang kami siapkan.</p>
                </div>
            </div>
        </section>

        <!-- Gallery Modal Lightbox matching Blade lines 221-245 -->
        <div v-if="modalOpen" class="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div class="absolute inset-0 bg-slate-900/90 backdrop-blur-xl" @click="closeModal"></div>
            <div class="relative z-10 max-w-5xl w-full h-[80vh] flex items-center justify-center bg-transparent rounded-[2rem] overflow-hidden group">
                <img v-if="modalType === 'image'" :src="modalUrl" class="w-full h-full object-contain" />
                <video v-else-if="modalType === 'video'" :src="modalUrl" controls autoplay class="w-full h-full object-contain"></video>
                <button @click="closeModal" class="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-red-600 transition-all z-20 cursor-pointer" type="button">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
        </div>
    </AppLayout>
</template>
