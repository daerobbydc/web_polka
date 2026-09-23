<script setup>
import { ref, computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../../Layouts/AppLayout.vue';

const props = defineProps({
    programs: { type: Array, default: () => [] }
});

const selectedDegree = ref('ALL');

const degreeOptions = computed(() => {
    const degrees = new Set(props.programs.map(p => p.degree).filter(Boolean));
    return ['ALL', ...Array.from(degrees)];
});

const filteredPrograms = computed(() => {
    if (selectedDegree.value === 'ALL') return props.programs;
    return props.programs.filter(p => p.degree === selectedDegree.value);
});
</script>

<template>
    <AppLayout title="Program Studi - Politeknik Krakatau">
        <!-- Header Hero -->
        <section class="relative py-16 bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white px-6 text-center">
            <div class="max-w-4xl mx-auto space-y-4">
                <span class="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/20">
                    Pendidikan Vokasi Unggul
                </span>
                <h1 class="text-4xl sm:text-5xl font-black tracking-tight text-white">
                    Program Studi
                </h1>
                <p class="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
                    Pilih program studi vokasi yang selaras dengan minat dan bakat Anda untuk bersiap menghadapi tantangan industri global.
                </p>
            </div>
        </section>

        <!-- Degree Filter Tabs -->
        <section class="max-w-7xl mx-auto px-6 py-12">
            <div class="flex items-center justify-center gap-2 mb-12 flex-wrap">
                <button
                    v-for="deg in degreeOptions"
                    :key="deg"
                    @click="selectedDegree = deg"
                    class="px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all"
                    :class="selectedDegree === deg
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-500'"
                    type="button"
                >
                    {{ deg === 'ALL' ? 'Semua Jenjang' : deg }}
                </button>
            </div>

            <!-- Program Cards Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div
                    v-for="prog in filteredPrograms"
                    :key="prog.id"
                    class="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 dark:border-slate-800 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between"
                >
                    <div>
                        <div class="aspect-video bg-gradient-to-tr from-blue-900 to-indigo-900 relative overflow-hidden flex items-center justify-center p-6 text-white text-center">
                            <img
                                v-if="prog.image"
                                :src="prog.image.startsWith('http') ? prog.image : `/storage/${prog.image}`"
                                :alt="prog.name"
                                class="absolute inset-0 w-full h-full object-cover opacity-60"
                            />
                            <div class="relative z-10 space-y-1">
                                <span class="inline-block px-3 py-1 rounded-full text-xs font-black bg-blue-600/90 backdrop-blur-md">
                                    {{ prog.degree || 'Vokasi' }}
                                </span>
                                <h3 class="font-black text-xl text-white">{{ prog.name }}</h3>
                            </div>
                        </div>

                        <div class="p-6 space-y-4">
                            <div v-if="prog.accreditation" class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                <span>✓</span> Akreditasi: {{ prog.accreditation }}
                            </div>
                            <p class="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 leading-relaxed">
                                {{ prog.short_description || prog.description?.replace(/<[^>]*>?/gm, '') }}
                            </p>
                        </div>
                    </div>

                    <div class="p-6 pt-0">
                        <Link :href="`/program-studi/${prog.slug}`" class="w-full btn btn-primary py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
                            Detail Jurusan & Kurikulum
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
