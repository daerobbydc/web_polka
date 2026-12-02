import { useState, useEffect, useMemo } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

const ADMIN_QUICK_LINKS = [
    { label: 'Dashboard', group: 'Utama', href: '/admin' },
    { label: 'Berita & Artikel', group: 'Konten', href: '/admin/news' },
    { label: 'Pengumuman', group: 'Konten', href: '/admin/announcements' },
    { label: 'Halaman Statis', group: 'Konten', href: '/admin/pages' },
    { label: 'Menu Navigasi', group: 'Konten', href: '/admin/menus' },
    { label: 'Partner & Kerjasama', group: 'Konten', href: '/admin/partners' },
    { label: 'Fasilitas Kampus', group: 'Konten', href: '/admin/facilities' },
    { label: 'Layanan Kampus', group: 'Konten', href: '/admin/services' },
    { label: 'Testimoni Alumni', group: 'Konten', href: '/admin/alumni-testimonials' },
    { label: 'Konten Beranda', group: 'Konten', href: '/admin/beranda-konten' },
    { label: 'Konten Profil', group: 'Konten', href: '/admin/profil-konten' },
    { label: 'Struktur Organisasi', group: 'Konten', href: '/admin/struktur-organisasi' },
    { label: 'Program Studi', group: 'Akademik', href: '/admin/programs' },
    { label: 'Data Dosen', group: 'Akademik', href: '/admin/lecturers' },
    { label: 'Kalender Akademik', group: 'Akademik', href: '/admin/academic-calendar' },
    { label: 'Beasiswa', group: 'Akademik', href: '/admin/scholarships' },
    { label: 'Pusat Unduhan', group: 'Akademik', href: '/admin/downloads' },
    { label: 'Galeri Media', group: 'Utama', href: '/admin/media' },
    { label: 'Pesan Masuk', group: 'Komunikasi', href: '/admin/contacts' },
    { label: 'Tiket Support', group: 'Komunikasi', href: '/admin/tickets' },
    { label: 'Informasi Kontak', group: 'Komunikasi', href: '/admin/contact-infos' },
    { label: 'Konfigurasi Situs', group: 'Sistem', href: '/admin/settings' },
    { label: 'Keamanan (2FA)', group: 'Sistem', href: '/admin/2fa-settings' },
    { label: 'Manajemen User', group: 'Sistem', href: '/admin/users' },
    { label: 'Audit Trail', group: 'Sistem', href: '/admin/audit-logs' },
    { label: 'Backup Sistem', group: 'Sistem', href: '/admin/backups' },
    { label: 'Profil Saya', group: 'Akun', href: '/admin/profile' },
];

