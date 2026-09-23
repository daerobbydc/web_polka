<script setup>
import { ref, computed, onMounted, nextTick } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '../Layouts/AppLayout.vue';

const props = defineProps({
    facilities: {
        type: Array,
        default: () => []
    },
    settings: {
        type: Object,
        default: () => ({})
    }
});

const searchQuery = ref('');
const activeMarkerIndex = ref(null);
const activeModalFacility = ref(null);
const isModalOpen = ref(false);

const filteredFacilities = computed(() => {
    if (!searchQuery.value.trim()) return props.facilities;
    const q = searchQuery.value.toLowerCase();
    return props.facilities.filter(f => (f.title || '').toLowerCase().includes(q));
});

let map = null;
const markers = [];

const createCustomIcon = (color) => {
    if (typeof window === 'undefined' || !window.L) return null;
    return window.L.divIcon({
        html: `<div style="background: ${color || '#3b82f6'}; width: 34px; height: 34px; border-radius: 50%; border: 4px solid white; box-shadow: 0 8px 15px rgba(0,0,0,0.25); display: flex; align-items: center; justify-content: center;">
                <div style="width: 10px; height: 10px; background: white; border-radius: 50%; box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);"></div>
               </div>`,
        className: 'custom-marker',
        iconSize: [34, 34],
        iconAnchor: [17, 17]
    });
};

const initMap = () => {
    if (typeof window === 'undefined' || !window.L) return;
    const mapEl = document.getElementById('leafletMap');
    if (!mapEl || map) return;

    const isDark = document.documentElement.classList.contains('dark');
    const tileUrl = isDark
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

    map = window.L.map('leafletMap', {
        zoomControl: false,
        attributionControl: false,
        fadeAnimation: true,
        markerZoomAnimation: true
    }).setView([-5.9934, 106.0245], 17);

    const baseLayer = window.L.tileLayer(tileUrl, {
        maxZoom: 20,
        subdomains: 'abcd'
    }).addTo(map);

    baseLayer.on('tileerror', () => {
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    });

    window.L.control.zoom({
        position: 'bottomleft'
    }).addTo(map);

    // Place markers
    props.facilities.forEach((facility, index) => {
        if (facility.latitude && facility.longitude) {
            const hasImage = !!facility.image;
            const popupContent = `
                <div class="popup-content" style="width: 280px; font-family: inherit;">
                    ${hasImage ?
                        `<img src="/storage/${facility.image}" class="popup-img" style="width: 100%; height: 140px; object-fit: cover; border-top-left-radius: 20px; border-top-right-radius: 20px;" onerror="this.src='https://via.placeholder.com/600x400?text=Image+Not+Found'">` :
                        `<div style="width: 100%; height: 120px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, ${facility.bg_color || '#eff6ff'}, #fff); border-top-left-radius: 20px; border-top-right-radius: 20px;">
                            <i class="${facility.icon || 'fas fa-building'}" style="font-size: 36px; color: ${facility.color || '#3b82f6'};"></i>
                         </div>`
                    }
                    <div style="padding: 16px;">
                        <span style="display: inline-block; padding: 3px 8px; background: ${facility.bg_color || '#eff6ff'}; color: ${facility.color || '#3b82f6'}; border-radius: 6px; font-size: 10px; font-weight: 800; text-transform: uppercase; margin-bottom: 6px;">Facility</span>
                        <h3 style="font-weight: 800; font-size: 16px; color: #1e293b; margin: 0 0 6px 0; line-height: 1.3;">${facility.title}</h3>
                        <p style="font-size: 12px; color: #64748b; margin: 0 0 12px 0;">${facility.description ? facility.description.substring(0, 80) + '...' : 'Informasi detail mengenai fasilitas ini.'}</p>
                        <button onclick="window.__vueOpenFacilityModal(${index})" style="display: block; width: 100%; padding: 8px; background: #1e3a8a; color: white; text-align: center; border-radius: 10px; font-weight: 700; font-size: 12px; border: none; cursor: pointer;">Detail Selengkapnya</button>
                    </div>
                </div>
            `;

            const marker = window.L.marker([facility.latitude, facility.longitude], {
                icon: createCustomIcon(facility.color || '#3b82f6')
            }).addTo(map)
              .bindPopup(popupContent, {
                  maxWidth: 300,
                  className: 'custom-leaflet-popup'
              });

            markers.push({ index, marker, facility });
        }
    });

    setTimeout(() => { map.invalidateSize(); }, 300);
    setTimeout(() => { map.invalidateSize(); }, 800);
};

