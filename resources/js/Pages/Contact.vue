<script setup>
import { ref } from 'vue';
import { Head } from '@inertiajs/vue3';
import axios from 'axios';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    contactInfos: { type: Array, default: () => [] }
});

const form = ref({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    subject: 'admission',
    message: ''
});

const isSubmitting = ref(false);
const successMessage = ref('');
const errors = ref({});

const submitForm = async () => {
    isSubmitting.value = true;
    errors.value = {};
    successMessage.value = '';

    try {
        await axios.post('/api/contacts', form.value);
        successMessage.value = 'Terima kasih! Pesan Anda telah berhasil terkirim. Tim kami akan segera menghubungi Anda.';
        form.value = {
            first_name: '',
            last_name: '',
            email: '',
            phone: '',
            subject: 'admission',
            message: ''
        };
    } catch (err) {
        if (err.response?.status === 422) {
            errors.value = err.response.data.errors || {};
        } else {
            errors.value = { general: ['Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.'] };
        }
    } finally {
        isSubmitting.value = false;
    }
};
</script>

<template>
    <AppLayout title="Kontak Kami - Politeknik Krakatau">
        <!-- Header -->
        <section class="relative py-16 bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white px-6 text-center">
            <div class="max-w-4xl mx-auto space-y-4">
                <span class="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/20">
                    Layanan Bantuan & Informasi
                </span>
                <h1 class="text-4xl sm:text-5xl font-black tracking-tight text-white">
                    Hubungi Kami
                </h1>
                <p class="text-slate-300 text-base max-w-2xl mx-auto leading-relaxed">
                    Punya pertanyaan seputar perkuliahan, pendaftaran, atau kerjasama industri? Kami siap melayani Anda.
                </p>
            </div>
        </section>

        <section class="max-w-7xl mx-auto px-6 py-16">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <!-- Contact Info Column -->
                <div class="lg:col-span-5 space-y-6">
                    <h2 class="text-2xl font-black text-slate-900 dark:text-white">Informasi Kontak Kampus</h2>
                    <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        Anda dapat mengunjungi kampus kami atau menghubungi kanal resmi di bawah ini pada jam operasional: Senin - Jumat (08.00 - 16.00 WIB).
                    </p>

                    <div class="space-y-4 pt-2">
                        <div v-for="info in contactInfos" :key="info.id" class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-start gap-4">
                            <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 class="font-bold text-xs uppercase tracking-wider text-slate-400">{{ info.label || info.type }}</h3>
                                <p class="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-1">{{ info.value }}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Contact Form Column -->
                <div class="lg:col-span-7 bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl">
                    <h2 class="text-2xl font-black text-slate-900 dark:text-white mb-2">Kirim Pesan</h2>
                    <p class="text-sm text-slate-500 dark:text-slate-400 mb-8">Isi formulir di bawah ini dan kami akan membalas via email secepatnya.</p>

                    <div v-if="successMessage" class="p-4 mb-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm font-medium">
                        ✓ {{ successMessage }}
                    </div>

                    <form @submit.prevent="submitForm" class="space-y-5">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Nama Depan *</label>
                                <input v-model="form.first_name" type="text" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm outline-none focus:ring-2 focus:ring-blue-500" required />
                                <span v-if="errors.first_name" class="text-xs text-rose-500 mt-1 block">{{ errors.first_name[0] }}</span>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Nama Belakang *</label>
                                <input v-model="form.last_name" type="text" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm outline-none focus:ring-2 focus:ring-blue-500" required />
                                <span v-if="errors.last_name" class="text-xs text-rose-500 mt-1 block">{{ errors.last_name[0] }}</span>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Email *</label>
                                <input v-model="form.email" type="email" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm outline-none focus:ring-2 focus:ring-blue-500" required />
                                <span v-if="errors.email" class="text-xs text-rose-500 mt-1 block">{{ errors.email[0] }}</span>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">No. Telepon / WhatsApp</label>
                                <input v-model="form.phone" type="tel" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Subjek Pesan *</label>
                            <select v-model="form.subject" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="admission">Pendaftaran Mahasiswa Baru</option>
                                <option value="academic">Informasi Akademik & Perkuliahan</option>
                                <option value="technical">Bantuan Teknis</option>
                                <option value="complaint">Keluhan / Saran</option>
                                <option value="other">Lainnya</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Pesan Anda *</label>
                            <textarea v-model="form.message" rows="5" class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm outline-none focus:ring-2 focus:ring-blue-500" placeholder="Tuliskan pertanyaan atau kebutuhan Anda secara jelas..." required></textarea>
                            <span v-if="errors.message" class="text-xs text-rose-500 mt-1 block">{{ errors.message[0] }}</span>
                        </div>

                        <button type="submit" :disabled="isSubmitting" class="w-full btn btn-primary py-3.5 rounded-xl font-bold text-center">
                            {{ isSubmitting ? 'Mengirim Pesan...' : 'Kirim Pesan Sekarang' }}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
