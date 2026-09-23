<script setup>
import { ref, computed } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import axios from 'axios';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    contactInfos: { type: Array, default: () => [] }
});

const page = usePage();
const settings = computed(() => page.props.settings || {});

const form = ref({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
});

const isSubmitting = ref(false);
const success = ref(false);
const errors = ref({});

const submitForm = async () => {
    isSubmitting.value = true;
    errors.value = {};

    try {
        await axios.post('/api/contacts', {
            first_name: form.value.firstName,
            last_name: form.value.lastName,
            email: form.value.email,
            phone: form.value.phone,
            subject: form.value.subject,
            message: form.value.message
        });
        success.value = true;
        form.value = {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            subject: '',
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
        <!-- Header Section matching contact.blade.php lines 6-30 -->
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
                                    <span class="text-white font-medium">Kontak Kami</span>
                                </div>
                            </li>
                        </ol>
                    </nav>
                </div>

                <div class="text-center mt-12 reveal">
                    <span class="inline-flex items-center px-4 py-1.5 bg-white/10 backdrop-blur-md text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20 mb-6">📞 Hubungi Kami</span>
                    <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">Kontak Kami</h1>
                    <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Kami siap membantu Anda. Hubungi kami melalui berbagai kanal yang tersedia di bawah ini.
                    </p>
                </div>
            </div>
        </section>

        <!-- Contact Info & Form matching contact.blade.php lines 32-94 -->
        <section class="py-12 md:py-16 bg-slate-50 dark:bg-black">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    <!-- Contact Information -->
                    <div class="reveal">
                        <h2 class="text-2xl font-bold text-slate-800 dark:text-white mb-6">Informasi Kontak</h2>

                        <div class="space-y-4">
                            <div v-for="contact in contactInfos" :key="contact.id" class="card-modern p-5 flex items-start gap-4 group bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                                <div class="icon-box icon-box-sm shrink-0 w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:rotate-6 transition-transform">
                                    <svg v-if="contact.type === 'phone'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                                    </svg>
                                    <svg v-else-if="contact.type === 'email'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                    </svg>
                                    <svg v-else-if="contact.type === 'address'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    </svg>
                                    <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    </svg>
                                </div>
                                <div>
                                    <h3 class="font-semibold text-slate-900 dark:text-white capitalize">{{ contact.type }}</h3>
                                    <p class="text-slate-600 dark:text-slate-400 mt-1 text-sm">{{ contact.value }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Social Media matching Blade lines 66-86 -->
                        <div class="mt-8">
                            <h3 class="font-semibold text-slate-900 dark:text-white mb-4">Ikuti Kami</h3>
                            <div class="flex gap-3">
                                <a v-if="settings.social_facebook" :href="settings.social_facebook" target="_blank" rel="noopener" class="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 hover:-translate-y-1 transition-all" aria-label="Facebook">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                </a>
                                <a v-if="settings.social_instagram" :href="settings.social_instagram" target="_blank" rel="noopener" class="w-12 h-12 bg-pink-600 text-white rounded-xl flex items-center justify-center hover:bg-pink-700 hover:-translate-y-1 transition-all" aria-label="Instagram">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg>
                                </a>
                                <a v-if="settings.social_twitter" :href="settings.social_twitter" target="_blank" rel="noopener" class="w-12 h-12 bg-sky-500 text-white rounded-xl flex items-center justify-center hover:bg-sky-600 hover:-translate-y-1 transition-all" aria-label="Twitter">
                                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    <!-- Contact Form matching livewire/contact-form.blade.php -->
                    <div class="reveal" style="transition-delay: 100ms;">
                        <h2 class="text-2xl font-bold text-slate-800 dark:text-white mb-6">Kirim Pesan</h2>
                        <div class="card-modern p-6 md:p-8 relative overflow-hidden bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                            <div v-if="success" class="text-center py-8 animate-fadeIn">
                                <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                                    </svg>
                                </div>
                                <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Terima Kasih!</h3>
                                <p class="text-slate-600 dark:text-slate-400 mb-6">Pesan Anda telah berhasil dikirim. Kami akan segera menghubungi Anda kembali.</p>
                                <button @click="success = false" class="btn btn-primary btn-sm px-6 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold" type="button">
                                    Kirim Pesan Lain
                                </button>
                            </div>

                            <form v-else @submit.prevent="submitForm" class="space-y-4">
                                <div class="grid md:grid-cols-2 gap-4">
                                    <div class="form-group">
                                        <label class="form-label block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nama Depan</label>
                                        <input
                                            v-model="form.firstName"
                                            type="text"
                                            class="form-input w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                            :class="{ 'border-red-500': errors.first_name || errors.firstName }"
                                            placeholder="John"
                                            required
                                        />
                                        <span v-if="errors.first_name || errors.firstName" class="text-xs text-red-500 mt-1 block">
                                            {{ (errors.first_name || errors.firstName)[0] }}
                                        </span>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nama Belakang</label>
                                        <input
                                            v-model="form.lastName"
                                            type="text"
                                            class="form-input w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                            :class="{ 'border-red-500': errors.last_name || errors.lastName }"
                                            placeholder="Doe"
                                            required
                                        />
                                        <span v-if="errors.last_name || errors.lastName" class="text-xs text-red-500 mt-1 block">
                                            {{ (errors.last_name || errors.lastName)[0] }}
                                        </span>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label class="form-label block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
                                    <input
                                        v-model="form.email"
                                        type="email"
                                        class="form-input w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                        :class="{ 'border-red-500': errors.email }"
                                        placeholder="john@example.com"
                                        required
                                    />
                                    <span v-if="errors.email" class="text-xs text-red-500 mt-1 block">{{ errors.email[0] }}</span>
                                </div>

                                <div class="form-group">
                                    <label class="form-label block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nomor Telepon</label>
                                    <input
                                        v-model="form.phone"
                                        type="tel"
                                        class="form-input w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                        :class="{ 'border-red-500': errors.phone }"
                                        placeholder="08123456789"
                                    />
                                    <span v-if="errors.phone" class="text-xs text-red-500 mt-1 block">{{ errors.phone[0] }}</span>
                                </div>

                                <div class="form-group">
                                    <label class="form-label block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Subjek</label>
                                    <input
                                        v-model="form.subject"
                                        type="text"
                                        class="form-input w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                        :class="{ 'border-red-500': errors.subject }"
                                        placeholder="Pertanyaan tentang..."
                                        required
                                    />
                                    <span v-if="errors.subject" class="text-xs text-red-500 mt-1 block">{{ errors.subject[0] }}</span>
                                </div>

                                <div class="form-group">
                                    <label class="form-label block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Pesan</label>
                                    <textarea
                                        v-model="form.message"
                                        rows="4"
                                        class="form-textarea w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500"
                                        :class="{ 'border-red-500': errors.message }"
                                        placeholder="Tulis pesan Anda di sini..."
                                        required
                                    ></textarea>
                                    <span v-if="errors.message" class="text-xs text-red-500 mt-1 block">{{ errors.message[0] }}</span>
                                </div>

                                <button type="submit" class="btn btn-primary w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer" :disabled="isSubmitting">
                                    <template v-if="!isSubmitting">
                                        <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                                        </svg>
                                        Kirim Pesan
                                    </template>
                                    <template v-else>
                                        <svg class="animate-spin h-5 w-5 mr-1 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Mengirim...
                                    </template>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </AppLayout>
</template>
