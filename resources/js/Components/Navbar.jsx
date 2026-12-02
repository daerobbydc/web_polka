import { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function Navbar({ onOpenSearch }) {
    const { props, url: currentUrl } = usePage();
    const settings = props.settings || {};
    const menus = props.menus || [];

    const isHomePage = currentUrl === '/' || currentUrl === '' || currentUrl?.startsWith('/?');

    const [isDark, setIsDark] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openMobileDropdowns, setOpenMobileDropdowns] = useState({});

    const useLightTextTheme = false;

    const siteName = settings.site_name || settings.app_name || 'Politeknik Krakatau';
    const siteTagline = settings.app_tagline || 'Pendidikan Vokasi Unggul';
    const pmbBadgeText = settings.pmb_badge_text || 'PMB 2026/2027 Dibuka';
    const pmbUrl = settings.pmb_url || 'https://pmb.polka.ac.id';
    const contactPhone = settings.contact_phone || '(0254) 123456';
    const contactEmail = settings.contact_email || 'info@poltek-krakatau.ac.id';
    const socialFacebook = settings.social_facebook || '#';
    const socialInstagram = settings.social_instagram || '#';

    const appLogo = settings.app_logo
        ? settings.app_logo.startsWith('http')
            ? settings.app_logo
            : `/storage/${settings.app_logo}`
        : '/images/mascot.png';

    const isExternalUrl = (url) => Boolean(url && /^(https?:\/\/|mailto:|tel:)/i.test(url));

    const toggleMobileDropdown = (menuId) => {
        setOpenMobileDropdowns((prev) => ({
            ...prev,
            [menuId]: !prev[menuId],
        }));
    };

    useEffect(() => {
        setIsDark(
            document.documentElement.classList.contains('dark') ||
                localStorage.getItem('color-theme') === 'dark' ||
                (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
        );

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleDarkMode = () => {
        const nextDark = !isDark;
        setIsDark(nextDark);
        if (nextDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }
    };

    const isPathActive = (targetUrl) => {
        if (!targetUrl) return false;
        const cleanCurrent = (currentUrl || '/').split('?')[0];
        if (targetUrl === '/') return cleanCurrent === '/';
        return cleanCurrent === targetUrl || cleanCurrent.startsWith(`${targetUrl}/`);
    };

    const isMenuActive = (menu) => {
        if (menu.children && menu.children.length > 0) {
            return menu.children.some((child) => isPathActive(child.url)) || isPathActive(menu.url);
        }
        return isPathActive(menu.url);
    };

    return (
        <>
            <header
                id="mainHeader"
                className={`fixed top-0 left-0 right-0 z-[1030] transition-all duration-300 ${
                    isScrolled ? 'header-scrolled' : ''
                }`}
            >
                {/* Main Navbar */}
                <nav
                    id="navbar"
                    className={`w-full px-6 md:px-10 py-3 transition-all duration-300 ${
                        isScrolled
                            ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 shadow-md shadow-slate-900/5'
                            : 'bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs'
                    }`}
                >
                    <div className="w-full max-w-[1400px] mx-auto flex items-center justify-between gap-4">
                        {/* Logo */}
                        <Link className="flex items-center gap-3 relative z-[2] group shrink-0" href="/">
                            <div className="relative w-10 h-10 overflow-hidden transition-transform duration-300 group-hover:scale-105 rounded-xl p-1 border bg-[#071842]/5 dark:bg-white/10 border-slate-200 dark:border-white/10">
                                <img src={appLogo} alt={siteName} className="w-full h-full object-contain" loading="eager" />
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-sm md:text-base font-black leading-none tracking-tight uppercase whitespace-nowrap text-[#0a192f] dark:text-white">
                                    {siteName}
                                </h1>
                                <p className="text-[10px] font-semibold leading-none mt-1 text-slate-500 dark:text-slate-400">
                                    {siteTagline}
                                </p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-x-1 flex-wrap justify-center">
                            {menus.map((menu) =>
                                menu.children && menu.children.length > 0 ? (
                                    <div key={menu.id} className="relative group/menu w-fit flex-shrink-0">
                                        <button
                                            className={`flex items-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 text-xs font-semibold ${
                                                isMenuActive(menu)
                                                    ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-50/70 dark:bg-blue-950/40'
                                                    : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
                                            }`}
                                            type="button"
                                        >
                                            {menu.name}
                                            <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover/menu:rotate-180 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        <div className="absolute top-full left-0 pt-2.5 opacity-0 invisible translate-y-2 group-hover/menu:opacity-100 group-hover/menu:visible group-hover/menu:translate-y-0 transition-all duration-200 z-50 pointer-events-none group-hover/menu:pointer-events-auto">
                                            <div className="relative rounded-xl shadow-xl p-2 min-w-[240px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                                                <div className="flex flex-col gap-0.5">
                                                    {menu.children.map((child) =>
                                                        isExternalUrl(child.url) ? (
                                                            <a
                                                                key={child.id}
                                                                href={child.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50/60 dark:text-slate-200 dark:hover:text-white dark:hover:bg-slate-800"
                                                            >
                                                                <span>{child.name}</span>
                                                                <span className="text-[10px] opacity-60">↗</span>
                                                            </a>
                                                        ) : (
                                                            <Link
                                                                key={child.id}
                                                                href={child.url}
                                                                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50/60 dark:text-slate-200 dark:hover:text-white dark:hover:bg-slate-800"
                                                            >
                                                                <span>{child.name}</span>
                                                            </Link>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : isExternalUrl(menu.url) ? (
                                    <a
                                        key={menu.id}
                                        href={menu.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="py-2 px-3 rounded-xl transition-all duration-200 text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10"
                                    >
                                        {menu.name}
                                    </a>
                                ) : (
                                    <Link
                                        key={menu.id}
                                        href={menu.url}
                                        className={`py-2 px-3 rounded-xl transition-all duration-200 text-xs font-semibold ${
                                            isMenuActive(menu)
                                                ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-50/70 dark:bg-blue-950/40'
                                                : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10'
                                        }`}
                                    >
                                        {menu.name}
                                    </Link>
                                )
                            )}
                        </div>

                        {/* Desktop Right Actions */}
                        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
                            <button
                                onClick={onOpenSearch}
                                className="h-9 px-3.5 flex items-center gap-3 rounded-xl transition-all border bg-slate-50 hover:bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-400 dark:border-slate-700 text-xs"
                                title="Cari informasi (Ctrl+K)"
                                type="button"
                                aria-label="Cari informasi"
                            >
                                <span className="flex items-center gap-2">
                                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <span className="text-slate-400 font-medium">Cari informasi...</span>
                                </span>
                                <kbd className="px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded">
                                    ⌘K
                                </kbd>
                            </button>

                            <a
                                href={pmbUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="portal-btn-sheen px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm shadow-blue-600/20 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 inline-flex items-center gap-1.5"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>Info Daftar</span>
                            </a>

                            <button
                                id="theme-toggle-frontend"
                                onClick={toggleDarkMode}
                                className="h-9 w-9 rounded-xl flex items-center justify-center transition-all border bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
                                aria-label="Toggle Dark Mode"
                                title={isDark ? 'Mode Terang' : 'Mode Gelap'}
                                type="button"
                            >
                                {isDark ? (
                                    <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path clipRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" fillRule="evenodd" />
                                    </svg>
                                ) : (
                                    <svg className="w-4 h-4 text-slate-600" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                                    </svg>
                                )}
                            </button>
                        </div>

                        {/* Mobile Actions */}
                        <div className="flex lg:hidden items-center gap-2">
                            <button
                                onClick={onOpenSearch}
                                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all border ${
                                    useLightTextTheme
                                        ? 'bg-white/10 text-white border-white/20'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                                }`}
                                aria-label="Cari"
                                type="button"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                            <button
                                id="mobileMenuBtn"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className={`w-10 h-10 rounded-xl flex items-center justify-center group border transition-all ${
                                    mobileMenuOpen ? 'active' : ''
                                } ${
                                    useLightTextTheme
                                        ? 'border-white/20 bg-white/10'
                                        : 'border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800'
                                }`}
                                type="button"
                            >
                                <div className="w-5 h-4 relative flex flex-col justify-between overflow-hidden">
                                    <span className={`line-1 block h-0.5 w-full rounded-full transition-all duration-300 ${useLightTextTheme ? 'bg-white' : 'bg-slate-800 dark:bg-white'}`} />
                                    <span className={`line-2 block h-0.5 w-full rounded-full transition-all duration-300 ${useLightTextTheme ? 'bg-white' : 'bg-slate-800 dark:bg-white'}`} />
                                    <span className={`line-3 block h-0.5 w-full rounded-full transition-all duration-300 ${useLightTextTheme ? 'bg-white' : 'bg-slate-800 dark:bg-white'}`} />
                                </div>
                            </button>
                        </div>
                    </div>
                </nav>
                {/* Scroll Progress Bar */}
                <div className="h-[2px] w-full bg-transparent pointer-events-none">
                    <div
                        className="h-full bg-gradient-to-r from-amber-400 via-amber-500 to-blue-500 transition-[width] duration-150 ease-out"
                        style={{ width: `${scrollProgress}%` }}
                    />
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div id="mobileMenu" className={`mobile-menu-container ${mobileMenuOpen ? 'open' : ''}`}>
                <button id="mobileMenuClose" className="mobile-menu-close" onClick={() => setMobileMenuOpen(false)} type="button">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="mobile-menu-header flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">Menu</h2>
                    <div className="flex items-center gap-2">
                        <button onClick={onOpenSearch} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-blue-400" type="button">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                        <button id="theme-toggle-mobile" onClick={toggleDarkMode} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-amber-400 transition-all" type="button">
                            <svg className={`sun-icon-mobile w-5 h-5 ${isDark ? 'hidden' : 'block'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            <svg className={`moon-icon-mobile w-5 h-5 ${isDark ? 'block' : 'hidden'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="mobile-menu-content">
                    <ul className="mobile-menu-list">
                        {menus.map((menu) =>
                            menu.children && menu.children.length > 0 ? (
                                <li key={menu.id} className="mobile-menu-item">
                                    <button className="mobile-dropdown-btn" onClick={() => toggleMobileDropdown(menu.id)} type="button">
                                        <span>{menu.name}</span>
                                        <svg
                                            className={`dropdown-arrow transition-transform duration-300 ${
                                                openMobileDropdowns[menu.id] ? 'rotate-180' : ''
                                            }`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                    <ul className={`mobile-dropdown ${!openMobileDropdowns[menu.id] ? 'hidden' : ''}`}>
                                        {menu.children.map((child) => (
                                            <li key={child.id}>
                                                {isExternalUrl(child.url) ? (
                                                    <a
                                                        className="mobile-submenu-link"
                                                        href={child.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={() => setMobileMenuOpen(false)}
                                                    >
                                                        <span>{child.name} ↗</span>
                                                    </a>
                                                ) : (
                                                    <Link
                                                        className={`mobile-submenu-link ${currentUrl === child.url ? 'active' : ''}`}
                                                        href={child.url}
                                                        onClick={() => setMobileMenuOpen(false)}
                                                    >
                                                        <span>{child.name}</span>
                                                    </Link>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ) : (
                                <li key={menu.id} className="mobile-menu-item">
                                    {isExternalUrl(menu.url) ? (
                                        <a
                                            className="mobile-menu-link"
                                            href={menu.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {menu.name} ↗
                                        </a>
                                    ) : (
                                        <Link
                                            className={`mobile-menu-link ${isMenuActive(menu) ? 'active' : ''}`}
                                            href={menu.url}
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {menu.name}
                                        </Link>
                                    )}
                                </li>
                            )
                        )}
                        <li className="mobile-menu-item">
                            <Link
                                className={`mobile-menu-link ${currentUrl === '/peta-kampus' ? 'active' : ''}`}
                                href="/peta-kampus"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Peta Kampus
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    );
}
