<script setup>
import { computed } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';

const page = usePage();
const settings = computed(() => page.props.settings || {});
const services = computed(() => page.props.services || []);

const siteName = computed(() => settings.value.site_name || settings.value.app_name || 'Politeknik Krakatau');
const siteTagline = computed(() => settings.value.app_tagline || 'Pendidikan Vokasi Unggul');
const siteDescription = computed(() => settings.value.site_description || 'Pendidikan vokasi berkualitas tinggi dengan fasilitas modern dan jaringan industri yang luas.');
const contactAddress = computed(() => settings.value.contact_address || 'Jl. Raya Cilegon No. 1, Cilegon, Banten');
const contactPhone = computed(() => settings.value.contact_phone || '(0254) 123456');
const contactEmail = computed(() => settings.value.contact_email || 'info@poltek-krakatau.ac.id');

const socialFacebook = computed(() => settings.value.social_facebook || null);
const socialInstagram = computed(() => settings.value.social_instagram || null);
const socialTwitter = computed(() => settings.value.social_twitter || null);
const socialYoutube = computed(() => settings.value.social_youtube || null);

const appLogoWhite = computed(() => {
    const logo = settings.value.app_logo_white;
    return logo ? (logo.startsWith('http') ? logo : `/storage/${logo}`) : null;
});

const currentYear = new Date().getFullYear();
const footerText = computed(() => settings.value.footer_text || `© ${currentYear} ${siteName.value}. All rights reserved.`);
</script>

<template>
    <footer class="relative overflow-hidden bg-gradient-dark text-white">
        <!-- Decorative elements matching footer.blade.php -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div class="absolute -bottom-12 -left-12 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <!-- Main Footer Content -->
        <div class="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Column 1: About -->
                <div class="lg:col-span-1">
                    <div class="flex items-center gap-3 mb-4">
                        <img v-if="appLogoWhite" :src="appLogoWhite" :alt="siteName" class="w-10 h-10 object-contain" />
                        <div v-else class="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                            <span class="text-xl">🎓</span>
                        </div>
                        <div>
                            <h3 class="font-bold uppercase tracking-wider">
                                {{ siteName }}
                            </h3>
                            <p class="text-xs text-white/40 italic leading-tight mt-1">
                                {{ siteTagline }}
                            </p>
                        </div>
                    </div>
                    <p class="text-sm text-slate-400 leading-relaxed mb-4">
                        {{ siteDescription }}
                    </p>
                    <!-- Social Links matching footer.blade.php -->
                    <div class="flex gap-2">
                        <a v-if="socialFacebook" :href="socialFacebook" target="_blank" rel="noopener" class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-500 hover:to-indigo-500 transition-all hover:-translate-y-1" aria-label="Facebook">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                        </a>
                        <a v-if="socialInstagram" :href="socialInstagram" target="_blank" rel="noopener" class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-pink-500 hover:to-purple-500 transition-all hover:-translate-y-1" aria-label="Instagram">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                            </svg>
                        </a>
                        <a v-if="socialTwitter" :href="socialTwitter" target="_blank" rel="noopener" class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-sky-500 transition-all hover:-translate-y-1" aria-label="Twitter">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                            </svg>
                        </a>
                        <a v-if="socialYoutube" :href="socialYoutube" target="_blank" rel="noopener" class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-red-500 transition-all hover:-translate-y-1" aria-label="YouTube">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- Column 2: Services matching footer.blade.php -->
                <div>
                    <h4 class="font-bold mb-4">
                        Layanan
                        <span class="block mt-2 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
                    </h4>
                    <ul class="space-y-2">
                        <template v-if="services && services.length > 0">
                            <li v-for="service in services.slice(0, 6)" :key="service.id">
                                <a :href="service.href || '#'" class="footer-link text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block">
                                    {{ service.title }}
                                </a>
                            </li>
                        </template>
                        <template v-else>
                            <li><a href="#" class="footer-link text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block">SIAKAD</a></li>
                            <li><a href="#" class="footer-link text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block">E-Learning</a></li>
                            <li><Link href="/download-center" class="footer-link text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block">Download Center</Link></li>
                            <li><Link href="/peta-kampus" class="footer-link text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block">Peta Kampus</Link></li>
                            <li><a href="#" class="footer-link text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block">Tracer Study</a></li>
                            <li><a href="#" class="footer-link text-slate-400 hover:text-white transition-all hover:translate-x-1 inline-block">Helpdesk</a></li>
                        </template>
                    </ul>
                </div>

                <!-- Column 3: Contact matching footer.blade.php -->
                <div>
                    <h4 class="font-bold mb-4">
                        Hubungi Kami
                        <span class="block mt-2 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
                    </h4>
                    <ul class="space-y-3">
                        <li v-if="contactAddress" class="flex gap-3">
                            <div class="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                                <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <p class="font-semibold text-sm">Alamat</p>
                                <p class="text-xs text-slate-400 leading-relaxed">{{ contactAddress }}</p>
                            </div>
                        </li>
                        <li v-if="contactPhone" class="flex gap-3">
                            <div class="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                                <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <p class="font-semibold text-sm">Telepon</p>
                                <p class="text-xs text-slate-400">{{ contactPhone }}</p>
                            </div>
                        </li>
                        <li v-if="contactEmail" class="flex gap-3">
                            <div class="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                                <svg class="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <p class="font-semibold text-sm">Email</p>
                                <p class="text-xs text-slate-400">{{ contactEmail }}</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- Bottom Bar matching footer.blade.php line 184 -->
        <div class="border-t border-white/5 bg-black/20">
            <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div class="flex flex-col md:flex-row items-center justify-between gap-2 text-sm">
                    <p class="text-slate-500 text-center md:text-left" v-html="footerText"></p>
                    <div class="flex items-center gap-4">
                        <a href="#" class="text-slate-500 hover:text-blue-400 transition-colors">Kebijakan Privasi</a>
                        <a href="#" class="text-slate-500 hover:text-blue-400 transition-colors">Syarat & Ketentuan</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>
</template>
