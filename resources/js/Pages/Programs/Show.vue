<script setup>
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../Layouts/AppLayout.vue';

const props = defineProps({
    program: { type: Object, required: true }
});
</script>

<template>
    <AppLayout :title="`${program.name} - Politeknik Krakatau`">
        <!-- Header -->
        <section class="relative py-16 bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white px-6">
            <div class="max-w-5xl mx-auto space-y-6">
                <!-- Breadcrumbs -->
                <nav class="flex items-center gap-2 text-xs text-blue-300/80 font-semibold">
                    <Link href="/" class="hover:text-white">Beranda</Link>
                    <span>/</span>
                    <Link href="/program-studi" class="hover:text-white">Program Studi</Link>
                    <span>/</span>
                    <span class="text-white">{{ program.name }}</span>
                </nav>

                <div class="flex items-center gap-2">
                    <span class="px-3 py-1 rounded-full text-xs font-black bg-blue-600 text-white">
                        {{ program.degree || 'Vokasi' }}
                    </span>
                    <span v-if="program.accreditation" class="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                        Akreditasi {{ program.accreditation }}
                    </span>
                </div>

                <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
                    {{ program.name }}
                </h1>
            </div>
        </section>

        <!-- Main Content -->
        <section class="max-w-5xl mx-auto px-6 py-12 space-y-12">
            <!-- Overview & Description -->
            <div class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                <h2 class="text-2xl font-black text-slate-900 dark:text-white">Profil & Deskripsi Jurusan</h2>
                <div class="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed" v-html="program.description"></div>
            </div>

            <!-- Career Prospects -->
            <div v-if="program.career_prospects" class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                <h2 class="text-2xl font-black text-slate-900 dark:text-white">Peluang & Prospek Karir</h2>
                <div class="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed" v-html="program.career_prospects"></div>
            </div>

            <!-- Curriculum / Kurikulum -->
            <div v-if="program.curriculum" class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                <h2 class="text-2xl font-black text-slate-900 dark:text-white">Kurikulum & Pembelajaran</h2>
                <div class="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed" v-html="program.curriculum"></div>
            </div>

            <!-- Lecturers / Tenaga Pengajar -->
            <div v-if="program.lecturers && program.lecturers.length > 0" class="space-y-6">
                <h2 class="text-2xl font-black text-slate-900 dark:text-white">Dosen & Pengajar</h2>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                    <div v-for="lecturer in program.lecturers" :key="lecturer.id" class="bg-white dark:bg-slate-900 rounded-2xl p-4 text-center border border-slate-200/80 dark:border-slate-800">
                        <div class="w-20 h-20 mx-auto rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800 mb-3">
                            <img
                                :src="lecturer.photo ? (lecturer.photo.startsWith('http') ? lecturer.photo : `/storage/${lecturer.photo}`) : '/images/lecturer-placeholder.png'"
                                :alt="lecturer.name"
                                class="w-full h-full object-cover"
                            />
                        </div>
                        <h4 class="font-bold text-sm text-slate-900 dark:text-white line-clamp-2">{{ lecturer.name }}</h4>
                        <p class="text-xs text-slate-400 mt-1">{{ lecturer.title || lecturer.expertise }}</p>
                    </div>
                </div>
            </div>

            <!-- CTA Box -->
            <div class="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white text-center space-y-4 shadow-xl">
                <h3 class="text-2xl font-black">Tertarik Menjadi Mahasiswa {{ program.name }}?</h3>
                <p class="text-blue-100 text-sm max-w-xl mx-auto">Konsultasikan pendaftaran atau mulai proses pendaftaran mahasiswa baru hari ini.</p>
                <div class="pt-2 flex justify-center gap-4">
                    <Link href="/kontak" class="px-6 py-3 rounded-xl bg-white text-blue-900 font-bold hover:bg-blue-50">
                        Daftar / Konsultasi
                    </Link>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
