'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { menusApi, MenuItem } from '../lib/api';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const menuData = await menusApi.getAll();
        setMenus(menuData);
      } catch (error) {
        console.error('Failed to fetch menus:', error);
        // Fallback to default menu if API fails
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

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              Politeknik Krakatau
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {loading ? (
              <div className="flex space-x-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="px-4 py-2 rounded-lg bg-gray-200 animate-pulse w-20 h-8"></div>
                ))}
              </div>
            ) : (
              menus.map((item) => {
                // Helper function to format URLs
                const formatUrl = (url: string | null | undefined) => {
                  if (!url || url === '#') return '#';
                  if (url.startsWith('http')) return url; // External links
                  if (url.startsWith('/')) return url; // Already absolute
                  // If it's just a slug, assume it's a page
                  return `/pages/${url}`;
                };

                return (
                  <div key={item.id} className="relative group flex items-center">
                    {item.children && item.children.length > 0 ? (
                      <>
                        <button
                          className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 backdrop-blur-sm flex items-center justify-center min-h-[40px] ${
                            isScrolled
                              ? 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                              : 'text-white/90 hover:text-white hover:bg-white/20 shadow-sm'
                          }`}
                        >
                          <span className="flex items-center">
                            {item.name}
                            <svg className="w-4 h-4 ml-1 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </span>
                        </button>
                        <div className={`absolute top-full left-0 mt-2 w-48 rounded-lg shadow-lg backdrop-blur-md border transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50 ${
                          isScrolled
                            ? 'bg-white/95 border-gray-200'
                            : 'bg-white/10 border-white/20'
                        }`}>
                          <div className="py-2">
                            {item.children.map((child) => (
                              <a
                                key={child.id}
                                href={formatUrl(child.url)}
                                className={`block px-4 py-2 text-sm transition-colors ${
                                  pathname === formatUrl(child.url)
                                    ? isScrolled
                                      ? 'text-blue-600 bg-blue-50'
                                      : 'text-white bg-white/20'
                                    : isScrolled
                                      ? 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                                      : 'text-white/90 hover:text-white hover:bg-white/20'
                                }`}
                              >
                                {child.name}
                              </a>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <a
                        href={formatUrl(item.url)}
                        className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 backdrop-blur-sm flex items-center justify-center min-h-[40px] ${
                          pathname === formatUrl(item.url)
                            ? isScrolled
                              ? 'text-blue-600 bg-blue-50 shadow-sm'
                              : 'text-white bg-white/20 shadow-lg border border-white/30'
                            : isScrolled
                              ? 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                              : 'text-white/90 hover:text-white hover:bg-white/20 shadow-sm'
                        }`}
                      >
                        <span className="flex items-center">
                          {item.name}
                          {/* Invisible spacer to maintain alignment */}
                          <span className="w-4 h-4 ml-1 opacity-0 pointer-events-none" aria-hidden="true">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </span>
                        </span>
                        {pathname === formatUrl(item.url) && (
                          <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full ${
                            isScrolled ? 'bg-blue-600' : 'bg-white'
                          }`}></div>
                        )}
                      </a>
                    )}
                  </div>
                );
              })
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1">
              <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`}></span>
              <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : ''
              }`}></span>
              <span className={`block w-5 h-0.5 bg-gray-600 transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-screen opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}>
          <nav className={`rounded-lg shadow-lg border p-4 space-y-2 backdrop-blur-md ${
            isScrolled
              ? 'bg-white/95 border-gray-200'
              : 'bg-white/10 border-white/20'
          }`}>
            {loading ? (
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="px-4 py-3 rounded-lg bg-gray-200 animate-pulse w-full h-10"></div>
                ))}
              </div>
            ) : (
              menus.map((item) => {
                // Helper function to format URLs
                const formatUrl = (url: string | null | undefined) => {
                  if (!url || url === '#') return '#';
                  if (url.startsWith('http')) return url; // External links
                  if (url.startsWith('/')) return url; // Already absolute
                  // If it's just a slug, assume it's a page
                  return `/pages/${url}`;
                };

                return (
                  <div key={item.id}>
                    {item.children && item.children.length > 0 ? (
                      <div className="space-y-1">
                        <div className={`px-4 py-3 rounded-lg font-medium flex items-center min-h-[48px] ${
                          isScrolled
                            ? 'text-gray-700'
                            : 'text-white/90'
                        }`}>
                          <span className="flex items-center flex-1">
                            {item.name}
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                              className={`block px-4 py-2 rounded-lg text-sm transition-all duration-300 min-h-[40px] flex items-center ${
                                pathname === formatUrl(child.url)
                                  ? isScrolled
                                    ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600'
                                    : 'text-white bg-white/20 border-l-4 border-white'
                                  : isScrolled
                                    ? 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                                    : 'text-white/80 hover:text-white hover:bg-white/20'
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
                        className={`block px-4 py-3 rounded-lg font-medium transition-all duration-300 min-h-[48px] flex items-center ${
                          pathname === formatUrl(item.url)
                            ? isScrolled
                              ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600'
                              : 'text-white bg-white/20 border-l-4 border-white'
                            : isScrolled
                              ? 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                              : 'text-white/90 hover:text-white hover:bg-white/20'
                        }`}
                      >
                        <span className="flex items-center flex-1">
                          {item.name}
                          {/* Invisible spacer to maintain alignment */}
                          <span className="w-4 h-4 ml-1 opacity-0 pointer-events-none" aria-hidden="true">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </span>
                        </span>
                      </a>
                    )}
                  </div>
                );
              })
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}