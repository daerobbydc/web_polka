import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';

const getFacilityEmoji = (title = '') => {
    const t = (title || '').toLowerCase();
    if (t.includes('rektor') || t.includes('gedung') || t.includes('pusat')) return '🏛️';
    if (t.includes('lab') || t.includes('komputer')) return '💻';
    if (t.includes('pustaka') || t.includes('library')) return '📚';
    if (t.includes('masjid') || t.includes('musholla')) return '🕌';
    if (t.includes('kantin') || t.includes('makan') || t.includes('cafe')) return '☕';
    if (t.includes('parkir')) return '🅿️';
    if (t.includes('olahraga') || t.includes('lapangan') || t.includes('futsal')) return '⚽';
    return '🏢';
};

export default function Map({ facilities = [], settings = {} }) {
    const campusLat = parseFloat(settings.campus_latitude || '-6.01156');
    const campusLng = parseFloat(settings.campus_longitude || '106.0474509');
    const siteName = settings.site_name || settings.app_name || 'Politeknik Krakatau';
    const googleMapsUrl =
        settings.campus_google_maps_url ||
        `https://www.google.com/maps/search/?api=1&query=${campusLat},${campusLng}`;

    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');
    const [activeMarkerIndex, setActiveMarkerIndex] = useState(null);
    const [activeModalFacility, setActiveModalFacility] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentMapLayer, setCurrentMapLayer] = useState('streets');

    const mapRef = useRef(null);
    const tileLayerRef = useRef(null);
    const markersRef = useRef([]);
    const boundsRef = useRef(null);

    const filteredFacilities = useMemo(() => {
        return facilities.filter((f) => {
            const title = (f.title || '').toLowerCase();
            const loc = (f.location_name || '').toLowerCase();
            const matchesQuery = !searchQuery.trim() || title.includes(searchQuery.toLowerCase()) || loc.includes(searchQuery.toLowerCase());
            if (!matchesQuery) return false;
            if (activeCategory === 'lab') return title.includes('lab') || title.includes('bengkel') || title.includes('komputer');
            if (activeCategory === 'gedung') return title.includes('gedung') || title.includes('rektor') || title.includes('ruang') || title.includes('aula');
            if (activeCategory === 'umum') return title.includes('masjid') || title.includes('kantin') || title.includes('parkir') || title.includes('pustaka') || title.includes('olahraga');
            return true;
        });
    }, [facilities, searchQuery, activeCategory]);

    const resetMapView = () => {
        setActiveMarkerIndex(null);
        const map = mapRef.current;
        if (!map) return;
        if (boundsRef.current) {
            map.fitBounds(boundsRef.current, { padding: [60, 60], maxZoom: 18.5 });
        } else {
            map.setView([campusLat, campusLng], 18);
        }
        map.closePopup();
    };

    const setMapLayer = useCallback((type) => {
        setCurrentMapLayer(type);
        const map = mapRef.current;
        if (!map || !window.L) return;

        if (tileLayerRef.current) {
            map.removeLayer(tileLayerRef.current);
        }

        let url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
        let attribution = '&copy; Esri &mdash; World Street Map';

        if (type === 'satellite') {
            url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
            attribution = '&copy; Esri &mdash; Satellite';
        } else if (type === 'osm') {
            url = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
            attribution = '&copy; OpenStreetMap contributors';
        }

        tileLayerRef.current = window.L.tileLayer(url, {
            maxZoom: 19,
            attribution,
        }).addTo(map);
    }, []);

    const openModal = useCallback(
        (index) => {
            setActiveModalFacility(facilities[index]);
            setIsModalOpen(true);
            document.body.style.overflow = 'hidden';
        },
        [facilities]
    );

    const closeModal = () => {
        setIsModalOpen(false);
        setActiveModalFacility(null);
        document.body.style.overflow = '';
    };

    useEffect(() => {
        window.__reactOpenFacilityModal = (idx) => {
            openModal(idx);
        };

        const createCustomIcon = (facility) => {
            if (typeof window === 'undefined' || !window.L) return null;
            const emoji = getFacilityEmoji(facility.title);
            const color = facility.color || '#3b82f6';
            return window.L.divIcon({
                html: `
                    <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
                        <div style="background: ${color}; width: 40px; height: 40px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 10px 25px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; transition: transform 0.2s;">
                            <span style="transform: rotate(45deg); font-size: 18px; line-height: 1;">${emoji}</span>
                        </div>
                        <div style="width: 8px; height: 8px; background: rgba(0,0,0,0.3); border-radius: 50%; filter: blur(2px); margin-top: 2px;"></div>
                    </div>
                `,
                className: 'custom-campus-pin',
                iconSize: [40, 48],
                iconAnchor: [20, 48],
                popupAnchor: [0, -46],
            });
        };

        const initMap = () => {
            if (typeof window === 'undefined' || !window.L) return;
            const mapEl = document.getElementById('leafletMap');
            if (!mapEl || mapRef.current) return;

            const map = window.L.map('leafletMap', {
                zoomControl: false,
                attributionControl: false,
                fadeAnimation: true,
                markerZoomAnimation: true,
            }).setView([campusLat, campusLng], 17);

            mapRef.current = map;
            setMapLayer('streets');

            window.L.control.zoom({ position: 'bottomleft' }).addTo(map);

            const latLngList = [[campusLat, campusLng]];
            markersRef.current = [];

            // Main Campus Pin (Titik Google Maps Kampus)
            const campusPinIcon = window.L.divIcon({
                html: `
                    <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
                        <div style="background: #061844; width: 46px; height: 46px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid #fbbf24; box-shadow: 0 12px 28px rgba(6,24,68,0.45); display: flex; align-items: center; justify-content: center;">
                            <span style="transform: rotate(45deg); font-size: 20px; line-height: 1;">🎓</span>
                        </div>
                        <div style="width: 10px; height: 10px; background: rgba(6,24,68,0.35); border-radius: 50%; filter: blur(2px); margin-top: 2px;"></div>
                    </div>
                `,
                className: 'custom-campus-pin',
                iconSize: [46, 54],
                iconAnchor: [23, 54],
                popupAnchor: [0, -50],
            });

            window.L.marker([campusLat, campusLng], { icon: campusPinIcon, zIndexOffset: 500 })
                .addTo(map)
                .bindPopup(
                    `<div style="width:240px;padding:14px;font-family:inherit;">
                        <span style="display:inline-block;padding:3px 8px;background:#fef3c7;color:#92400e;border-radius:999px;font-size:10px;font-weight:800;text-transform:uppercase;margin-bottom:6px;">Lokasi Utama</span>
                        <h3 style="font-weight:800;font-size:15px;color:#061844;margin:0 0 6px 0;">${siteName}</h3>
                        <p style="font-size:11px;color:#64748b;margin:0 0 10px 0;">Koordinat: ${campusLat}, ${campusLng}</p>
                        <a href="${googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="display:block;width:100%;padding:8px;background:#061844;color:#fff;text-align:center;border-radius:10px;font-weight:700;font-size:12px;text-decoration:none;">Buka di Google Maps ↗</a>
                    </div>`,
                    { maxWidth: 260, className: 'custom-leaflet-popup' }
                )
                .bindTooltip(`<b>${siteName} (Kampus Utama)</b>`, { direction: 'top', offset: [0, -48], opacity: 0.95 });

            facilities.forEach((facility, index) => {
                if (facility.latitude && facility.longitude) {
                    const latLng = [facility.latitude, facility.longitude];
                    latLngList.push(latLng);

                    const hasImage = !!facility.image;
                    const emoji = getFacilityEmoji(facility.title);
                    const popupContent = `
                        <div class="popup-content" style="width: 280px; font-family: inherit;">
                            ${
                                hasImage
                                    ? `<img src="${facility.image.startsWith('http') ? facility.image : '/storage/' + facility.image}" class="popup-img" style="width: 100%; height: 140px; object-fit: cover; border-top-left-radius: 20px; border-top-right-radius: 20px;" onerror="this.style.display='none'">`
                                    : `<div style="width: 100%; height: 110px; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, ${facility.bg_color || '#eff6ff'}, #fff); border-top-left-radius: 20px; border-top-right-radius: 20px; font-size: 40px;">${emoji}</div>`
                            }
                            <div style="padding: 16px;">
                                <span style="display: inline-block; padding: 3px 8px; background: ${facility.bg_color || '#eff6ff'}; color: ${facility.color || '#3b82f6'}; border-radius: 6px; font-size: 10px; font-weight: 800; text-transform: uppercase; margin-bottom: 6px;">${facility.location_name || 'Fasilitas'}</span>
                                <h3 style="font-weight: 800; font-size: 16px; color: #1e293b; margin: 0 0 6px 0; line-height: 1.3;">${facility.title}</h3>
                                <p style="font-size: 12px; color: #64748b; margin: 0 0 12px 0;">${facility.description ? facility.description.substring(0, 80) + '...' : 'Informasi detail mengenai fasilitas ini.'}</p>
                                <button onclick="window.__reactOpenFacilityModal(${index})" style="display: block; width: 100%; padding: 8px; background: #2563eb; color: white; text-align: center; border-radius: 10px; font-weight: 700; font-size: 12px; border: none; cursor: pointer;">Detail Selengkapnya</button>
                            </div>
                        </div>
                    `;

                    const marker = window.L.marker(latLng, { icon: createCustomIcon(facility) })
                        .addTo(map)
                        .bindPopup(popupContent, { maxWidth: 300, className: 'custom-leaflet-popup' })
                        .bindTooltip(`<b>${facility.title}</b>`, { direction: 'top', offset: [0, -42], opacity: 0.95 });

                    markersRef.current.push({ index, marker, facility });
                }
            });

            if (latLngList.length > 1) {
                const bounds = window.L.latLngBounds(latLngList);
                boundsRef.current = bounds;
                map.fitBounds(bounds, { padding: [60, 60], maxZoom: 18.5 });
            }

            setTimeout(() => map.invalidateSize(), 300);
            setTimeout(() => map.invalidateSize(), 800);
        };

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
            script.onload = () => initMap();
            document.head.appendChild(script);
        } else {
            initMap();
        }

        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
            document.body.style.overflow = '';
        };
    }, [facilities, openModal, setMapLayer]);

    const focusFacility = (facility, originalIndex) => {
        setActiveMarkerIndex(originalIndex);
        const map = mapRef.current;
        if (map && facility.latitude && facility.longitude) {
            map.flyTo([facility.latitude, facility.longitude], 19, {
                duration: 1.5,
                easeLinearity: 0.25,
            });

            const target = markersRef.current.find((m) => m.index === originalIndex);
            if (target) {
                setTimeout(() => {
                    target.marker.openPopup();
                }, 1000);
            }
        }
    };

    const pageTitle = `Peta Interaktif Kampus - ${settings.site_name || 'Politeknik Krakatau'}`;

    return (
        <AppLayout title={pageTitle}>
            <Head>
                <meta
                    name="description"
                    content="Jelajahi fasilitas kampus Politeknik Krakatau melalui peta interaktif kami yang modern dan informatif."
                />
            </Head>

            <PublicPageHeader
                breadcrumbs={[{ label: 'Peta Kampus' }]}
                badge="Peta Interaktif"
                title="Peta Kampus"
                subtitle="Jelajahi setiap sudut kampus Politeknik Krakatau dengan mudah dan cepat melalui peta interaktif kami."
            />

            {/* Map Wrapper */}
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 -mt-10 sm:-mt-14 pb-20 relative z-20">
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden shadow-[0_25px_60px_rgba(6,24,68,0.14)] flex flex-col lg:flex-row h-auto lg:h-[740px]">
                    {/* Map Canvas */}
                    <div className="relative w-full lg:flex-1 h-[440px] lg:h-full overflow-hidden">
                        <div id="leafletMap" className="w-full h-full bg-slate-100 dark:bg-slate-800 z-10" />

                        {/* Top-Left Facility Count Pill */}
                        <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#061844]/90 backdrop-blur-md border border-white/15 text-white text-xs font-bold shadow-lg absolute top-4 left-4 z-20">
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                            <span>{facilities.length} Titik Lokasi Kampus</span>
                        </div>

                        {/* Top-Right Layer Switcher + Reset */}
                        <div className="absolute top-4 right-4 z-20 flex flex-wrap items-center gap-1.5">
                            <div className="flex items-center gap-1 p-1 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl shadow-xl border border-slate-200/80 dark:border-white/10 text-xs font-bold">
                                <button
                                    type="button"
                                    onClick={() => setMapLayer('streets')}
                                    className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                                        currentMapLayer === 'streets'
                                            ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-sm'
                                            : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white'
                                    }`}
                                >
                                    <span>🗺️ Jalan</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setMapLayer('satellite')}
                                    className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                                        currentMapLayer === 'satellite'
                                            ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-sm'
                                            : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white'
                                    }`}
                                >
                                    <span>🛰️ Satelit</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setMapLayer('osm')}
                                    className={`px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                                        currentMapLayer === 'osm'
                                            ? 'bg-[#061844] text-white dark:bg-blue-600 shadow-sm'
                                            : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white'
                                    }`}
                                >
                                    <span>🌐 OSM</span>
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={resetMapView}
                                title="Reset tampilan peta"
                                className="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold shadow-xl transition-all cursor-pointer"
                            >
                                🎯 Reset
                            </button>
                            <a
                                href={googleMapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-2 rounded-xl bg-[#061844] hover:bg-blue-600 text-white text-xs font-extrabold shadow-xl border border-white/15 transition-all inline-flex items-center gap-1"
                            >
                                <span>📍 Google Maps</span>
                                <span>↗</span>
                            </a>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="w-full lg:w-[400px] bg-white dark:bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-200/80 dark:border-slate-800 flex flex-col z-20">
                        <div className="p-5 sm:p-6 bg-gradient-to-br from-[#061844] to-[#0a2563] text-white border-b border-white/10 space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                                        Direktori Gedung
                                    </span>
                                    <h3 className="text-lg font-black text-white leading-tight">
                                        Eksplorasi Fasilitas
                                    </h3>
                                </div>
                                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-blue-100">
                                    {filteredFacilities.length} Lokasi
                                </span>
                            </div>

                            <div className="relative">
                                <svg className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-9 py-2.5 bg-white text-slate-900 rounded-xl text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all shadow-sm"
                                    placeholder="Cari gedung, lab, kantin..."
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center cursor-pointer"
                                    >
                                        ×
                                    </button>
                                )}
                            </div>

                            {/* Category Quick Chips */}
                            <div className="flex flex-wrap gap-1.5">
                                {[
                                    { id: 'all', label: 'Semua' },
                                    { id: 'gedung', label: 'Gedung' },
                                    { id: 'lab', label: 'Lab & Bengkel' },
                                    { id: 'umum', label: 'Fasilitas Umum' },
                                ].map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setActiveCategory(cat.id)}
                                        className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                                            activeCategory === cat.id
                                                ? 'bg-amber-400 text-slate-950'
                                                : 'bg-white/10 text-blue-100 hover:bg-white/20'
                                        }`}
                                    >
                                        {cat.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[400px] lg:max-h-none">
                            {filteredFacilities.length === 0 ? (
                                <div className="text-center py-12 px-6">
                                    <div className="text-4xl mb-4">🔍</div>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                                        Fasilitas tidak ditemukan. Coba kata kunci lain.
                                    </p>
                                </div>
                            ) : (
                                filteredFacilities.map((facility, idx) => {
                                    const originalIdx = facilities.indexOf(facility);
                                    const isActive = activeMarkerIndex === originalIdx;
                                    return (
                                        <div
                                            key={facility.id || idx}
                                            onClick={() => focusFacility(facility, originalIdx)}
                                            className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                                                isActive
                                                    ? 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 border-blue-500 shadow-md ring-2 ring-blue-500/20'
                                                    : 'bg-white dark:bg-white/[0.03] border-slate-100 dark:border-white/5 hover:border-blue-500/30 hover:shadow-lg hover:scale-[1.01]'
                                            }`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div
                                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-sm overflow-hidden"
                                                    style={{
                                                        backgroundColor: facility.bg_color || '#eff6ff',
                                                        color: facility.color || '#3b82f6',
                                                    }}
                                                >
                                                    {facility.image ? (
                                                        <img
                                                            src={
                                                                facility.image.startsWith('http')
                                                                    ? facility.image
                                                                    : `/storage/${facility.image}`
                                                            }
                                                            className="w-full h-full object-cover"
                                                            alt={facility.title}
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <span className="text-xl">{getFacilityEmoji(facility.title)}</span>
                                                    )}
                                                </div>
                                                <div className="flex-grow min-w-0">
                                                    <h4 className="font-bold text-slate-900 dark:text-white mb-0.5 truncate text-[15px]">
                                                        {facility.title}
                                                    </h4>
                                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate flex items-center gap-1 font-medium">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                                        {facility.location_name || 'Area Utama'}
                                                    </p>
                                                </div>
                                                <div className="text-slate-300 dark:text-slate-600">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>

                {/* Google Maps Embed Card */}
                <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
                    <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800">
                        <div>
                            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-1">
                                Titik Lokasi Google Maps
                            </span>
                            <h3 className="text-xl font-black text-slate-900 dark:text-white">
                                Petunjuk Arah ke {siteName}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                                {settings.contact_address || `Koordinat ${campusLat}, ${campusLng}`}
                            </p>
                        </div>
                        <a
                            href={googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 px-5 py-3 rounded-xl bg-[#061844] hover:bg-blue-600 text-white text-xs font-bold transition-colors inline-flex items-center gap-2 shadow-sm"
                        >
                            <span>Buka Rute di Google Maps</span>
                            <span>↗</span>
                        </a>
                    </div>
                    <div className="w-full h-[340px] sm:h-[400px] bg-slate-100 dark:bg-slate-800">
                        <iframe
                            title={`Google Maps ${siteName}`}
                            src={`https://maps.google.com/maps?q=${campusLat},${campusLng}&z=16&output=embed`}
                            className="w-full h-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>

            {/* Facility Detail Modal */}
            {isModalOpen && activeModalFacility && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity" onClick={closeModal} />
                    <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-white/20 dark:border-white/10 z-10 transition-all">
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 w-10 h-10 bg-white/90 dark:bg-slate-800/90 hover:bg-red-500 hover:text-white rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-200 transition-all shadow-md z-20"
                            type="button"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="h-64 relative bg-slate-100 dark:bg-slate-800">
                            {activeModalFacility.image ? (
                                <img
                                    src={
                                        activeModalFacility.image.startsWith('http')
                                            ? activeModalFacility.image
                                            : `/storage/${activeModalFacility.image}`
                                    }
                                    className="w-full h-full object-cover"
                                    alt={activeModalFacility.title}
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-[#061844] to-[#0a2563] text-white">
                                    <span className="text-6xl mb-2">{getFacilityEmoji(activeModalFacility.title)}</span>
                                    <p className="text-xs font-bold uppercase tracking-widest text-amber-300/90">
                                        {activeModalFacility.location_name || 'Fasilitas Kampus'}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="p-7 sm:p-8">
                            <span className="inline-flex px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider mb-3">
                                Fasilitas Kampus
                            </span>
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-3">
                                {activeModalFacility.title}
                            </h2>
                            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                                {activeModalFacility.description ||
                                    'Fasilitas Politeknik Krakatau yang mendukung kenyamanan dan efisiensi kegiatan akademik bagi seluruh mahasiswa dan dosen.'}
                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
                                <div className="flex flex-wrap items-center gap-5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <span>{activeModalFacility.location_name || 'Area Utama Kampus'}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <span>Aktif &amp; Terverifikasi</span>
                                    </div>
                                </div>

                                {activeModalFacility.latitude && activeModalFacility.longitude && (
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${activeModalFacility.latitude},${activeModalFacility.longitude}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2.5 rounded-xl bg-[#061844] hover:bg-blue-600 text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                                    >
                                        <span>Buka di Google Maps</span>
                                        <span>↗</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
