<script setup>
import { computed } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    testimonials: { type: Array, default: () => [] }
});

const page = usePage();
const settings = computed(() => page.props.settings || {});
</script>

<template>
    <AppLayout title="Testimoni Alumni - Politeknik Krakatau">
        <!-- Header Section matching testimonials.blade.php lines 6-24 -->
        <section class="relative py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 overflow-hidden">
            <div class="absolute inset-0 overflow-hidden pointer-events-none">
                <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
            </div>

            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="text-center">
                    <span class="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4">
                        💬 Cerita Sukses
                    </span>
                    <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">Testimoni Alumni</h1>
                    <p class="text-blue-100 text-lg max-w-2xl mx-auto">
                        Kisah inspiratif alumni yang telah sukses berkarir di berbagai bidang industri
                    </p>
                </div>
            </div>
        </section>

        <!-- Testimonials Grid matching testimonials.blade.php lines 26-69 -->
        <section class="py-16 bg-gray-50 dark:bg-black">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div v-if="testimonials && testimonials.length > 0" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div
                        v-for="testimonial in testimonials"
                        :key="testimonial.id"
                        class="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-8 relative border border-slate-100 dark:border-slate-800"
                    >
                        <!-- Quote Icon matching Blade line 34 -->
                        <div class="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
                            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                            </svg>
                        </div>

                        <!-- Content -->
                        <div class="mb-6 pt-2">
                            <p class="text-gray-700 dark:text-slate-300 italic leading-relaxed">
                                "{{ testimonial.message || testimonial.content }}"
                            </p>
                        </div>

                        <!-- Profile -->
                        <div class="flex items-center gap-4">
                            <div class="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shrink-0">
                                {{ (testimonial.name || 'A').charAt(0).toUpperCase() }}
                            </div>
                            <div>
                                <h4 class="font-bold text-gray-900 dark:text-white">{{ testimonial.name }}</h4>
                                <p class="text-sm text-blue-600 dark:text-blue-400 font-medium">{{ testimonial.program }}</p>
                                <p v-if="testimonial.graduation_year" class="text-xs text-gray-500 dark:text-slate-400">Lulusan {{ testimonial.graduation_year }}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div v-else class="text-center py-16">
                    <div class="text-6xl mb-4">🎓</div>
                    <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">Belum Ada Testimoni</h3>
                    <p class="text-gray-600 dark:text-slate-400">Testimoni alumni akan segera ditambahkan.</p>
                </div>
            </div>
        </section>

        <!-- Stats Section matching testimonials.blade.php lines 71-93 -->
        <section class="py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div class="text-4xl md:text-5xl font-bold text-white mb-2">{{ settings.stat_alumni || '5000' }}+</div>
                        <div class="text-blue-200">Alumni Sukses</div>
                    </div>
                    <div>
                        <div class="text-4xl md:text-5xl font-bold text-white mb-2">{{ settings.stat_kepuasan || '95' }}%</div>
                        <div class="text-blue-200">Terserap Kerja</div>
                    </div>
                    <div>
                        <div class="text-4xl md:text-5xl font-bold text-white mb-2">{{ settings.stat_mitra || '100' }}+</div>
                        <div class="text-blue-200">Mitra Industri</div>
                    </div>
                    <div>
                        <div class="text-4xl md:text-5xl font-bold text-white mb-2">{{ settings.stat_tahun || '25' }}+</div>
                        <div class="text-blue-200">Tahun Berdiri</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section matching testimonials.blade.php lines 95-107 -->
        <section class="py-16 bg-white dark:bg-slate-950">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">Jadilah Bagian dari Kesuksesan</h2>
                <p class="text-gray-600 dark:text-slate-400 mb-8">Mulai perjalanan akademik Anda bersama Politeknik Krakatau</p>
                <Link href="/program-studi" class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300">
                    Lihat Program Studi
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                </Link>
            </div>
        </section>
    </AppLayout>
</template>
