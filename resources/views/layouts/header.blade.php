@php
$menus = \App\Models\Menu::whereNull('parent_id')->orderBy('order')->with('children')->get();
$currentUrl = request()->url();

// Get settings from database
$siteName = \App\Models\Setting::get('app_name', 'Politeknik Krakatau');
$siteTagline = \App\Models\Setting::get('app_tagline', 'Pendidikan Vokasi Unggul');
$contactPhone = \App\Models\Setting::get('contact_phone', '(0254) 123456');
$contactEmail = \App\Models\Setting::get('contact_email', 'info@poltek-krakatau.ac.id');
$socialFacebook = \App\Models\Setting::get('social_facebook', '#');
$socialTwitter = \App\Models\Setting::get('social_twitter', '#');
$socialInstagram = \App\Models\Setting::get('social_instagram', '#');
$socialYoutube = \App\Models\Setting::get('social_youtube', '#');
@endphp

<header id="mainHeader" class="fixed top-0 left-0 right-0 z-[1030] transition-all duration-400 bg-transparent">
    {{-- Top Bar --}}
    <div class="hidden lg:block bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-900 border-b border-white/10">
        <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center py-1.5 text-xs">
                <div class="flex items-center gap-4">
                    <a href="tel:{{ preg_replace('/[^0-9]/', '', $contactPhone) }}" class="text-white/50 hover:text-white transition-colors flex items-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                        <span>{{ $contactPhone }}</span>
                    </a>
                    <a href="mailto:{{ $contactEmail }}" class="text-white/50 hover:text-white transition-colors flex items-center gap-2">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                        <span>{{ $contactEmail }}</span>
                    </a>
                </div>
                <div class="flex items-center gap-2">
                    @if($socialFacebook != '#')
                    <a href="{{ $socialFacebook }}" target="_blank" rel="noopener" class="w-7 h-7 rounded-md flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 transition-all hover:-translate-y-0.5" aria-label="Facebook">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </a>
                    @endif
                    @if($socialTwitter != '#')
                    <a href="{{ $socialTwitter }}" target="_blank" rel="noopener" class="w-7 h-7 rounded-md flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 transition-all hover:-translate-y-0.5" aria-label="Twitter">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                    </a>
                    @endif
                    @if($socialInstagram != '#')
                    <a href="{{ $socialInstagram }}" target="_blank" rel="noopener" class="w-7 h-7 rounded-md flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 transition-all hover:-translate-y-0.5" aria-label="Instagram">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/></svg>
                    </a>
                    @endif
                    @if($socialYoutube != '#')
                    <a href="{{ $socialYoutube }}" target="_blank" rel="noopener" class="w-7 h-7 rounded-md flex items-center justify-center text-white/60 hover:text-white hover:bg-white/15 transition-all hover:-translate-y-0.5" aria-label="YouTube">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    </a>
                    @endif
                </div>
            </div>
        </div>
    </div>

    {{-- Main Navigation --}}
    <nav class="py-2 md:py-3 bg-blue-900/95 backdrop-blur-lg">
        <div class="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between">
                {{-- Logo --}}
                <a class="flex items-center gap-2 md:gap-3 relative z-[2]" href="{{ url('/') }}">
                    <div class="relative group">
                        <div class="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
                            <img src="{{ $settings['app_logo'] ? asset('storage/' . $settings['app_logo']) : asset('storage/settings/dY4edacNnoAMODZTveofdADWQW9N76aENgEwsmne.png') }}"
                                 alt="{{ $siteName }}"
                                 class="w-full h-full object-contain rounded-lg"
                                 loading="eager">
                        </div>
                    </div>
                    <div class="hidden md:block">
                        <h1 class="text-base font-bold text-white leading-tight">{{ $siteName }}</h1>
                        <p class="text-xs text-white/80 leading-tight">{{ $siteTagline }}</p>
                    </div>
                    <div class="md:hidden">
                        <h1 class="text-[0.95rem] font-bold text-white">Politeknik</h1>
                        <p class="text-[0.7rem] text-white/80">Krakatau</p>
                    </div>
                </a>

                {{-- Mobile Menu Button --}}
                <button id="mobileMenuBtn" class="lg:hidden w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center touch-manipulation" type="button" aria-label="Toggle navigation">
                    <div class="w-6 h-4 relative flex flex-col justify-between">
                        <span class="line-1 block h-0.5 w-full bg-white rounded-full transition-all duration-300 origin-center"></span>
                        <span class="line-2 block h-0.5 w-full bg-white rounded-full transition-all duration-300"></span>
                        <span class="line-3 block h-0.5 w-full bg-white rounded-full transition-all duration-300 origin-center"></span>
                    </div>
                </button>

                {{-- Desktop Navigation --}}
                <div class="hidden lg:flex items-center gap-8">
                    <ul class="flex items-center gap-1">
                        @foreach($menus as $menu)
                            @if($menu->children && $menu->children->count() > 0)
                                @php
                                    $isActive = $menu->children->contains(function($child) use ($currentUrl) {
                                        return $child->url == $currentUrl || str_contains($currentUrl, $child->url);
                                    }) || $menu->url == $currentUrl;
                                @endphp
                                <li class="relative group" x-data="{ open: false }" @mouseenter="open = true" @mouseleave="open = false">
                                    <button class="flex items-center gap-1 py-2 px-3 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-all text-sm font-medium {{ $isActive ? 'bg-white/10' : '' }}" type="button">
                                        {{ $menu->name }}
                                        <svg class="w-3 h-3 transition-transform duration-300" :class="open ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                                    </button>
                                    {{-- Dropdown Menu --}}
                                    <div class="absolute top-full left-0 mt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
                                         x-show="open"
                                         x-transition:enter="transition ease-out duration-200"
                                         x-transition:enter-start="opacity-0 translate-y-1"
                                         x-transition:enter-end="opacity-100 translate-y-0"
                                         x-transition:leave="transition ease-in duration-150"
                                         x-transition:leave-start="opacity-100 translate-y-0"
                                         x-transition:leave-end="opacity-0 translate-y-1">
                                        <div class="dropdown-menu py-2">
                                            @foreach($menu->children as $child)
                                                @php
                                                    $childActive = $child->url == $currentUrl || str_contains($currentUrl, $child->url);
                                                @endphp
                                                <a class="dropdown-item {{ $childActive ? 'bg-blue-50 text-blue-700' : '' }}" href="{{ $child->url }}">
                                                    <span>{{ $child->name }}</span>
                                                </a>
                                            @endforeach
                                        </div>
                                    </div>
                                </li>
                            @else
                                @php
                                    $isActive = $menu->url == $currentUrl || ($menu->url != '/' && str_contains($currentUrl, $menu->url));
                                @endphp
                                <li>
                                    <a class="relative py-2 px-3 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-all text-sm font-medium {{ $isActive ? 'bg-white/10' : '' }}" href="{{ $menu->url }}">
                                        {{ $menu->name }}
                                        @if($isActive)
                                            <span class="absolute bottom-1 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full"></span>
                                        @endif
                                    </a>
                                </li>
                            @endif
                        @endforeach
                    </ul>
                </div>
            </div>
        </div>

    </nav>
