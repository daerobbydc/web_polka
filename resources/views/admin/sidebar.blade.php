<!-- Admin Sidebar Component -->
<div id="sidebar" class="fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 text-white shadow-2xl transform transition-transform duration-300 ease-in-out -translate-x-full lg:translate-x-0">
    <!-- Header - Sticky -->
    <div class="sticky top-0 z-10 p-6 border-b border-blue-700 bg-gradient-to-r from-blue-900 to-blue-800">
        <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                </div>
                <div class="min-w-0">
                    <h2 class="text-lg font-bold truncate">Admin Panel</h2>
                    <p class="text-xs text-blue-200 truncate">Politeknik Krakatau</p>
                </div>
            </div>
            <!-- Close button for mobile -->
            <button id="sidebar-close" class="lg:hidden p-2 rounded-lg hover:bg-blue-700 transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    </div>

    <!-- Navigation - Scrollable -->
    <nav class="overflow-y-auto h-[calc(100vh-88px)] py-4 px-3 scrollbar-thin scrollbar-thumb-blue-600 scrollbar-track-transparent">
        <!-- Dashboard -->
        <a href="{{ route('admin.dashboard') }}" class="nav-item flex items-center px-3 py-2.5 text-blue-200 hover:bg-blue-700 hover:text-white rounded-lg mb-1 transition-all duration-200 {{ request()->routeIs('admin.dashboard') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
            <svg class="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"></path>
            </svg>
            <span class="truncate">Dashboard</span>
        </a>

        <!-- Konten & Informasi -->
        <div class="mb-1">
            <button type="button" class="sidebar-dropdown w-full flex items-center justify-between px-3 py-2.5 text-blue-200 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200" data-dropdown="konten">
                <div class="flex items-center">
                    <svg class="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    <span class="truncate">Konten & Informasi</span>
                </div>
                <svg class="w-4 h-4 transform transition-transform duration-200 dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="dropdown-konten" class="dropdown-content hidden mt-1 ml-4 space-y-0.5 border-l-2 border-blue-700 pl-3">
                <a href="{{ route('admin.news.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.news.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                    </svg>
                    <span class="truncate">Berita</span>
                </a>
                <a href="{{ route('admin.announcements.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.announcements.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path>
                    </svg>
                    <span class="truncate">Pengumuman</span>
                </a>
                <a href="{{ route('admin.programs.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.programs.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                    </svg>
                    <span class="truncate">Program Studi</span>
                </a>
                <a href="{{ route('admin.partners.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.partners.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                    <span class="truncate">Partner</span>
                </a>
                <a href="{{ route('admin.services.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.services.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <span class="truncate">Layanan</span>
                </a>
                <a href="{{ route('admin.facilities.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.facilities.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                    </svg>
                    <span class="truncate">Fasilitas</span>
                </a>
                <a href="{{ route('admin.alumni-testimonials.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.alumni-testimonials.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                    </svg>
                    <span class="truncate">Testimoni Alumni</span>
                </a>
            </div>
        </div>

        <!-- Akademik -->
        <div class="mb-1">
            <button type="button" class="sidebar-dropdown w-full flex items-center justify-between px-3 py-2.5 text-blue-200 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200" data-dropdown="akademik">
                <div class="flex items-center">
                    <svg class="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                    </svg>
                    <span class="truncate">Akademik</span>
                </div>
                <svg class="w-4 h-4 transform transition-transform duration-200 dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="dropdown-akademik" class="dropdown-content hidden mt-1 ml-4 space-y-0.5 border-l-2 border-blue-700 pl-3">
                <a href="{{ route('admin.academic-calendars.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.academic-calendars.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <span class="truncate">Kalender Akademik</span>
                </a>
                <a href="{{ route('admin.course-schedules.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.course-schedules.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span class="truncate">Jadwal Kuliah</span>
                </a>
                <a href="{{ route('admin.lecturers.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.lecturers.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                    <span class="truncate">Dosen</span>
                </a>
                <a href="{{ route('admin.scholarships.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.scholarships.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                    </svg>
                    <span class="truncate">Program Beasiswa</span>
                </a>
            </div>
        </div>

        <!-- Kontak & Dukungan -->
        <div class="mb-1">
            <button type="button" class="sidebar-dropdown w-full flex items-center justify-between px-3 py-2.5 text-blue-200 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200" data-dropdown="kontak">
                <div class="flex items-center">
                    <svg class="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                    <span class="truncate">Kontak & Dukungan</span>
                </div>
                <svg class="w-4 h-4 transform transition-transform duration-200 dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="dropdown-kontak" class="dropdown-content hidden mt-1 ml-4 space-y-0.5 border-l-2 border-blue-700 pl-3">
                <a href="{{ route('admin.contacts.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.contacts.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                    <span class="truncate">Kontak</span>
                </a>
                <a href="{{ route('admin.contact-infos.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.contact-infos.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <span class="truncate">Info Kontak</span>
                </a>
            </div>
        </div>

        <!-- Pengaturan Sistem -->
        <div class="mb-1">
            <button type="button" class="sidebar-dropdown w-full flex items-center justify-between px-3 py-2.5 text-blue-200 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200" data-dropdown="pengaturan">
                <div class="flex items-center">
                    <svg class="w-5 h-5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <span class="truncate">Pengaturan Sistem</span>
                </div>
                <svg class="w-4 h-4 transform transition-transform duration-200 dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div id="dropdown-pengaturan" class="dropdown-content hidden mt-1 ml-4 space-y-0.5 border-l-2 border-blue-700 pl-3">
                <a href="{{ route('admin.menus.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.menus.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
                    </svg>
                    <span class="truncate">Menu</span>
                </a>
                <a href="{{ route('admin.pages.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.pages.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                    <span class="truncate">Halaman</span>
                </a>
                <a href="{{ route('admin.settings.index') }}" class="nav-item flex items-center px-3 py-2 text-sm text-blue-300 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-200 {{ request()->routeIs('admin.settings.*') ? 'bg-blue-700 text-white shadow-lg' : '' }}">
                    <svg class="w-4 h-4 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                    <span class="truncate">Pengaturan Aplikasi</span>
                </a>
            </div>
        </div>
    </nav>
