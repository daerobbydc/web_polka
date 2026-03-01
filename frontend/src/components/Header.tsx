'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { menusApi, MenuItem } from '../lib/api';
import { MagneticButton } from './ParallaxSection';
import { useSettings } from '@/lib/SettingsContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();
  const { getValue, getImageUrl } = useSettings();

  // Get settings values
  const logoUrl = getImageUrl('app_logo');
  const siteName = getValue('app_name', 'Politeknik Krakatau');
  const siteTagline = getValue('app_tagline', 'Cilegon, Banten');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        // Fetch fresh data every time (no caching for real-time updates)
        const menuData = await menusApi.getAll();
        setMenus(menuData);
      } catch (error) {
        console.error('Failed to fetch menus:', error);
        setMenus([
          { id: 1, name: 'Beranda', url: '/', order: 1 },
          { id: 2, name: 'Tentang', url: '/profil', order: 2 },
          { id: 3, name: 'Program Studi', url: '/program-studi', order: 3 },
          { id: 4, name: 'Akademik', url: '/akademik', order: 4 },
          { id: 5, name: 'Kontak', url: '/kontak', order: 5 },
        ] as MenuItem[]);
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const formatUrl = (url: string | null | undefined) => {
    if (!url || url === '#') return '#';
    if (url.startsWith('http')) return url;
    if (url.startsWith('/')) return url;
    return `/pages/${url}`;
  };

  const handleMouseEnter = (itemId: number) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(itemId);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150); // Small delay to allow moving to dropdown
  };

  const handleDropdownMouseEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
  };

  const handleDropdownMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200'
          : 'bg-transparent'
      }`}
    >
      {/* Animated top border - gradient seperti footer */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 transform origin-left transition-transform duration-500 ${isScrolled ? 'scale-x-100' : 'scale-x-0'}`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              {logoUrl ? (
                <img 
                  src={logoUrl} 
                  alt={siteName}
                  className="w-12 h-12 rounded-xl object-contain shadow-lg transform group-hover:scale-110 transition-all duration-300"
                />
              ) : (
                <div className="w-12 h-12 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all duration-300">
                  <span className="text-white font-bold text-xl">{siteName.charAt(0)}</span>
                </div>
              )}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <h1 className={`text-xl font-bold transition-all duration-300 ${
                isScrolled 
                  ? 'bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent' 
                  : 'text-white'
              }`}>
                {siteName}
              </h1>
              <span className={`text-xs transition-all duration-300 ${
                isScrolled ? 'text-gray-600' : 'text-white/70'
              }`}>
                {siteTagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {loading ? (
              <div className="flex space-x-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="px-4 py-2 rounded-lg bg-gray-200 animate-pulse w-20 h-10" />
                ))}
              </div>
            ) : (
              menus.map((item) => (
                <div 
                  key={item.id} 
                  className="relative"
                  onMouseEnter={() => item.children && handleMouseEnter(item.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  {item.children && item.children.length > 0 ? (
                    <>
                      <button
                        className={`relative px-4 py-2.5 mx-1 rounded-lg font-medium transition-all duration-300 flex items-center justify-center group ${
                          isScrolled
                            ? 'text-gray-800 hover:text-blue-900 hover:bg-blue-50'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                        } ${pathname === formatUrl(item.url) ? (isScrolled ? 'bg-blue-50 text-blue-900' : 'bg-white/20 text-white') : ''}`}
                      >
                        <span className="relative">
                          {item.name}
                          <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-900 to-indigo-900 transition-all duration-300 ${pathname === formatUrl(item.url) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                        </span>
                        <svg className={`w-4 h-4 ml-1.5 transition-transform duration-300 ${activeDropdown === item.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      {/* Dropdown Menu - No gap between button and dropdown */}
                      <div 
                        className={`absolute top-full left-0 w-56 rounded-xl shadow-2xl overflow-hidden transition-all duration-200 z-[100] ${
                          activeDropdown === item.id 
                            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible' 
                            : 'opacity-0 -translate-y-1 scale-95 pointer-events-none invisible'
                        }`}
                        onMouseEnter={handleDropdownMouseEnter}
                        onMouseLeave={handleDropdownMouseLeave}
                        style={{ marginTop: '0px' }} // No gap
                      >
                        {/* Invisible bridge to prevent mouseLeave when moving to dropdown */}
                        <div className="h-2 w-full absolute -top-2 left-0" />
                        <div className={`py-2 ${isScrolled ? 'bg-white/95 backdrop-blur-xl' : 'bg-gray-900/95 backdrop-blur-xl'} border ${isScrolled ? 'border-gray-200' : 'border-white/10'} rounded-xl`}>
                          {item.children.map((child) => (
                            <a
                              key={child.id}
                              href={formatUrl(child.url)}
                              className={`block px-4 py-2.5 text-sm transition-all duration-200 relative group ${
                                pathname === formatUrl(child.url)
                                  ? isScrolled
                                    ? 'text-blue-900 bg-blue-50'
                                    : 'text-white bg-white/20'
                                  : isScrolled
                                    ? 'text-gray-700 hover:text-blue-900 hover:bg-blue-50 hover:pl-6'
                                    : 'text-white/80 hover:text-white hover:bg-white/10 hover:pl-6'
                              }`}
                            >
                              <span className="relative z-10">{child.name}</span>
                              <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-200 ${pathname === formatUrl(child.url) ? 'bg-blue-600' : 'bg-blue-400 group-hover:h-full'} ${pathname === formatUrl(child.url) ? 'h-full' : 'h-0'}`} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <a
                      href={formatUrl(item.url)}
                      className={`relative px-4 py-2.5 mx-1 rounded-lg font-medium transition-all duration-300 group ${
                        pathname === formatUrl(item.url)
                          ? isScrolled
                            ? 'bg-blue-50 text-blue-900'
                            : 'bg-white/20 text-white'
                          : isScrolled
                            ? 'text-gray-800 hover:text-blue-900 hover:bg-blue-50'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span className="relative">
                        {item.name}
                        <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-900 to-indigo-900 transition-all duration-300 ${pathname === formatUrl(item.url) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                      </span>
                    </a>
                  )}
                </div>
              ))
            )}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <MagneticButton
              href="/program-studi"
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                isScrolled
                  ? 'bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 text-white shadow-lg hover:shadow-xl'
                  : 'bg-white text-gray-900 shadow-lg hover:shadow-xl'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              PMB Online
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className={`lg:hidden p-2 rounded-xl transition-all duration-300 ${
              isScrolled 
                ? 'text-gray-900 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center relative">
              <span className={`block absolute h-0.5 rounded-full transition-all duration-300 ${isScrolled ? 'bg-gray-900' : 'bg-white'} ${isMenuOpen ? 'w-6 rotate-45' : 'w-6 -translate-y-2'}`} />
              <span className={`block absolute h-0.5 w-6 rounded-full transition-all duration-300 ${isScrolled ? 'bg-gray-900' : 'bg-white'} ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`block absolute h-0.5 rounded-full transition-all duration-300 ${isScrolled ? 'bg-gray-900' : 'bg-white'} ${isMenuOpen ? 'w-6 -rotate-45' : 'w-4 translate-y-2'}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'max-h-screen opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <nav className={`rounded-2xl shadow-xl p-4 space-y-1 ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-xl border border-gray-200'
              : 'bg-gray-900/95 backdrop-blur-xl border border-white/10'
          }`}>
            {loading ? (
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="px-4 py-3 rounded-xl bg-gray-200 animate-pulse w-full h-12" />
                ))}
              </div>
            ) : (
              <>
                {menus.map((item) => (
                  <div key={item.id}>
                    {item.children && item.children.length > 0 ? (
                      <div className="space-y-1">
                        <div className={`px-4 py-3 rounded-xl font-medium flex items-center ${
                          isScrolled ? 'text-gray-800' : 'text-white'
                        }`}>
                          <span className="flex items-center flex-1">
                            {item.name}
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </span>
                        </div>
                        <div className="ml-4 space-y-1">
                          {item.children.map((child) => (
                            <a
                              key={child.id}
                              href={formatUrl(child.url)}
                              onClick={() => setIsMenuOpen(false)}
                              className={`block px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                                pathname === formatUrl(child.url)
                                  ? isScrolled
                                    ? 'text-blue-900 bg-blue-50 border-l-4 border-blue-600'
                                    : 'text-white bg-white/20 border-l-4 border-white'
                                  : isScrolled
                                    ? 'text-gray-600 hover:text-blue-900 hover:bg-blue-50'
                                    : 'text-white/70 hover:text-white hover:bg-white/10'
                              }`}
                            >
                              {child.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <a
                        href={formatUrl(item.url)}
                        onClick={() => setIsMenuOpen(false)}
                        className={`block px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                          pathname === formatUrl(item.url)
                            ? isScrolled
                              ? 'text-blue-900 bg-blue-50 border-l-4 border-blue-600'
                              : 'text-white bg-white/20 border-l-4 border-white'
                            : isScrolled
                              ? 'text-gray-800 hover:text-blue-900 hover:bg-blue-50'
                              : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {item.name}
                      </a>
                    )}
                  </div>
                ))}
                
                {/* Mobile CTA */}
                <div className="pt-4 mt-4 border-t border-gray-200/20">
                  <Link
                    href="/program-studi"
                    onClick={() => setIsMenuOpen(false)}
                    className={`block w-full text-center px-4 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      isScrolled
                        ? 'bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 text-white'
                        : 'bg-white text-gray-900'
                    }`}
                  >
                    PMB Online
                  </Link>
                </div>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
