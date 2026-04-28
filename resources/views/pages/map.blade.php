@extends('layouts.app')

@section('title', 'Peta Interaktif Kampus - ' . ($settings['site_name'] ?? 'Politeknik Krakatau'))
@section('description', 'Jelajahi fasilitas kampus Politeknik Krakatau melalui peta interaktif kami yang modern dan informatif.')

@push('styles')
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>
<style>
    :root {
        --map-sidebar-width: 380px;
        --map-header-height: 280px;
        --glass-bg: rgba(255, 255, 255, 0.85);
        --glass-border: rgba(255, 255, 255, 0.3);
    }

    .dark {
        --glass-bg: rgba(15, 23, 42, 0.85);
        --glass-border: rgba(255, 255, 255, 0.1);
    }

    /* Premium Header */
    .map-hero {
        position: relative;
        padding: 100px 0 140px;
        overflow: hidden;
    }

    /* Interface Background */
    .map-wrapper {
        margin-top: -60px;
        padding-bottom: 80px;
        position: relative;
        z-index: 20;
    }

    .map-interface {
        background: var(--glass-bg);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid var(--glass-border);
        border-radius: 32px;
        overflow: hidden;
        box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.15);
        display: flex;
        height: 750px;
    }

    #map {
        flex: 1;
        height: 100%;
        z-index: 1;
        background: #f1f5f9;
    }

    /* Sidebar Enhancements */
    .map-sidebar {
        width: var(--map-sidebar-width);
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.9) 100%);
        border-left: 1px solid var(--glass-border);
        display: flex;
        flex-direction: column;
        z-index: 10;
    }

    .dark .map-sidebar {
        background: linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(2, 6, 23, 0.9) 100%);
    }

    .sidebar-header {
        padding: 32px 24px;
        background: linear-gradient(to bottom, rgba(59, 130, 246, 0.05), transparent);
        border-bottom: 1px solid var(--glass-border);
    }

    .search-input {
        width: 100%;
        padding: 14px 16px 14px 48px;
        background: white;
        border: 1px solid rgba(59, 130, 246, 0.2);
        border-radius: 20px;
        font-size: 14px;
        font-weight: 500;
        transition: all 0.3s;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
    }

    .dark .search-input {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.1);
        color: white;
    }

    .search-input:focus {
        outline: none;
        border-color: #3b82f6;
        box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1), 0 10px 20px -5px rgba(59, 130, 246, 0.1);
    }

    /* Facility Card Premium Look */
    .facility-card {
        padding: 20px;
        border-radius: 24px;
        margin-bottom: 16px;
        cursor: pointer;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        border: 1px solid transparent;
        background: white;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.02);
    }

    .dark .facility-card {
        background: rgba(255, 255, 255, 0.03);
        border-color: rgba(255, 255, 255, 0.05);
    }

    .facility-card:hover {
        background: white;
        transform: scale(1.02) translateX(5px);
        box-shadow: 0 20px 30px rgba(0, 0, 0, 0.06);
        border-color: rgba(59, 130, 246, 0.3);
    }

    .dark .facility-card:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(59, 130, 246, 0.5);
    }

    .facility-card.active {
        background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
        border-color: #3b82f6;
        box-shadow: 0 15px 30px rgba(59, 130, 246, 0.15);
    }

    .dark .facility-card.active {
        background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(30, 58, 138, 0.3) 100%);
        border-color: #3b82f6;
    }

    .facility-icon {
        width: 56px;
        height: 56px;
        border-radius: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        flex-shrink: 0;
        transition: transform 0.3s;
    }

    .facility-card:hover .facility-icon {
        transform: rotate(10deg) scale(1.1);
    }

    /* Popup Enhancements */
    .leaflet-popup-content-wrapper {
        border-radius: 24px;
        padding: 0;
        overflow: hidden;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    }

    .popup-content {
        width: 280px;
    }

    .popup-img {
        width: 100%;
        height: 140px;
        object-fit: cover;
    }

    .popup-body {
        padding: 20px;
    }

    .popup-tag {
        display: inline-block;
        padding: 4px 10px;
        background: #eff6ff;
        color: #3b82f6;
        border-radius: 8px;
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        margin-bottom: 8px;
    }

    .popup-title {
        font-weight: 800;
        font-size: 18px;
        color: #1e293b;
        margin-bottom: 6px;
        line-height: 1.2;
    }

    .popup-text {
        font-size: 13px;
        color: #64748b;
        margin-bottom: 16px;
    }

    .popup-btn {
        display: block;
        width: 100%;
        padding: 10px;
        background: #1e3a8a;
        color: white;
        text-align: center;
        border-radius: 12px;
        font-weight: 700;
        font-size: 13px;
        text-decoration: none;
        transition: all 0.3s;
        border: none;
        cursor: pointer;
    }

    .popup-btn:hover {
        background: #1e40af;
        transform: translateY(-2px);
    }

    /* Custom Scrollbar */
    .custom-scrollbar::-webkit-scrollbar {
        width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
        background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
        background: rgba(0, 0, 0, 0.1);
        border-radius: 10px;
    }
    .dark .custom-scrollbar::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.1);
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: rgba(0, 0, 0, 0.2);
    }

    /* Mobile Responsive */
    @media (max-width: 991px) {
        .map-interface {
            flex-direction: column;
            height: auto;
        }
        .map-sidebar {
            width: 100%;
            height: 400px;
            border-left: none;
            border-top: 1px solid var(--glass-border);
        }
        #map {
            height: 400px;
        }
    }
    /* Modal Styles */
    .facility-modal {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }

    .facility-modal.active {
        display: flex;
    }

    .modal-overlay {
        position: absolute;
        inset: 0;
        background: rgba(15, 23, 42, 0.8);
        backdrop-filter: blur(8px);
        opacity: 0;
        transition: opacity 0.4s;
    }

    .facility-modal.active .modal-overlay {
        opacity: 1;
    }

    .modal-container {
        position: relative;
        width: 100%;
        max-width: 800px;
        background: white;
        border-radius: 32px;
        overflow: hidden;
        box-shadow: 0 50px 100px rgba(0, 0, 0, 0.3);
        transform: scale(0.9) translateY(20px);
        opacity: 0;
        transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .dark .modal-container {
        background: #1e293b;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .facility-modal.active .modal-container {
        transform: scale(1) translateY(0);
        opacity: 1;
    }

    .modal-image-wrapper {
        height: 350px;
        position: relative;
        background: #f1f5f9;
    }

    .modal-image {
        width: 100%;
        height: 100%;
        object-cover: cover;
    }

    .modal-close {
        position: absolute;
        top: 20px;
        right: 20px;
        width: 44px;
        height: 44px;
        background: white;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #1e293b;
        cursor: pointer;
        z-index: 10;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        transition: all 0.3s;
    }

    .modal-close:hover {
        transform: rotate(90deg) scale(1.1);
        background: #ef4444;
        color: white;
    }

    .modal-content {
        padding: 40px;
    }

    .modal-tag {
        display: inline-flex;
        padding: 6px 16px;
        border-radius: 99px;
        font-size: 11px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 20px;
    }

    .modal-title {
        font-size: 32px;
        font-weight: 900;
        color: #1e293b;
        margin-bottom: 16px;
        letter-spacing: -0.5px;
    }

    .dark .modal-title {
        color: white;
    }

    .modal-description {
        font-size: 16px;
        line-height: 1.8;
        color: #64748b;
        margin-bottom: 30px;
    }

    .dark .modal-description {
        color: #94a3b8;
    }

    .modal-meta {
        display: flex;
        gap: 20px;
        padding-top: 30px;
        border-top: 1px solid #f1f5f9;
    }

    .dark .modal-meta {
        border-color: rgba(255, 255, 255, 0.05);
    }

    .meta-item {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        font-weight: 600;
        color: #475569;
    }

    .dark .meta-item {
        color: #cbd5e1;
    }

    .meta-icon {
        width: 32px;
        height: 32px;
        background: #f1f5f9;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #3b82f6;
    }

    .dark .meta-icon {
        background: rgba(255, 255, 255, 0.05);
    }
</style>
@endpush

@section('content')
{{-- Hero Section --}}
<section class="relative pt-8 pb-20 md:pt-12 md:pb-28 bg-gradient-hero overflow-hidden map-hero">
    <div class="absolute inset-0 bg-grid-pattern opacity-20"></div>
    
    {{-- Decorative Blobs --}}
    <div class="absolute -top-24 -left-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[100px] animate-pulse"></div>
    <div class="absolute top-1/2 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[100px]"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {{-- Breadcrumbs --}}
        <div class="reveal">
            <x-breadcrumbs :links="[
                ['title' => 'Peta Kampus', 'url' => '#']
            ]" />
        </div>

        <div class="text-center mt-12 reveal">
            <span class="inline-flex items-center px-4 py-1.5 bg-white/10 backdrop-blur-md text-blue-100 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20 mb-6">📍 Peta Interaktif</span>
            <h1 class="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight">Peta Kampus</h1>
            <p class="text-blue-100/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Jelajahi setiap sudut kampus Politeknik Krakatau dengan mudah dan cepat melalui peta interaktif kami.
            </p>
        </div>
    </div>
