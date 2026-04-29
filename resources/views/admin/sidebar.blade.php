<!-- Admin Sidebar Component -->
<div id="sidebar" class="fixed inset-y-0 left-0 z-[60] w-72 bg-[#0a0f1c] text-slate-400 shadow-[20px_0_80px_rgba(0,0,0,0.5)] transform transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] -translate-x-full lg:translate-x-0 border-r border-white/5 flex flex-col overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
    
    {{-- Decorative Accents --}}
    <div class="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-indigo-500/0 via-indigo-500/40 to-indigo-500/0"></div>
    <div class="absolute -top-40 -left-40 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

    <!-- Header Branding -->
    <div class="px-7 py-9 border-b border-white/5 relative bg-[#0a0f1c]/80 backdrop-blur-xl">
        <div class="flex items-center gap-4">
            <div class="relative flex-shrink-0 group">
                <div class="absolute -inset-1.5 bg-gradient-to-tr from-indigo-600 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-700"></div>
                <div class="relative w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center p-2 border border-white/10 shadow-2xl transition-transform duration-500 group-hover:scale-110">
                    @php $logo = trim(\App\Models\Setting::get('app_logo') ?? ''); @endphp
                    @if(!empty($logo))
                        <img src="{{ asset('storage/' . $logo) }}" alt="Logo" class="w-full h-full object-contain">
                    @else
                        <span class="text-2xl">🎓</span>
                    @endif
                </div>
            </div>
            <div class="min-w-0">
                <h2 class="text-sm font-black text-white uppercase tracking-[0.3em] leading-none mb-1.5 font-['Outfit']">WebsiteQ</h2>
                <div class="flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    <p class="text-[9px] text-indigo-400 font-black uppercase tracking-widest opacity-80 truncate">Admin Terminal</p>
                </div>
            </div>
        </div>

        <!-- Mobile Close Button -->
        <button id="sidebar-close" class="lg:hidden absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-rose-500/20 hover:text-rose-500 text-white transition-all duration-300">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
    </div>

    <!-- Navigation Area -->
    <nav class="flex-grow overflow-y-auto py-8 px-4 space-y-1.5 scrollbar-thin scrollbar-thumb-white/5 scrollbar-track-transparent">
        
        <!-- Section: Core -->
        <div class="px-4 mb-4 mt-2">
            <span class="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em] block mb-1">General Control</span>
            <div class="w-6 h-0.5 bg-indigo-500/30 rounded-full"></div>
        </div>

        <!-- Dashboard -->
        <a href="{{ route('admin.dashboard') }}" 
           class="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative overflow-hidden
                  {{ request()->routeIs('admin.dashboard') ? 'bg-indigo-600/10 text-white shadow-[inset_0_0_20px_rgba(79,70,229,0.1)]' : 'text-slate-400 hover:text-white hover:bg-white/[0.03]' }}">
            
            <div class="w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-300 
                        {{ request()->routeIs('admin.dashboard') ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/40' : 'bg-white/[0.03] text-slate-500 group-hover:text-indigo-400 group-hover:scale-110' }}">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            </div>
            <span class="font-bold text-sm tracking-wide">Main Dashboard</span>
            
            @if(request()->routeIs('admin.dashboard'))
                <div class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-indigo-500 rounded-full shadow-[0_0_10px_#6366f1]"></div>
            @endif
        </a>

        <!-- Section: Content -->
        <div class="pt-6 px-4 mb-4">
            <span class="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em] block mb-1">Publishing</span>
            <div class="w-6 h-0.5 bg-indigo-500/30 rounded-full"></div>
        </div>

        <!-- Konten Dropdown -->
        <div class="space-y-1">
            <button type="button" data-dropdown="konten"
                    class="dropdown-btn w-full flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 group
                           {{ request()->routeIs('admin.news.*', 'admin.announcements.*', 'admin.pages.*', 'admin.partners.*', 'admin.facilities.*', 'admin.services.*', 'admin.alumni-testimonials.*') ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.03]' }}">
                <div class="flex items-center gap-3.5">
                    <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.03] transition-all duration-300
                                {{ request()->routeIs('admin.news.*', 'admin.announcements.*', 'admin.pages.*', 'admin.partners.*', 'admin.facilities.*', 'admin.services.*', 'admin.alumni-testimonials.*') ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-500 group-hover:text-indigo-400 group-hover:scale-110' }}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                    </div>
                    <span class="font-bold text-sm tracking-wide">Publikasi Konten</span>
                </div>
                <svg class="w-4 h-4 transition-transform duration-500 arrow-icon {{ request()->routeIs('admin.news.*', 'admin.announcements.*', 'admin.pages.*', 'admin.partners.*', 'admin.facilities.*', 'admin.services.*', 'admin.alumni-testimonials.*') ? 'rotate-180 text-indigo-500' : '' }}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            <div id="dropdown-konten" class="hidden pl-6 py-2 space-y-1">
                @php 
                    $links = [
                        ['route' => 'admin.news.index', 'label' => 'Berita Kampus', 'active' => 'admin.news.*'],
                        ['route' => 'admin.announcements.index', 'label' => 'Pengumuman', 'active' => 'admin.announcements.*'],
                        ['route' => 'admin.pages.index', 'label' => 'Halaman Statis', 'active' => 'admin.pages.*'],
                        ['route' => 'admin.menus.index', 'label' => 'Navigasi Menu', 'active' => 'admin.menus.*'],
                        ['route' => 'admin.partners.index', 'label' => 'Partner / Kerjasama', 'active' => 'admin.partners.*'],
                        ['route' => 'admin.facilities.index', 'label' => 'Fasilitas & Sarpras', 'active' => 'admin.facilities.*'],
                        ['route' => 'admin.services.index', 'label' => 'Layanan Digital', 'active' => 'admin.services.*'],
                        ['route' => 'admin.alumni-testimonials.index', 'label' => 'Testimoni Alumni', 'active' => 'admin.alumni-testimonials.*'],
                    ];
                @endphp
                @foreach($links as $link)
                    <a href="{{ route($link['route']) }}" 
                       class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl
                              {{ request()->routeIs($link['active']) ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                        <div class="w-1.5 h-1.5 rounded-full transition-all duration-300 {{ request()->routeIs($link['active']) ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700 group-hover:bg-slate-500' }}"></div>
                        {{ $link['label'] }}
                    </a>
                @endforeach
            </div>
        </div>

        <!-- Section: Data -->
        <div class="pt-6 px-4 mb-4">
            <span class="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em] block mb-1">Institutional</span>
            <div class="w-6 h-0.5 bg-indigo-500/30 rounded-full"></div>
        </div>

        <!-- Akademik Dropdown -->
        <div class="space-y-1">
            <button type="button" data-dropdown="akademik"
                    class="dropdown-btn w-full flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 group
                           {{ request()->routeIs('admin.programs.*', 'admin.lecturers.*', 'admin.academic-calendars.*', 'admin.scholarships.*', 'admin.downloads.*') ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.03]' }}">
                <div class="flex items-center gap-3.5">
                    <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.03] transition-all duration-300
                                {{ request()->routeIs('admin.programs.*', 'admin.lecturers.*', 'admin.academic-calendars.*', 'admin.scholarships.*', 'admin.downloads.*') ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-500 group-hover:text-indigo-400 group-hover:scale-110' }}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                    </div>
                    <span class="font-bold text-sm tracking-wide">Data Akademik</span>
                </div>
                <svg class="w-4 h-4 transition-transform duration-500 arrow-icon {{ request()->routeIs('admin.programs.*', 'admin.lecturers.*', 'admin.academic-calendars.*', 'admin.scholarships.*', 'admin.downloads.*') ? 'rotate-180 text-indigo-500' : '' }}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            <div id="dropdown-akademik" class="hidden pl-6 py-2 space-y-1">
                <a href="{{ route('admin.programs.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.programs.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.programs.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Program Studi
                </a>
                <a href="{{ route('admin.lecturers.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.lecturers.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.lecturers.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Data Dosen
                </a>
                <a href="{{ route('admin.academic-calendars.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.academic-calendars.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.academic-calendars.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Kalender Akademik
                </a>
                <a href="{{ route('admin.scholarships.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.scholarships.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.scholarships.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Info Beasiswa
                </a>
                <a href="{{ route('admin.downloads.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.downloads.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.downloads.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Download Center
                </a>
            </div>
        </div>

        <!-- Section: Communication -->
        <div class="pt-6 px-4 mb-4">
            <span class="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em] block mb-1">Interaction</span>
            <div class="w-6 h-0.5 bg-indigo-500/30 rounded-full"></div>
        </div>

        <!-- Kontak Dropdown -->
        <div class="space-y-1">
            <button type="button" data-dropdown="komunikasi"
                    class="dropdown-btn w-full flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 group
                           {{ request()->routeIs('admin.contacts.*', 'admin.contact-infos.*', 'admin.tickets.*') ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.03]' }}">
                <div class="flex items-center gap-3.5">
                    <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.03] transition-all duration-300
                                {{ request()->routeIs('admin.contacts.*', 'admin.contact-infos.*', 'admin.tickets.*') ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-500 group-hover:text-indigo-400 group-hover:scale-110' }}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
                    </div>
                    <span class="font-bold text-sm tracking-wide">Pesan & Tiket</span>
                </div>
                <svg class="w-4 h-4 transition-transform duration-500 arrow-icon {{ request()->routeIs('admin.contacts.*', 'admin.contact-infos.*', 'admin.tickets.*') ? 'rotate-180 text-indigo-500' : '' }}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            <div id="dropdown-komunikasi" class="hidden pl-6 py-2 space-y-1">
                <a href="{{ route('admin.contacts.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.contacts.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.contacts.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Pesan Masuk
                </a>
                <a href="{{ route('admin.tickets.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.tickets.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.tickets.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Tiket Support
                </a>
                <a href="{{ route('admin.contact-infos.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.contact-infos.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.contact-infos.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Informasi Kontak
                </a>
            </div>
        </div>

        <!-- Section: Config -->
        <div class="pt-6 px-4 mb-4">
            <span class="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em] block mb-1">System Control</span>
            <div class="w-6 h-0.5 bg-indigo-500/30 rounded-full"></div>
        </div>

        <!-- System Dropdown -->
        <div class="space-y-1">
            <button type="button" data-dropdown="system"
                    class="dropdown-btn w-full flex items-center justify-between gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-300 group
                           {{ request()->routeIs('admin.settings.*', 'admin.2fa.settings', 'admin.users.*', 'admin.audit-logs.*', 'admin.backups.*') ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-white/[0.03]' }}">
                <div class="flex items-center gap-3.5">
                    <div class="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.03] transition-all duration-300
                                {{ request()->routeIs('admin.settings.*', 'admin.2fa.settings', 'admin.users.*', 'admin.audit-logs.*', 'admin.backups.*') ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-500 group-hover:text-indigo-400 group-hover:scale-110' }}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path></svg>
                    </div>
                    <span class="font-bold text-sm tracking-wide">Pengaturan Sistem</span>
                </div>
                <svg class="w-4 h-4 transition-transform duration-500 arrow-icon {{ request()->routeIs('admin.settings.*', 'admin.2fa.settings', 'admin.users.*', 'admin.audit-logs.*', 'admin.backups.*') ? 'rotate-180 text-indigo-500' : '' }}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            <div id="dropdown-system" class="hidden pl-6 py-2 space-y-1">
                <a href="{{ route('admin.settings.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.settings.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.settings.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Konfigurasi Situs
                </a>
                <a href="{{ route('admin.2fa.settings') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.2fa.settings') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.2fa.settings') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Keamanan (2FA)
                </a>
                @role('admin')
                <a href="{{ route('admin.users.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.users.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.users.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Manajemen User
                </a>
                <a href="{{ route('admin.audit-logs.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.audit-logs.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.audit-logs.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Audit Trail
                </a>
                <a href="{{ route('admin.backups.index') }}" class="flex items-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl {{ request()->routeIs('admin.backups.*') ? 'text-indigo-400 bg-indigo-600/5' : 'text-slate-500 hover:text-white hover:bg-white/[0.03]' }}">
                    <div class="w-1.5 h-1.5 rounded-full {{ request()->routeIs('admin.backups.*') ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-slate-700' }}"></div> Backup Sistem
                </a>
                @endrole
            </div>
        </div>

    </nav>

    <!-- Sidebar Footer -->
    <div class="p-6 border-t border-white/5 bg-slate-950/40 backdrop-blur-2xl">
        <div class="flex items-center gap-3.5 mb-6">
            <div class="relative flex-shrink-0">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black shadow-lg border border-white/10 overflow-hidden text-lg">
                    @if(auth()->user()->avatar)
                        <img src="{{ auth()->user()->avatar }}" class="w-full h-full object-cover">
                    @else
                        {{ substr(auth()->user()->name, 0, 1) }}
                    @endif
                </div>
                <div class="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-[#0a0f1c] rounded-full"></div>
            </div>
            <div class="min-w-0">
                <p class="text-xs font-black text-white truncate leading-none mb-1.5">{{ auth()->user()->name }}</p>
                <div class="inline-flex px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20">
                    <p class="text-[8px] text-indigo-400 font-black uppercase tracking-[0.2em]">{{ auth()->user()->roles->first()?->name }}</p>
                </div>
            </div>
        </div>

        <div class="flex gap-2">
            <a href="/" target="_blank" class="flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-widest transition-all">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                Site
            </a>
            <button onclick="document.getElementById('logout-form').submit()" class="flex-1 flex items-center justify-center gap-2 px-3 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-all">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                Exit
            </button>
        </div>
        <form id="logout-form" action="{{ route('logout') }}" method="POST" class="hidden">@csrf</form>
    </div>
</div>

<!-- Overlay Background -->
<div id="sidebar-overlay" class="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 hidden lg:hidden opacity-0 transition-opacity duration-700"></div>

<script>
    // Robust Dropdown Logic without @apply dependencies
    document.querySelectorAll('.dropdown-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.dataset.dropdown;
            const container = document.getElementById('dropdown-' + id);
            const arrow = this.querySelector('.arrow-icon');
            const isOpen = !container.classList.contains('hidden');
            
            // Close all first for accordion effect
            document.querySelectorAll('[id^="dropdown-"]').forEach(c => c.classList.add('hidden'));
            document.querySelectorAll('.dropdown-btn').forEach(b => {
                b.classList.remove('text-white');
                b.querySelector('.arrow-icon')?.classList.remove('rotate-180', 'text-indigo-500');
            });

            if (!isOpen) {
                container.classList.remove('hidden');
                this.classList.add('text-white');
                arrow?.classList.add('rotate-180', 'text-indigo-500');
            }
        });
    });

    // Sidebar Toggle
    const sidebarEl = document.getElementById('sidebar');
    const overlayEl = document.getElementById('sidebar-overlay');

    window.openSidebar = () => {
        sidebarEl.classList.remove('-translate-x-full');
        overlayEl.classList.remove('hidden');
        setTimeout(() => overlayEl.classList.add('opacity-100'), 10);
    };

    window.closeSidebar = () => {
        sidebarEl.classList.add('-translate-x-full');
        overlayEl.classList.remove('opacity-100');
        setTimeout(() => overlayEl.classList.add('hidden'), 500);
    };

    document.getElementById('sidebar-close')?.addEventListener('click', window.closeSidebar);
    overlayEl?.addEventListener('click', window.closeSidebar);

    // Auto-open active dropdown on load
    document.addEventListener('DOMContentLoaded', () => {
        const activeLink = document.querySelector('[class*="bg-indigo-600/5"]');
        if (activeLink) {
            const dropdown = activeLink.closest('[id^="dropdown-"]');
            if (dropdown) {
                dropdown.classList.remove('hidden');
                const triggerId = dropdown.id.replace('dropdown-', '');
                const trigger = document.querySelector(`[data-dropdown="${triggerId}"]`);
                trigger?.classList.add('text-white');
                trigger?.querySelector('.arrow-icon')?.classList.add('rotate-180', 'text-indigo-500');
            }
        }
    });
</script>