</div>

<!-- Mobile Sidebar Overlay -->
<div id="sidebar-overlay" class="fixed inset-0 bg-black bg-opacity-50 z-40 hidden lg:hidden transition-opacity duration-300"></div>

<style>
    /* Custom scrollbar for sidebar */
    .scrollbar-thin::-webkit-scrollbar {
        width: 5px;
    }
    .scrollbar-thin::-webkit-scrollbar-track {
        background: transparent;
    }
    .scrollbar-thin::-webkit-scrollbar-thumb {
        background-color: rgba(59, 130, 246, 0.5);
        border-radius: 20px;
    }
    .scrollbar-thin::-webkit-scrollbar-thumb:hover {
        background-color: rgba(59, 130, 246, 0.8);
    }

    /* Firefox scrollbar */
    .scrollbar-thin {
        scrollbar-width: thin;
        scrollbar-color: rgba(59, 130, 246, 0.5) transparent;
    }

    /* Active dropdown rotation */
    .sidebar-dropdown.active .dropdown-arrow {
        transform: rotate(180deg);
    }

    /* Smooth transitions */
    .nav-item {
        position: relative;
        overflow: hidden;
    }

    .nav-item::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        height: 100%;
        width: 3px;
        background: #60a5fa;
        transform: scaleY(0);
        transition: transform 0.2s ease;
    }

    .nav-item:hover::before,
    .nav-item.bg-blue-700::before {
        transform: scaleY(1);
    }
</style>

<script>
    // Dropdown functionality
    document.querySelectorAll('.sidebar-dropdown').forEach(dropdown => {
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

    // Mobile sidebar toggle
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const sidebarClose = document.getElementById('sidebar-close');

    // Open sidebar (add this function to your mobile menu button)
    function openSidebar() {
        sidebar.classList.remove('-translate-x-full');
        sidebarOverlay.classList.remove('hidden');
        setTimeout(() => sidebarOverlay.classList.remove('opacity-0'), 10);
        document.body.style.overflow = 'hidden';
    }

    // Close sidebar
    function closeSidebar() {
        sidebar.classList.add('-translate-x-full');
        sidebarOverlay.classList.add('opacity-0');
        setTimeout(() => sidebarOverlay.classList.add('hidden'), 300);
        document.body.style.overflow = '';
    }

    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeSidebar);
    }

    // Auto-expand dropdown if child is active
    document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('.dropdown-content').forEach(content => {
            if (content.querySelector('.bg-blue-700')) {
                content.classList.remove('hidden');
                const dropdownId = content.id.replace('dropdown-', '');
                const dropdown = document.querySelector(`[data-dropdown="${dropdownId}"]`);
                if (dropdown) dropdown.classList.add('active');
            }
        });
    });

    // Close sidebar on window resize to desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 1024) {
            sidebar.classList.remove('-translate-x-full');
            sidebarOverlay.classList.add('hidden');
            document.body.style.overflow = '';
        }
    });
</script>