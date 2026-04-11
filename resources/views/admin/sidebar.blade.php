<!-- Admin Sidebar Component -->
<div id="sidebar" class="fixed inset-y-0 left-0 z-50 w-72 bg-[#0f172a] text-slate-400 shadow-[20px_0_50px_rgba(0,0,0,0.2)] transform transition-transform duration-500 ease-in-out -translate-x-full lg:translate-x-0 border-r border-white/5 flex flex-col">
    
    {{-- Aksen Dekoratif --}}
    <div class="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent"></div>

    <!-- Header - Sticky -->
    <div class="p-8 border-b border-white/5 bg-[#0f172a]/80 backdrop-blur-md">
        <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
                <div class="relative group">
                    <div class="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                    <div class="relative w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden p-2 border border-white/10 shadow-2xl">
                        @php $logo = \App\Models\Setting::get('app_logo'); @endphp
                        @if($logo)
                            <img src="{{ asset('storage/' . $logo) }}" alt="Logo" class="w-full h-full object-contain">
                        @else
                            <span class="text-xl">🎓</span>
                        @endif
                    </div>
                </div>
                <div class="min-w-0">
                    <h2 class="text-sm font-black text-white uppercase tracking-[0.2em] leading-none mb-1">Admin</h2>
                    <p class="text-[10px] text-blue-400 font-bold uppercase tracking-widest opacity-80 truncate">Politeknik Krakatau</p>
                </div>
            </div>
            <!-- Close button for mobile -->
            <button id="sidebar-close" class="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    </div>

    <!-- Navigation - Scrollable -->
    <nav class="flex-grow overflow-y-auto py-6 px-4 space-y-2 scrollbar-premium">
        
        <div class="px-4 mb-4">
            <span class="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Menu Utama</span>
        </div>

        <!-- Dashboard -->
        <a href="{{ route('admin.dashboard') }}" class="nav-item-premium group flex items-center px-4 py-3 rounded-xl transition-all duration-300 {{ request()->routeIs('admin.dashboard') ? 'active' : '' }}">
            <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 mr-3 group-hover:bg-blue-600/20 transition-colors">
                <svg class="w-5 h-5 {{ request()->routeIs('admin.dashboard') ? 'text-blue-400' : 'text-slate-500 group-hover:text-blue-400' }}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
            </div>
            <span class="text-sm font-bold tracking-wide">Dashboard</span>
            @if(request()->routeIs('admin.dashboard'))
                <div class="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"></div>
            @endif
        </a>

        <!-- Menu Section: Konten -->
        <div class="space-y-1">
            <button type="button" class="sidebar-dropdown-premium w-full group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/5" data-dropdown="konten">
                <div class="flex items-center">
                    <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 mr-3 group-hover:bg-blue-600/20 transition-colors">
                        <svg class="w-5 h-5 text-slate-500 group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                        </svg>
                    </div>
                    <span class="text-sm font-bold tracking-wide">Publikasi Konten</span>
                </div>
                <svg class="w-4 h-4 transform transition-transform duration-300 dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="dropdown-konten" class="dropdown-content hidden mt-1 px-2 space-y-1">
                <a href="{{ route('admin.news.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.news.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Berita Kampus
                </a>
                <a href="{{ route('admin.announcements.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.announcements.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Pengumuman
                </a>
                <a href="{{ route('admin.pages.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.pages.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Halaman Statis
                </a>
                <a href="{{ route('admin.partners.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.partners.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Partner Kerjasama
                </a>
                <a href="{{ route('admin.facilities.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.facilities.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Fasilitas Kampus
                </a>
                <a href="{{ route('admin.downloads.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.downloads.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Download Center
                </a>
                <a href="{{ route('admin.alumni-testimonials.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.alumni-testimonials.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Testimoni Alumni
                </a>
            </div>
        </div>

        <!-- Menu Section: Akademik -->
        <div class="space-y-1">
            <button type="button" class="sidebar-dropdown-premium w-full group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/5" data-dropdown="akademik">
                <div class="flex items-center">
                    <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 mr-3 group-hover:bg-blue-600/20 transition-colors">
                        <svg class="w-5 h-5 text-slate-500 group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                        </svg>
                    </div>
                    <span class="text-sm font-bold tracking-wide">Data Akademik</span>
                </div>
                <svg class="w-4 h-4 transform transition-transform duration-300 dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="dropdown-akademik" class="dropdown-content hidden mt-1 px-2 space-y-1">
                <a href="{{ route('admin.programs.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.programs.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Program Studi
                </a>
                <a href="{{ route('admin.lecturers.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.lecturers.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Data Dosen
                </a>
                <a href="{{ route('admin.scholarships.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.scholarships.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Beasiswa
                </a>
                <a href="{{ route('admin.academic-calendars.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.academic-calendars.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Kalender Akademik
                </a>
            </div>
        </div>

        <!-- Menu Section: Struktur -->
        <div class="space-y-1">
            <button type="button" class="sidebar-dropdown-premium w-full group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/5" data-dropdown="struktur">
                <div class="flex items-center">
                    <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 mr-3 group-hover:bg-blue-600/20 transition-colors">
                        <svg class="w-5 h-5 text-slate-500 group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path>
                        </svg>
                    </div>
                    <span class="text-sm font-bold tracking-wide">Struktur Situs</span>
                </div>
                <svg class="w-4 h-4 transform transition-transform duration-300 dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="dropdown-struktur" class="dropdown-content hidden mt-1 px-2 space-y-1">
                <a href="{{ route('admin.menus.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.menus.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Manajemen Menu
                </a>
                <a href="{{ route('admin.services.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.services.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Layanan Digital
                </a>
            </div>
        </div>

        <!-- Menu Section: Support -->
        <div class="space-y-1">
            <button type="button" class="sidebar-dropdown-premium w-full group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/5" data-dropdown="support">
                <div class="flex items-center">
                    <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 mr-3 group-hover:bg-blue-600/20 transition-colors">
                        <svg class="w-5 h-5 text-slate-500 group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                    <span class="text-sm font-bold tracking-wide">Layanan Dukungan</span>
                </div>
                <svg class="w-4 h-4 transform transition-transform duration-300 dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="dropdown-support" class="dropdown-content hidden mt-1 px-2 space-y-1">
                <a href="{{ route('admin.contacts.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.contacts.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Kontak Masuk
                </a>
                <a href="{{ route('admin.tickets.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.tickets.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Tiket Pertanyaan
                </a>
                <a href="{{ route('admin.contact-infos.index') }}" class="flex items-center px-12 py-2.5 text-xs font-bold rounded-xl transition-all duration-300 {{ request()->routeIs('admin.contact-infos.*') ? 'text-blue-400 bg-blue-500/5' : 'text-slate-500 hover:text-white hover:bg-white/5' }}">
                    <span class="mr-3">•</span> Info Kontak
                </a>
            </div>
        </div>

        <div class="px-4 py-4 border-t border-white/5 mt-6">
            <span class="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Pengaturan</span>
        </div>

        <!-- Pengaturan Aplikasi -->
        <a href="{{ route('admin.settings.index') }}" class="nav-item-premium group flex items-center px-4 py-3 rounded-xl transition-all duration-300 {{ request()->routeIs('admin.settings.*') ? 'active' : '' }}">
            <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 mr-3 group-hover:bg-blue-600/20 transition-colors">
                <svg class="w-5 h-5 {{ request()->routeIs('admin.settings.*') ? 'text-blue-400' : 'text-slate-500 group-hover:text-blue-400' }}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
            </div>
            <span class="text-sm font-bold tracking-wide">Konfigurasi Sistem</span>
        </a>


    </nav>

    <!-- Bottom Profile Section -->
    <div class="p-6 border-t border-white/5 bg-slate-900/50">
        <div class="flex items-center space-x-3">
            <div class="relative">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black shadow-lg">
                    {{ substr(auth()->user()->name, 0, 1) }}
                </div>
                <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-[#0f172a] rounded-full"></div>
            </div>
            <div class="min-w-0">
                <p class="text-xs font-black text-white truncate leading-none mb-1">{{ auth()->user()->name }}</p>
                <p class="text-[9px] text-slate-500 font-bold uppercase tracking-widest truncate">{{ auth()->user()->role ?? 'Administrator' }}</p>
            </div>
            <div class="ml-auto flex items-center space-x-1">
                <a href="{{ route('admin.profile.edit') }}" class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 transition-all" title="Edit Profil">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                </a>
                <button onclick="document.getElementById('logout-form').submit()" class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all" title="Keluar">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                    </svg>
                </button>
            </div>
            <form id="logout-form" action="{{ route('logout') }}" method="POST" class="hidden">@csrf</form>
        </div>
    </div>
</div>

<!-- Mobile Sidebar Overlay -->
<div id="sidebar-overlay" class="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 hidden lg:hidden transition-opacity duration-500 opacity-0"></div>

<style>
    .scrollbar-premium::-webkit-scrollbar { width: 4px; }
    .scrollbar-premium::-webkit-scrollbar-track { background: transparent; }
    .scrollbar-premium::-webkit-scrollbar-thumb { background: rgba(59, 130, 246, 0.2); border-radius: 10px; }
    .scrollbar-premium::-webkit-scrollbar-thumb:hover { background: rgba(59, 130, 246, 0.4); }

    .nav-item-premium.active {
        background: linear-gradient(90deg, rgba(59, 130, 246, 0.1) 0%, transparent 100%);
        color: white;
        box-shadow: inset 4px 0 0 #3b82f6;
    }

    .sidebar-dropdown-premium.active {
        color: white;
    }

    .sidebar-dropdown-premium.active .dropdown-arrow {
        transform: rotate(180deg);
        color: #3b82f6;
    }

    /* Animation */
    @keyframes slideIn {
        from { opacity: 0; transform: translateX(-10px); }
        to { opacity: 1; transform: translateX(0); }
    }
    .dropdown-content a {
        animation: slideIn 0.3s ease-out forwards;
    }
</style>

<script>
    // Dropdown functionality
    document.querySelectorAll('.sidebar-dropdown-premium').forEach(dropdown => {
        dropdown.addEventListener('click', function() {
            const targetId = this.getAttribute('data-dropdown');
            const content = document.getElementById('dropdown-' + targetId);
            const arrow = this.querySelector('.dropdown-arrow');

            // Toggle current dropdown
            if (content.classList.contains('hidden')) {
                content.classList.remove('hidden');
                this.classList.add('active');
            } else {
                content.classList.add('hidden');
                this.classList.remove('active');
            }
        });
    });

    // Mobile sidebar toggle functions
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    function openSidebar() {
        sidebar.classList.remove('-translate-x-full');
        sidebarOverlay.classList.remove('hidden');
        setTimeout(() => sidebarOverlay.classList.replace('opacity-0', 'opacity-100'), 10);
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        sidebar.classList.add('-translate-x-full');
        sidebarOverlay.classList.replace('opacity-100', 'opacity-0');
        setTimeout(() => sidebarOverlay.classList.add('hidden'), 500);
        document.body.style.overflow = '';
    }

    document.getElementById('sidebar-close')?.addEventListener('click', closeSidebar);
    sidebarOverlay?.addEventListener('click', closeSidebar);

    // Auto-expand active dropdowns
    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('.dropdown-content').forEach(content => {
            if (content.querySelector('.text-blue-400')) {
                content.classList.remove('hidden');
                const dropdownId = content.id.replace('dropdown-', '');
                document.querySelector(`[data-dropdown="${dropdownId}"]`)?.classList.add('active');
            }
        });
    });
</script>