const focusFacility = (facility, originalIndex) => {
    activeMarkerIndex.value = originalIndex;
    if (map && facility.latitude && facility.longitude) {
        map.flyTo([facility.latitude, facility.longitude], 19, {
            duration: 1.5,
            easeLinearity: 0.25
        });

        const target = markers.find(m => m.index === originalIndex);
        if (target) {
            setTimeout(() => {
                target.marker.openPopup();
            }, 1000);
        }
    }
};

const openModal = (index) => {
    activeModalFacility.value = props.facilities[index];
    isModalOpen.value = true;
    document.body.style.overflow = 'hidden';
};

const closeModal = () => {
    isModalOpen.value = false;
    activeModalFacility.value = null;
    document.body.style.overflow = '';
};

onMounted(() => {
    window.__vueOpenFacilityModal = (idx) => {
        openModal(idx);
    };

    // Load leaflet dynamically if not present
    if (!document.getElementById('leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'leaflet-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
    }

    if (!window.L) {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        script.onload = () => {
            nextTick(() => initMap());
        };
        document.head.appendChild(script);
    } else {
        nextTick(() => initMap());
    }
});
</script>

<template>
    <AppLayout>
        <Head>
            <title>{{ `Peta Interaktif Kampus - ${settings.site_name || 'Politeknik Krakatau'}` }}</title>
            <meta name="description" content="Jelajahi fasilitas kampus Politeknik Krakatau melalui peta interaktif kami yang modern dan informatif." />
        </Head>

        <!-- Hero Section matching resources/views/pages/map.blade.php lines 426-449 -->
        <section class="relative pt-8 pb-20 md:pt-12 md:pb-28 bg-gradient-hero overflow-hidden">
            <div class="absolute inset-0 bg-grid-pattern opacity-20"></div>

            <!-- Decorative Blobs -->
            <div class="absolute -top-24 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
            <div class="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>

            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <!-- Breadcrumbs -->
                <nav class="flex items-center text-sm font-semibold tracking-wide text-white/60 mb-6">
                    <Link href="/" class="hover:text-white transition-colors">Beranda</Link>
                    <span class="mx-3 text-white/30">/</span>
                    <span class="text-white">Peta Kampus</span>
                </nav>

                <div class="text-center mt-12">
                    <span class="inline-flex items-center px-4 py-1.5 bg-white/10 backdrop-blur-md text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20 mb-6">📍 Peta Interaktif</span>
                    <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">Peta Kampus</h1>
                    <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                        Jelajahi setiap sudut kampus Politeknik Krakatau dengan mudah dan cepat melalui peta interaktif kami.
                    </p>
                </div>
            </div>
        </section>

        <!-- Map Wrapper matching resources/views/pages/map.blade.php lines 453-506 -->
        <div class="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 -mt-12 sm:-mt-16 pb-20 relative z-20">
            <div class="bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row h-auto lg:h-[750px]">
                <!-- Leaflet Map Container -->
                <div id="leafletMap" class="w-full lg:flex-1 h-[400px] lg:h-full bg-slate-100 dark:bg-slate-800 z-10"></div>

                <!-- Sidebar matching resources/views/pages/map.blade.php lines 459-504 -->
                <div class="w-full lg:w-[380px] bg-gradient-to-b from-white/95 to-slate-50/95 dark:from-slate-900/95 dark:to-slate-950/95 border-t lg:border-t-0 lg:border-l border-white/30 dark:border-white/10 flex flex-col z-20">
                    <div class="p-6 lg:p-8 bg-gradient-to-b from-blue-500/5 to-transparent border-b border-white/20 dark:border-white/10">
                        <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Eksplorasi Fasilitas</h3>
                        <div class="relative">
                            <svg class="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                            </svg>
                            <input
                                type="text"
                                v-model="searchQuery"
                                class="w-full pl-12 pr-4 py-3 bg-white dark:bg-white/5 border border-blue-500/20 dark:border-white/10 rounded-2xl text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all shadow-sm"
                                placeholder="Cari gedung, lab, kantin..."
                            />
                        </div>
                    </div>

                    <!-- Facility Cards List -->
                    <div class="flex-1 overflow-y-auto p-4 space-y-3 max-h-[400px] lg:max-h-none">
                        <div v-if="filteredFacilities.length === 0" class="text-center py-12 px-6">
                            <div class="text-4xl mb-4">🔍</div>
                            <p class="text-slate-500 dark:text-slate-400 text-sm">Fasilitas tidak ditemukan. Coba kata kunci lain.</p>
                        </div>

                        <div
                            v-for="(facility, idx) in filteredFacilities"
                            :key="facility.id || idx"
                            @click="focusFacility(facility, props.facilities.indexOf(facility))"
                            class="p-4 rounded-2xl cursor-pointer transition-all duration-300 border"
                            :class="activeMarkerIndex === props.facilities.indexOf(facility)
                                ? 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-500 shadow-md ring-2 ring-blue-500/20'
                                : 'bg-white dark:bg-white/[0.03] border-slate-100 dark:border-white/5 hover:border-blue-500/30 hover:shadow-lg hover:scale-[1.01]'"
                        >
                            <div class="flex items-center gap-4">
                                <div
                                    class="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-sm"
                                    :style="{
                                        backgroundColor: facility.bg_color || '#eff6ff',
                                        color: facility.color || '#3b82f6'
                                    }"
                                >
                                    <i :class="facility.icon || 'fas fa-building'"></i>
                                </div>
                                <div class="flex-grow min-w-0">
                                    <h4 class="font-bold text-slate-900 dark:text-white mb-0.5 truncate text-[15px]">{{ facility.title }}</h4>
                                    <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate flex items-center gap-1 font-medium">
                                        <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                        {{ facility.location_name || 'Area Utama' }}
                                    </p>
                                </div>
                                <div class="text-slate-300 dark:text-slate-600">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Facility Detail Modal matching resources/views/pages/map.blade.php lines 508-540 -->
        <div v-if="isModalOpen && activeModalFacility" class="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div class="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity" @click="closeModal"></div>
            <div class="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-white/10 z-10 transition-all">
                <button
                    @click="closeModal"
                    class="absolute top-4 right-4 w-10 h-10 bg-white/90 dark:bg-slate-800/90 hover:bg-red-500 hover:text-white rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-200 transition-all shadow-md z-20"
                    type="button"
                >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>

                <div class="h-64 relative bg-slate-100 dark:bg-slate-800">
                    <img
                        v-if="activeModalFacility.image"
                        :src="`/storage/${activeModalFacility.image}`"
                        class="w-full h-full object-cover"
                        :alt="activeModalFacility.title"
                    />
                    <div
                        v-else
                        class="flex flex-col items-center justify-center h-full"
                        :style="{ background: `linear-gradient(135deg, ${activeModalFacility.bg_color || '#eff6ff'}, #fff)` }"
                    >
                        <i :class="activeModalFacility.icon || 'fas fa-building'" class="text-6xl" :style="{ color: activeModalFacility.color || '#3b82f6' }"></i>
                        <p class="mt-4 text-xs font-bold opacity-50 uppercase tracking-widest" :style="{ color: activeModalFacility.color || '#3b82f6' }">No Photo Available</p>
                    </div>
                </div>

                <div class="p-8">
                    <span
                        class="inline-flex px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-3"
                        :style="{
                            backgroundColor: activeModalFacility.bg_color || '#eff6ff',
                            color: activeModalFacility.color || '#3b82f6'
                        }"
                    >
                        Campus Facility
                    </span>
                    <h2 class="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-3">{{ activeModalFacility.title }}</h2>
                    <p class="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                        {{ activeModalFacility.description || 'Fasilitas Politeknik Krakatau yang mendukung kenyamanan dan efisiensi kegiatan akademik bagi seluruh mahasiswa dan dosen.' }}
                    </p>

                    <div class="flex items-center gap-6 pt-6 border-t border-slate-100 dark:border-white/5 text-sm font-semibold text-slate-600 dark:text-slate-400">
                        <div class="flex items-center gap-2">
                            <div class="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                            </div>
                            <span>{{ activeModalFacility.location_name || 'Main Campus' }}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="w-8 h-8 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            </div>
                            <span>Terverifikasi</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AppLayout>
</template>
