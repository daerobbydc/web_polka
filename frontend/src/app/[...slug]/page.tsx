'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { pagesApi, menusApi, PageItem, MenuItem } from '../../lib/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { ScrollReveal3D } from '../../components/ParallaxSection';
import ThreeDCard from '../../components/ThreeDCard';

interface BreadcrumbItem {
  name: string;
  href?: string;
}

export default function CatchAllPage() {
  const pathname = usePathname();

  const [page, setPage] = useState<PageItem | null>(null);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [breadcrumb, setBreadcrumb] = useState<BreadcrumbItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      // Only try to fetch if the path starts with /pages/
      if (pathname.startsWith('/pages/')) {
        const pageSlug = pathname.replace('/pages/', '');
        if (pageSlug) {
          try {
            setLoading(true);
            
            // Try to get cached menus first
            const cachedMenus = sessionStorage.getItem('menus_cache');
            const cachedMenusTime = sessionStorage.getItem('menus_cache_time');
            const now = Date.now();
            
            let menusData: MenuItem[];
            
            // Use cached menus if available and not expired (5 minutes)
            if (cachedMenus && cachedMenusTime && (now - parseInt(cachedMenusTime)) < 5 * 60 * 1000) {
              menusData = JSON.parse(cachedMenus);
              setMenus(menusData);
            }
            
            // Fetch page and menus (if needed) in parallel
            const [pageData] = await Promise.all([
              pagesApi.getBySlug(pageSlug),
              // Only fetch menus if not cached
              (!cachedMenus || !cachedMenusTime || (now - parseInt(cachedMenusTime)) >= 5 * 60 * 1000) 
                ? menusApi.getAll().then(data => {
                    sessionStorage.setItem('menus_cache', JSON.stringify(data));
                    sessionStorage.setItem('menus_cache_time', now.toString());
                    menusData = data;
                    setMenus(data);
                    return data;
                  })
                : Promise.resolve(menusData!)
            ]);
            
            setPage(pageData);
            
            // Build breadcrumb based on menu hierarchy
            const pageBreadcrumb = buildBreadcrumb(menusData!, pageSlug, pageData.title);
            setBreadcrumb(pageBreadcrumb);
            return;
          } catch (err) {
            console.error('Failed to fetch page:', err);
          }
        }
      }

      // If we can't find a page or it's not a /pages/ URL, show 404
      setError('Halaman tidak ditemukan');
      setLoading(false);
    };

    fetchData();
  }, [pathname]);

  const buildBreadcrumb = (menus: MenuItem[], pageSlug: string, pageTitle: string): BreadcrumbItem[] => {
    const result: BreadcrumbItem[] = [{ name: 'Beranda', href: '/' }];
    
    // Find menu item that matches this page
    let foundMenu: MenuItem | null = null;
    let parentMenu: MenuItem | null = null;
    
    for (const menu of menus) {
      // Check if this menu points to the current page
      if (menu.url === pageSlug || menu.url === `/pages/${pageSlug}`) {
        foundMenu = menu;
        break;
      }
      
      // Check children
      if (menu.children) {
        for (const child of menu.children) {
          if (child.url === pageSlug || child.url === `/pages/${pageSlug}`) {
            foundMenu = child;
            parentMenu = menu;
            break;
          }
        }
        if (foundMenu) break;
      }
    }
    
    // If found in submenu, add parent first
    if (parentMenu) {
      result.push({
        name: parentMenu.name,
        href: parentMenu.url || '#'
      });
    }
    
    // Add current page (no href for current page)
    result.push({ name: pageTitle });
    
    return result;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-indigo-950">
        <Header />
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="text-red-400 mb-6">
              <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">404</h1>
            <p className="text-xl text-blue-200/80 mb-8">{error || 'Halaman tidak ditemukan'}</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Kembali ke Beranda
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30">
      {/* Header */}
      <Header />

      {/* Hero Section - Navy Theme */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white pt-32 pb-24">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
          <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000" />
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-blue-900/80" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <ScrollReveal3D direction="up" duration={0.8}>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-blue-200 to-indigo-200 bg-clip-text text-transparent">
                  {page.title}
                </span>
              </h1>
              {page.excerpt && (
                <p className="text-xl md:text-2xl mb-8 text-blue-100/90 max-w-3xl mx-auto leading-relaxed">
                  {page.excerpt}
                </p>
              )}
            </ScrollReveal3D>
            
            {/* Breadcrumb Navigation */}
            <ScrollReveal3D direction="up" delay={0.2} duration={0.6}>
              <nav className="flex justify-center items-center gap-2 text-sm text-blue-200/70 flex-wrap">
                {breadcrumb.map((item, index) => (
                  <span key={index} className="flex items-center">
                    {index > 0 && (
                      <svg className="w-4 h-4 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                    {item.href ? (
                      <Link 
                        href={item.href} 
                        className="hover:text-white transition-colors hover:underline"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <span className="text-white font-medium">{item.name}</span>
                    )}
                  </span>
                ))}
              </nav>
            </ScrollReveal3D>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 relative">
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-900/5 to-transparent" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal3D direction="up" duration={0.8}>
            <ThreeDCard className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100/50">
              <div className="p-8 md:p-12">
                {page.featured_image && (
                  <div className="mb-8 relative overflow-hidden rounded-xl h-64 md:h-96 group">
                    <Image
                      src={page.featured_image}
                      alt={page.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 896px) 100vw, 896px"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>
                )}

                <div
                  className="prose prose-lg max-w-none 
                    prose-headings:text-gray-900 prose-headings:font-bold
                    prose-p:text-gray-700 prose-p:leading-relaxed
                    prose-strong:text-gray-900 prose-strong:font-semibold
                    prose-a:text-blue-600 prose-a:no-underline hover:prose-a:text-blue-800
                    prose-ul:list-disc prose-ul:pl-6
                    prose-ol:list-decimal prose-ol:pl-6
                    prose-li:text-gray-700
                    prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-gray-600
                    prose-img:rounded-xl prose-img:shadow-lg"
                  dangerouslySetInnerHTML={{ __html: page.content }}
                />

                {page.meta_description && (
                  <div className="mt-12 p-6 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-xl border border-blue-100/50 backdrop-blur-sm">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <p className="text-gray-700">{page.meta_description}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Decorative bottom border - Navy gradient */}
              <div className="h-1.5 bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900" />
            </ThreeDCard>
          </ScrollReveal3D>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
