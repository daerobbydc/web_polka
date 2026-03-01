'use client';

import { useState, useEffect } from 'react';
import { newsApi } from '../../lib/api';
import type { NewsItem } from '../../lib/api';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { NewsCard } from '../../components/Card';
import { GradientText } from '../../components/AnimatedText';
import { ScrollReveal3D } from '../../components/ParallaxSection';
import ScrollToTop from '../../components/ScrollToTop';

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await newsApi.getAll(currentPage);
        // Handle both paginated and non-paginated responses
        const newsData = response.data?.data || response.data || [];
        setNews(newsData);
        
        // Calculate total pages if meta is available
        if (response.meta?.last_page) {
          setTotalPages(response.meta.last_page);
        } else if (response.data?.last_page) {
          setTotalPages(response.data.last_page);
        } else {
          setTotalPages(1);
        }
      } catch (err) {
        console.error('Error fetching news:', err);
        setNews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal3D direction="up">
            <div className="text-center">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
                📰 Informasi Terkini
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Berita & <GradientText text="Pengumuman" gradient="from-blue-300 via-white to-indigo-300" animate={true} />
              </h1>
              <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                Tetap update dengan informasi terkini dari kegiatan akademik dan kemahasiswaan
              </p>
            </div>
          </ScrollReveal3D>
        </div>
      </section>

      {/* News Grid Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl h-96 animate-pulse shadow-md" />
              ))}
            </div>
          ) : news.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-gray-400 mb-4">
                <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Belum Ada Berita</h3>
              <p className="text-gray-500">Berita dan pengumuman akan segera ditambahkan.</p>
            </div>
          ) : (
            <>
              <ScrollReveal3D direction="up">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {news.map((newsItem, index) => (
                    <NewsCard
                      key={newsItem.id}
                      title={newsItem.title}
                      excerpt={newsItem.excerpt || (newsItem.content ? newsItem.content.substring(0, 150) + '...' : '')}
                      date={newsItem.published_at 
                        ? new Date(newsItem.published_at).toLocaleDateString('id-ID', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })
                        : new Date(newsItem.created_at).toLocaleDateString('id-ID', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })
                      }
                      category="Berita"
                      image={newsItem.image}
                      href={`/news/${newsItem.slug}`}
                    />
                  ))}
                </div>
              </ScrollReveal3D>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-12">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal3D direction="up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ada Pertanyaan?
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              Jangan ragu untuk menghubungi kami untuk informasi lebih lanjut
            </p>
            <a
              href="/kontak"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-xl border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Hubungi Kami
            </a>
          </ScrollReveal3D>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
