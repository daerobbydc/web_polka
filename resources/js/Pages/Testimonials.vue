<script setup>
import { Head } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

defineProps({
    testimonials: { type: Array, default: () => [] }
});
</script>

<template>
    <AppLayout title="Testimoni Alumni - Politeknik Krakatau">
        <section class="relative py-16 bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white px-6 text-center">
            <div class="max-w-4xl mx-auto space-y-4">
                <span class="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/20">
                    Kisah Sukses Alumni
                </span>
                <h1 class="text-4xl sm:text-5xl font-black tracking-tight text-white">
                    Testimoni Alumni
                </h1>
                <p class="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
                    Pengalaman nyata lulusan Politeknik Krakatau yang telah sukses meniti karir di dunia industri dan bisnis.
                </p>
            </div>
        </section>

        <section class="max-w-7xl mx-auto px-6 py-16">
            <div v-if="testimonials.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div
                    v-for="item in testimonials"
                    :key="item.id"
                    class="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-6"
                >
                    <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed italic">
                        "{{ item.content || item.testimonial }}"
                    </p>

                    <div class="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                        <div class="w-12 h-12 rounded-full overflow-hidden bg-blue-100 dark:bg-blue-950 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                            <img v-if="item.photo" :src="item.photo.startsWith('http') ? item.photo : `/storage/${item.photo}`" :alt="item.name" class="w-full h-full object-cover" />
                            <span v-else>{{ item.name?.charAt(0) || 'A' }}</span>
                        </div>
                        <div>
                            <h4 class="font-bold text-sm text-slate-900 dark:text-white">{{ item.name }}</h4>
                            <p class="text-xs text-slate-400">{{ item.position || item.job_title }} {{ item.company ? `di ${item.company}` : '' }}</p>
                            <p v-if="item.graduation_year" class="text-[11px] text-blue-500 font-semibold">Angkatan {{ item.graduation_year }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else class="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                <p class="text-slate-400 text-sm">Belum ada testimoni alumni yang ditampilkan.</p>
            </div>
        </section>
    </AppLayout>
</template>