export default function AdminLayout({
    title = 'Dashboard',
    subtitle = 'Panel Administrasi Politeknik Krakatau',
    children,
}) {
    const { props, url: currentUrl } = usePage();
    const authUser = props.auth?.user || {};
    const settings = props.settings || {};
    const flash = props.flash || {};
    const adminNotifications = props.adminNotifications || { unreadContacts: 0, openTickets: 0 };
    const totalCommsBadge = (adminNotifications.unreadContacts || 0) + (adminNotifications.openTickets || 0);

    const [isDark, setIsDark] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [quickSearchOpen, setQuickSearchOpen] = useState(false);
    const [quickSearchQuery, setQuickSearchQuery] = useState('');
    const [openDropdowns, setOpenDropdowns] = useState({
        konten: false,
        akademik: false,
        komunikasi: false,
        system: false,
    });

    const filteredQuickLinks = useMemo(() => {
        const q = quickSearchQuery.trim().toLowerCase();
        if (!q) return ADMIN_QUICK_LINKS;
        return ADMIN_QUICK_LINKS.filter(
            (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
        );
    }, [quickSearchQuery]);

    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setQuickSearchOpen((prev) => !prev);
            } else if (e.key === 'Escape') {
                setQuickSearchOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    const toggleDropdown = (key) => {
        setOpenDropdowns((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const isRouteActive = (pattern) => {
        if (pattern === '/admin' && currentUrl === '/admin') return true;
        if (pattern !== '/admin' && currentUrl.startsWith(pattern)) return true;
        return false;
    };

    useEffect(() => {
        const darkMode =
            document.documentElement.classList.contains('dark') ||
            localStorage.getItem('color-theme') === 'dark' ||
            (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

        setIsDark(darkMode);
        if (darkMode) {
            document.documentElement.classList.add('dark');
        }

        setOpenDropdowns({
            konten: Boolean(
                currentUrl.match(/\/admin\/(news|announcements|pages|menus|partners|facilities|services|alumni-testimonials|profil-konten|beranda-konten|struktur-organisasi)/)
            ),
            akademik: Boolean(
                currentUrl.match(/\/admin\/(programs|lecturers|academic-calendar|scholarships|downloads)/)
            ),
            komunikasi: Boolean(currentUrl.match(/\/admin\/(contacts|contact-infos|tickets)/)),
            system: Boolean(currentUrl.match(/\/admin\/(settings|2fa-settings|users|audit-logs|backups)/)),
        });
    }, [currentUrl]);

    const toggleTheme = () => {
        const next = !isDark;
        setIsDark(next);
        if (next) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }
    };

    const logout = () => {
        router.post('/logout');
    };

    const navLinkClass = (pattern) =>
        `block px-3 py-1.5 text-xs font-medium rounded-xl transition-all ${
            isRouteActive(pattern)
                ? 'text-amber-300 bg-white/10 font-bold border-l-2 border-amber-400'
                : 'text-blue-100/70 hover:text-white hover:bg-white/[0.06]'
        }`;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans">
            <div className="flex min-h-screen">
                {/* Sidebar */}
                <aside
                    className={`fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-[#061844] via-[#071c4d] to-[#051336] border-r border-white/10 text-blue-100 flex flex-col transition-transform duration-300 ease-in-out ${
                        mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                    }`}
                >
                    {/* Brand Header */}
                    <div className="h-14 px-5 border-b border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center p-1.5 shadow-sm overflow-hidden flex-shrink-0">
                                {settings.app_logo ? (
                                    <img
                                        src={
                                            settings.app_logo.startsWith('http')
                                                ? settings.app_logo
                                                : `/storage/${settings.app_logo}`
                                        }
                                        alt="Logo"
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <span className="text-amber-400 text-base font-black">PK</span>
                                )}
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-sm font-black text-white truncate leading-tight tracking-tight">
                                    {settings.site_name || 'Politeknik Krakatau'}
                                </h2>
                                <p className="text-[10px] text-amber-300 font-bold uppercase tracking-wider truncate">Admin Portal</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setMobileSidebarOpen(false)}
                            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-xl text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
                            type="button"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex-grow overflow-y-auto px-3 py-4 space-y-1 scrollbar-thin">
                        <div className="px-3 pt-2 pb-1.5">
                            <span className="text-[10px] font-bold text-blue-200/50 uppercase tracking-widest">Utama</span>
                        </div>

                        <Link
                            href="/admin"
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                                isRouteActive('/admin')
                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                                    : 'text-blue-100/80 hover:text-white hover:bg-white/[0.08]'
                            }`}
                        >
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            <span>Dashboard</span>
                        </Link>

                        <Link
                            href="/admin/media"
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                                isRouteActive('/admin/media')
                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                                    : 'text-blue-100/80 hover:text-white hover:bg-white/[0.08]'
                            }`}
                        >
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>Media Library</span>
                        </Link>

                        <div className="px-3 pt-4 pb-1.5">
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Konten</span>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={() => toggleDropdown('konten')}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors ${
                                    openDropdowns.konten ? 'text-white bg-slate-800/40' : ''
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                    </svg>
                                    <span>Publikasi Konten</span>
                                </div>
                                <svg
                                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                                        openDropdowns.konten ? 'rotate-180 text-white' : ''
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {openDropdowns.konten && (
                                <div className="mt-1 space-y-0.5 pl-6 border-l border-slate-800 ml-5">
                                    <Link href="/admin/news" className={navLinkClass('/admin/news')}>Berita Kampus</Link>
                                    <Link href="/admin/announcements" className={navLinkClass('/admin/announcements')}>Pengumuman</Link>
                                    <Link href="/admin/pages" className={navLinkClass('/admin/pages')}>Halaman Statis</Link>
                                    <Link href="/admin/beranda-konten" className={navLinkClass('/admin/beranda-konten')}>Konten Beranda</Link>
                                    <Link href="/admin/profil-konten" className={navLinkClass('/admin/profil-konten')}>Sejarah &amp; Visi-Misi</Link>
                                    <Link href="/admin/struktur-organisasi" className={navLinkClass('/admin/struktur-organisasi')}>Struktur Organisasi</Link>
                                    <Link href="/admin/menus" className={navLinkClass('/admin/menus')}>Navigasi Menu</Link>
                                    <Link href="/admin/partners" className={navLinkClass('/admin/partners')}>Partner Kerjasama</Link>
                                    <Link href="/admin/facilities" className={navLinkClass('/admin/facilities')}>Fasilitas Kampus</Link>
                                    <Link href="/admin/services" className={navLinkClass('/admin/services')}>Layanan Digital</Link>
                                    <Link href="/admin/alumni-testimonials" className={navLinkClass('/admin/alumni-testimonials')}>Testimoni Alumni</Link>
                                </div>
                            )}
                        </div>

                        <div className="px-3 pt-4 pb-1.5">
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Akademik</span>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={() => toggleDropdown('akademik')}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors ${
                                    openDropdowns.akademik ? 'text-white bg-slate-800/40' : ''
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                    <span>Data Akademik</span>
                                </div>
                                <svg
                                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                                        openDropdowns.akademik ? 'rotate-180 text-white' : ''
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {openDropdowns.akademik && (
                                <div className="mt-1 space-y-0.5 pl-6 border-l border-slate-800 ml-5">
                                    <Link href="/admin/programs" className={navLinkClass('/admin/programs')}>Program Studi</Link>
                                    <Link href="/admin/lecturers" className={navLinkClass('/admin/lecturers')}>Data Dosen</Link>
                                    <Link href="/admin/academic-calendars" className={navLinkClass('/admin/academic-calendar')}>Kalender Akademik</Link>
                                    <Link href="/admin/scholarships" className={navLinkClass('/admin/scholarships')}>Info Beasiswa</Link>
                                    <Link href="/admin/downloads" className={navLinkClass('/admin/downloads')}>Download Center</Link>
                                </div>
                            )}
                        </div>

                        <div className="px-3 pt-4 pb-1.5">
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Komunikasi</span>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={() => toggleDropdown('komunikasi')}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors ${
                                    openDropdowns.komunikasi ? 'text-white bg-slate-800/40' : ''
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                    </svg>
                                    <span>Pesan &amp; Layanan</span>
                                    {totalCommsBadge > 0 && (
                                        <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-500 text-[#061844]">
                                            {totalCommsBadge}
                                        </span>
                                    )}
                                </div>
                                <svg
                                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                                        openDropdowns.komunikasi ? 'rotate-180 text-white' : ''
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {openDropdowns.komunikasi && (
                                <div className="mt-1 space-y-0.5 pl-6 border-l border-slate-800 ml-5">
                                    <Link href="/admin/contacts" className={`${navLinkClass('/admin/contacts')} flex items-center justify-between`}>
                                        <span>Pesan Masuk</span>
                                        {adminNotifications.unreadContacts > 0 && (
                                            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white">
                                                {adminNotifications.unreadContacts}
                                            </span>
                                        )}
                                    </Link>
                                    <Link href="/admin/tickets" className={`${navLinkClass('/admin/tickets')} flex items-center justify-between`}>
                                        <span>Tiket Support</span>
                                        {adminNotifications.openTickets > 0 && (
                                            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-500 text-[#061844]">
                                                {adminNotifications.openTickets}
                                            </span>
                                        )}
                                    </Link>
                                    <Link href="/admin/contact-infos" className={navLinkClass('/admin/contact-infos')}>Informasi Kontak</Link>
                                </div>
                            )}
                        </div>

                        <div className="px-3 pt-4 pb-1.5">
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Sistem</span>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={() => toggleDropdown('system')}
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/70 transition-colors ${
                                    openDropdowns.system ? 'text-white bg-slate-800/40' : ''
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <svg className="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    </svg>
                                    <span>Pengaturan Sistem</span>
                                </div>
                                <svg
                                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                                        openDropdowns.system ? 'rotate-180 text-white' : ''
                                    }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {openDropdowns.system && (
                                <div className="mt-1 space-y-0.5 pl-6 border-l border-slate-800 ml-5">
                                    <Link href="/admin/settings" className={navLinkClass('/admin/settings')}>Konfigurasi Situs</Link>
                                    <Link href="/admin/2fa-settings" className={navLinkClass('/admin/2fa-settings')}>Keamanan (2FA)</Link>
                                    <Link href="/admin/users" className={navLinkClass('/admin/users')}>Manajemen User</Link>
                                    <Link href="/admin/audit-logs" className={navLinkClass('/admin/audit-logs')}>Audit Trail</Link>
                                    <Link href="/admin/backups" className={navLinkClass('/admin/backups')}>Backup Sistem</Link>
                                </div>
                            )}
                        </div>
                    </nav>

                    {/* Sidebar Footer Bar */}
                    <div className="p-3 border-t border-slate-800 flex items-center gap-2">
                        <a
                            href="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-300 hover:text-white text-xs font-medium transition-colors"
                            title="Lihat Website Publik"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            <span>Situs</span>
                        </a>
                        <button
                            onClick={logout}
                            type="button"
                            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-600 text-rose-400 hover:text-white text-xs font-medium transition-colors"
                            title="Keluar"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            <span>Keluar</span>
                        </button>
                    </div>
                </aside>

                {/* Mobile Overlay */}
                {mobileSidebarOpen && (
                    <div
                        onClick={() => setMobileSidebarOpen(false)}
                        className="fixed inset-0 bg-slate-950/60 z-40 lg:hidden backdrop-blur-xs transition-opacity"
                    />
                )}

                {/* Main Content Area */}
                <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
                    <header className="sticky top-0 z-30 h-14 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setMobileSidebarOpen(true)}
                                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                type="button"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                            <div>
                                <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                                    {title}
                                </h1>
                                <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">{subtitle}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => {
                                    setQuickSearchQuery('');
                                    setQuickSearchOpen(true);
                                }}
                                type="button"
                                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-300 hover:border-blue-500 dark:hover:border-amber-400 text-xs transition-colors"
                                title="Cari Menu Cepat (Ctrl+K)"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <span>Cari menu...</span>
                                <kbd className="px-1.5 py-0.5 text-[10px] font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md">
                                    Ctrl+K
                                </kbd>
                            </button>

                            <button
                                onClick={toggleTheme}
                                className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                type="button"
                                title="Ganti Tema"
                            >
                                {!isDark ? (
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                ) : (
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                    </svg>
                                )}
                            </button>

                            <Link
                                href="/admin/profile"
                                className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-800 group"
                            >
                                <div className="hidden sm:block text-right">
                                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors leading-tight">
                                        {authUser.name || 'Admin'}
                                    </p>
                                    <p className="text-[11px] text-slate-400">Pengelola</p>
                                </div>
                                <div className="w-9 h-9 rounded-xl bg-[#061844] border border-amber-400/30 text-amber-400 font-black text-xs flex items-center justify-center overflow-hidden shadow-xs">
                                    {authUser.avatar ? (
                                        <img src={authUser.avatar} alt={authUser.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span>{authUser.name ? authUser.name.charAt(0) : 'A'}</span>
                                    )}
                                </div>
                            </Link>
                        </div>
                    </header>

                    {flash.success && (
                        <div className="px-6 sm:px-8 pt-6">
                            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 flex items-center gap-3 text-emerald-800 dark:text-emerald-300 text-sm">
                                <svg className="w-5 h-5 text-emerald-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                                <p className="font-medium">{flash.success}</p>
                            </div>
                        </div>
                    )}

                    {flash.error && (
                        <div className="px-6 sm:px-8 pt-6">
                            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/40 flex items-center gap-3 text-rose-800 dark:text-rose-300 text-sm">
                                <svg className="w-5 h-5 text-rose-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <p className="font-medium">{flash.error}</p>
                            </div>
                        </div>
                    )}

                    <main className="flex-1 p-4 sm:p-6 admin-theme page-transition">{children}</main>
                </div>
            </div>

            {quickSearchOpen && (
                <div
                    className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-start justify-center pt-20 p-4"
                    onClick={() => setQuickSearchOpen(false)}
                >
                    <div
                        className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
                            <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                autoFocus
                                value={quickSearchQuery}
                                onChange={(e) => setQuickSearchQuery(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && filteredQuickLinks.length > 0) {
                                        setQuickSearchOpen(false);
                                        router.visit(filteredQuickLinks[0].href);
                                    }
                                }}
                                placeholder="Ketik nama menu admin (misal: Berita, User, Backup)..."
                                className="flex-1 bg-transparent text-sm text-slate-800 dark:text-white placeholder-slate-400 outline-none"
                            />
                            <button
                                type="button"
                                onClick={() => setQuickSearchOpen(false)}
                                className="px-2 py-1 text-[11px] font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-xl"
                            >
                                ESC
                            </button>
                        </div>
                        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                            {filteredQuickLinks.length === 0 ? (
                                <div className="py-8 text-center text-xs text-slate-400">Menu tidak ditemukan.</div>
                            ) : (
                                filteredQuickLinks.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setQuickSearchOpen(false)}
                                        className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 transition-colors"
                                    >
                                        <span className="font-medium">{item.label}</span>
                                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                                            {item.group}
                                        </span>
                                    </Link>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