</section>


{{-- Map Wrapper --}}
<div class="w-full max-w-[1400px] mx-auto px-6 md:px-12 map-wrapper">
    <div class="map-interface shadow-2xl">
        {{-- Map --}}
        <div id="map" style="width: 100%; height: 750px; min-height: 500px; background: #f1f5f9;"></div>

        {{-- Sidebar --}}
        <div class="map-sidebar">
            <div class="sidebar-header">
                <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Eksplorasi Fasilitas</h3>
                <div class="search-box">
                    <svg class="search-icon w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                    <input type="text" id="facilitySearch" class="search-input" placeholder="Cari gedung, lab, kantin...">
                </div>
            </div>
            
            <div class="sidebar-content custom-scrollbar" id="facilityList">
                <div id="noResults" class="hidden text-center py-12 px-6">
                    <div class="text-4xl mb-4">🔍</div>
                    <p class="text-slate-500 text-sm">Fasilitas tidak ditemukan. Coba kata kunci lain.</p>
                </div>

                @forelse($facilities as $facility)
                    <div class="facility-card" 
                         data-title="{{ strtolower($facility->title) }}"
                         onclick="focusMarker({{ $facility->latitude }}, {{ $facility->longitude }}, {{ $loop->index }})">
                        <div class="flex items-center gap-4">
                            <div class="facility-icon shadow-sm" 
                                 style="background: {{ $facility->bg_color ?? '#eff6ff' }}; color: {{ $facility->color ?? '#3b82f6' }}">
                                <i class="{{ $facility->icon ?? 'fas fa-building' }}"></i>
                            </div>
                            <div class="flex-grow min-w-0">
                                <h4 class="font-bold text-slate-900 dark:text-white mb-0.5 truncate text-[15px]">{{ $facility->title }}</h4>
                                <p class="text-[11px] text-slate-500 truncate flex items-center gap-1 font-medium">
                                    <span class="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                                    {{ $facility->location_name ?? 'Area Utama' }}
                                </p>
                            </div>
                            <div class="text-slate-300">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                            </div>
                        </div>
                    </div>
                @empty
                    <div class="text-center py-12 opacity-50">
                        <span class="text-4xl mb-4 block">📍</span>
                        <p class="text-sm">Data belum tersedia</p>
                    </div>
                @endforelse
            </div>
        </div>
    </div>