</header>

{{-- Mobile Menu Overlay - Outside nav for proper z-index --}}
<div id="mobileMenu" class="mobile-menu-container">
    {{-- Close Button --}}
    <button id="mobileMenuClose" class="mobile-menu-close">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>

    {{-- Menu Header --}}
    <div class="mobile-menu-header">
        <h2 class="text-xl font-bold text-slate-800">Menu</h2>
    </div>

    <div class="mobile-menu-content">
        <ul class="mobile-menu-list">
            @foreach($menus as $menu)
                @if($menu->children && $menu->children->count() > 0)
                    @php
                        $isActive = $menu->children->contains(function($child) use ($currentUrl) {
                            return $child->url == $currentUrl || str_contains($currentUrl, $child->url);
                        }) || $menu->url == $currentUrl;
                    @endphp
                    <li class="mobile-menu-item">
                        <button class="mobile-dropdown-btn">
                            <span>{{ $menu->name }}</span>
                            <svg class="dropdown-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                        <ul class="mobile-dropdown hidden">
                            @foreach($menu->children as $child)
                                @php
                                    $childActive = $child->url == $currentUrl || str_contains($currentUrl, $child->url);
                                @endphp
                                <li>
                                    <a class="mobile-submenu-link {{ $childActive ? 'active' : '' }}" href="{{ $child->url }}">
                                        <span>{{ $child->name }}</span>
                                    </a>
                                </li>
                            @endforeach
                        </ul>
                    </li>
                @else
                    @php
                        $isActive = $menu->url == $currentUrl || ($menu->url != '/' && str_contains($currentUrl, $menu->url));
                    @endphp
                    <li class="mobile-menu-item">
                        <a class="mobile-menu-link {{ $isActive ? 'active' : '' }}" href="{{ $menu->url }}">
                            {{ $menu->name }}
                        </a>
                    </li>
                @endif
            @endforeach
        </ul>
    </div>
</div>

{{-- Spacer for fixed header --}}
<div class="header-spacer h-[72px] md:h-[76px]"></div>

<style>
    /* Mobile menu states */
    #mobileMenu.open {
        transform: translateX(0);
        opacity: 1;
        visibility: visible;
    }

    /* Hamburger animation */
    #mobileMenuBtn.active .line-1 {
        transform: rotate(45deg) translate(5px, 5px);
    }
    #mobileMenuBtn.active .line-2 {
        opacity: 0;
    }
    #mobileMenuBtn.active .line-3 {
        transform: rotate(-45deg) translate(5px, -5px);
    }

    /* Mega menu animation */
    @keyframes megaMenuFade {
        from { opacity: 0; transform: translateY(-10px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Header scrolled state handled by JS adding .header-scrolled class */
</style>
