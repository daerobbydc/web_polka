<script setup>
import { computed } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';

const page = usePage();
const settings = computed(() => page.props.settings || {});

const siteName = computed(() => settings.value.app_name || 'Politeknik Krakatau');
const siteTagline = computed(() => settings.value.app_tagline || 'Pendidikan Vokasi Unggul');
const siteDescription = computed(() => settings.value.site_description || 'Pendidikan vokasi berkualitas tinggi dengan fasilitas modern dan jaringan industri yang luas di Cilegon, Banten.');
const contactAddress = computed(() => settings.value.contact_address || 'Jl. Raya Cilegon No. 1, Cilegon, Banten');
const contactPhone = computed(() => settings.value.contact_phone || '(0254) 123456');
const contactEmail = computed(() => settings.value.contact_email || 'info@poltek-krakatau.ac.id');

const socialFacebook = computed(() => settings.value.social_facebook || '');
const socialInstagram = computed(() => settings.value.social_instagram || '');
const socialTwitter = computed(() => settings.value.social_twitter || '');
const socialYoutube = computed(() => settings.value.social_youtube || '');

const appLogo = computed(() => {
    const logo = settings.value.app_logo_white || settings.value.app_logo;
    return logo ? (logo.startsWith('http') ? logo : `/storage/${logo}`) : null;
});

const currentYear = new Date().getFullYear();
</script>

<template>
    <footer class="relative overflow-hidden bg-slate-950 text-white border-t border-white/5">
        <!-- Decorative blur background -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute -top-24 -right-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl"></div>
            <div class="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
        </div>

        <div class="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-18">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                <!-- Col 1: About -->
                <div class="space-y-4 lg:col-span-1">
                    <div class="flex items-center gap-3">
                        <img v-if="appLogo" :src="appLogo" :alt="siteName" class="w-10 h-10 object-contain" />
                        <div v-else class="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-black text-xl">
                            PK
                        </div>
                        <div>
                            <h3 class="font-black text-lg uppercase tracking-tight text-white">{{ siteName }}</h3>
                            <p class="text-xs text-blue-300/80 font-medium">{{ siteTagline }}</p>
                        </div>
                    </div>
                    <p class="text-sm text-slate-400 leading-relaxed">
                        {{ siteDescription }}
                    </p>

                    <!-- Social Media -->
                    <div class="flex items-center gap-2 pt-2">
                        <a v-if="socialFacebook" :href="socialFacebook" target="_blank" rel="noopener" class="w-9 h-9 rounded-xl bg-white/5 hover:bg-blue-600 text-white/70 hover:text-white flex items-center justify-center transition-all hover:-translate-y-1" aria-label="Facebook">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                        </a>
                        <a v-if="socialInstagram" :href="socialInstagram" target="_blank" rel="noopener" class="w-9 h-9 rounded-xl bg-white/5 hover:bg-pink-600 text-white/70 hover:text-white flex items-center justify-center transition-all hover:-translate-y-1" aria-label="Instagram">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                            </svg>
                        </a>
                        <a v-if="socialTwitter" :href="socialTwitter" target="_blank" rel="noopener" class="w-9 h-9 rounded-xl bg-white/5 hover:bg-sky-500 text-white/70 hover:text-white flex items-center justify-center transition-all hover:-translate-y-1" aria-label="Twitter">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                            </svg>
                        </a>
                        <a v-if="socialYoutube" :href="socialYoutube" target="_blank" rel="noopener" class="w-9 h-9 rounded-xl bg-white/5 hover:bg-red-600 text-white/70 hover:text-white flex items-center justify-center transition-all hover:-translate-y-1" aria-label="YouTube">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- Col 2: Program Studi -->
                <div>
                    <h4 class="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                        Program Studi
                        <span class="block mt-2 w-8 h-0.5 bg-blue-500 rounded-full"></span>
                    </h4>
                    <ul class="space-y-2.5 text-sm text-slate-400">
                        <li><Link href="/program-studi" class="hover:text-blue-400 transition-colors">D3 Teknik Mesin</Link></li>
                        <li><Link href="/program-studi" class="hover:text-blue-400 transition-colors">D3 Teknik Elektro</Link></li>
                        <li><Link href="/program-studi" class="hover:text-blue-400 transition-colors">D3 Manajemen Informatika</Link></li>
                        <li><Link href="/program-studi" class="hover:text-blue-400 transition-colors">D4 Rekayasa Perangkat Lunak</Link></li>
                        <li><Link href="/program-studi" class="hover:text-blue-400 transition-colors">D4 Logistik Bisnis</Link></li>
                    </ul>
                </div>

                <!-- Col 3: Layanan & Tautan Cepat -->
                <div>
                    <h4 class="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                        Tautan Cepat
                        <span class="block mt-2 w-8 h-0.5 bg-indigo-500 rounded-full"></span>
                    </h4>
                    <ul class="space-y-2.5 text-sm text-slate-400">
                        <li><Link href="/akademik" class="hover:text-blue-400 transition-colors">Kalender Akademik</Link></li>
                        <li><Link href="/news" class="hover:text-blue-400 transition-colors">Berita & Informasi</Link></li>
                        <li><Link href="/testimoni-alumni" class="hover:text-blue-400 transition-colors">Testimoni Alumni</Link></li>
                        <li><Link href="/download-center" class="hover:text-blue-400 transition-colors">Download Center</Link></li>
                        <li><Link href="/peta-kampus" class="hover:text-blue-400 transition-colors">Peta Kampus</Link></li>
                        <li><Link href="/kontak" class="hover:text-blue-400 transition-colors">Hubungi Kami</Link></li>
                    </ul>
                </div>

                <!-- Col 4: Kontak Kami -->
                <div>
                    <h4 class="font-bold text-white mb-4 text-sm uppercase tracking-wider">
                        Kontak Kampus
                        <span class="block mt-2 w-8 h-0.5 bg-blue-500 rounded-full"></span>
                    </h4>
                    <div class="space-y-3.5 text-sm text-slate-400">
                        <div class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span class="leading-relaxed">{{ contactAddress }}</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <svg class="w-5 h-5 text-indigo-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <span>{{ contactPhone }}</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <svg class="w-5 h-5 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span>{{ contactEmail }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bottom Row -->
            <div class="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
                <p>&copy; {{ currentYear }} {{ siteName }}. All rights reserved.</p>
                <div class="flex items-center gap-6">
                    <Link href="/profil" class="hover:text-slate-300 transition-colors">Tentang Kami</Link>
                    <Link href="/kontak" class="hover:text-slate-300 transition-colors">Privasi</Link>
                    <Link href="/login" class="text-blue-400/60 hover:text-blue-400 transition-colors">Portal Admin</Link>
                </div>
            </div>
        </div>
    </footer>
</template>