</div>

{{-- Facility Detail Modal --}}
<div id="facilityModal" class="facility-modal">
    <div class="modal-overlay" onclick="closeFacilityModal()"></div>
    <div class="modal-container">
        <div class="modal-close" onclick="closeFacilityModal()">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </div>
        <div class="modal-image-wrapper">
            <img id="modalImg" src="" class="modal-image" alt="Facility">
            <div id="modalPlaceholder" class="hidden w-full h-full"></div>
        </div>
        <div class="modal-content">
            <span id="modalTag" class="modal-tag">Facility</span>
            <h2 id="modalTitle" class="modal-title">Nama Fasilitas</h2>
            <p id="modalDescription" class="modal-description">Deskripsi lengkap mengenai fasilitas ini akan ditampilkan di sini.</p>
            
            <div class="modal-meta">
                <div class="meta-item">
                    <div class="meta-icon">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    </div>
                    <span id="modalLocation">Lokasi Kampus</span>
                </div>
                <div class="meta-item">
                    <div class="meta-icon">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    </div>
                    <span>Terverifikasi</span>
                </div>
            </div>
        </div>
    </div>
</div>

@endsection

@push('scripts')
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
<script>
    // Theme configuration
    const isDark = document.documentElement.classList.contains('dark');
    const tileUrl = isDark 
        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
        : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

    // Initialize map
    const map = L.map('map', {
        zoomControl: false,
        attributionControl: false,
        fadeAnimation: true,
        markerZoomAnimation: true
    }).setView([-5.9934, 106.0245], 17);

    // Primary layer
    const baseLayer = L.tileLayer(tileUrl, {
        maxZoom: 20,
        subdomains: 'abcd',
    }).addTo(map);

    // Fallback layer in case primary fails to load tiles
    baseLayer.on('tileerror', function() {
        console.warn('Primary tiles failed, switching to fallback');
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    });

    L.control.zoom({
        position: 'bottomleft'
    }).addTo(map);

    const markers = [];
    const facilityData = @json($facilities);

    // Custom Icon Function
    function createCustomIcon(color) {
        return L.divIcon({
            html: `<div style="background: ${color}; width: 34px; height: 34px; border-radius: 50%; border: 4px solid white; box-shadow: 0 8px 15px rgba(0,0,0,0.25); display: flex; align-items: center; justify-content: center;">
                    <div style="width: 10px; height: 10px; background: white; border-radius: 50%; box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);"></div>
                   </div>`,
            className: 'custom-marker',
            iconSize: [34, 34],
            iconAnchor: [17, 17]
        });
    }

    facilityData.forEach((facility, index) => {
        if (facility.latitude && facility.longitude) {
            const hasImage = facility.image;
            const popupContent = `
                <div class="popup-content">
                    ${hasImage ? 
                        `<img src="/storage/${facility.image}" class="popup-img" onerror="this.src='https://via.placeholder.com/600x400?text=Image+Not+Found'">` : 
                        `<div class="w-full h-32 flex items-center justify-center" style="background: linear-gradient(135deg, ${facility.bg_color || '#eff6ff'}, #fff)">
                            <i class="${facility.icon || 'fas fa-building'} text-4xl" style="color: ${facility.color || '#3b82f6'}"></i>
                         </div>`
                    }
                    <div class="popup-body">
                        <span class="popup-tag" style="background: ${facility.bg_color || '#eff6ff'}; color: ${facility.color || '#3b82f6'}">Facility</span>
                        <h3 class="popup-title">${facility.title}</h3>
                        <p class="popup-text">${facility.description ? facility.description.substring(0, 80) + '...' : 'Informasi detail mengenai gedung ini.'}</p>
                        <button onclick="openFacilityModal(${index})" class="popup-btn w-full text-center">Detail Selengkapnya</button>
                    </div>
                </div>
            `;

            const marker = L.marker([facility.latitude, facility.longitude], {
                icon: createCustomIcon(facility.color || '#3b82f6')
            }).addTo(map)
                .bindPopup(popupContent, {
                    maxWidth: 300,
                    className: 'custom-leaflet-popup'
                });
            
            markers.push(marker);
        }
    });

    function focusMarker(lat, lng, index) {
        map.flyTo([lat, lng], 19, {
            duration: 1.5,
            easeLinearity: 0.25
        });
        
        setTimeout(() => {
            markers[index].openPopup();
        }, 1000);
        
        // Update active state in list
        const cards = document.querySelectorAll('.facility-card');
        cards.forEach((item, idx) => {
            if (idx === index) {
                item.classList.add('active');
                item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                item.classList.remove('active');
            }
        });
    }

    // Search Functionality
    const facilitySearchInput = document.getElementById('facilitySearch');
    const noResults = document.getElementById('noResults');
    
    if (facilitySearchInput) {
        facilitySearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.facility-card');
            let found = 0;
            
            cards.forEach(card => {
                const title = card.getAttribute('data-title');
                if (title.includes(query)) {
                    card.style.display = 'block';
                    found++;
                } else {
                    card.style.display = 'none';
                }
            });

            if (found === 0) {
                noResults.classList.remove('hidden');
            } else {
                noResults.classList.add('hidden');
            }
        });
    }

    // Auto-resize
    setTimeout(() => { map.invalidateSize(); }, 100);
    setTimeout(() => { map.invalidateSize(); }, 500);
    setTimeout(() => { map.invalidateSize(); }, 1000);

    // Modal Functions
    const modal = document.getElementById('facilityModal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalTag = document.getElementById('modalTag');
    const modalDesc = document.getElementById('modalDescription');
    const modalLoc = document.getElementById('modalLocation');

    window.openFacilityModal = function(index) {
        const facility = facilityData[index];
        
        // Image Logic: If data has image, use it. If not, use a themed placeholder, NOT a generic mockup.
        if (facility.image) {
            modalImg.src = `/storage/${facility.image}`;
            modalImg.classList.remove('hidden');
            document.getElementById('modalPlaceholder').classList.add('hidden');
        } else {
            modalImg.classList.add('hidden');
            const placeholder = document.getElementById('modalPlaceholder');
            placeholder.classList.remove('hidden');
            placeholder.style.background = `linear-gradient(135deg, ${facility.bg_color || '#eff6ff'}, #fff)`;
            placeholder.innerHTML = `<div class="flex flex-col items-center justify-center h-full">
                <i class="${facility.icon || 'fas fa-building'} text-6xl" style="color: ${facility.color || '#3b82f6'}"></i>
                <p class="mt-4 text-sm font-bold opacity-40 uppercase tracking-widest" style="color: ${facility.color || '#3b82f6'}">No Photo Available</p>
            </div>`;
        }

        modalTitle.innerText = facility.title;
        modalTag.innerText = 'Campus Facility';
        modalTag.style.background = facility.bg_color || '#eff6ff';
        modalTag.style.color = facility.color || '#3b82f6';
        modalDesc.innerHTML = facility.description || 'Fasilitas Politeknik Krakatau yang mendukung kenyamanan dan efisiensi kegiatan akademik bagi seluruh mahasiswa dan dosen.';
        modalLoc.innerText = facility.location_name || 'Main Campus';
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    };

    window.closeFacilityModal = function() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeFacilityModal();
    });

    // Fade in effect for cards
    document.querySelectorAll('.facility-card').forEach((el, i) => {
        setTimeout(() => {
            el.classList.add('active-reveal');
        }, i * 50);
    });
</script>
@endpush
