'use client';

import { useState, useEffect, useCallback } from 'react';
import { newsApi, partnersApi, servicesApi, facilitiesApi } from '../lib/api';
import type { NewsItem, PartnerItem, ServiceItem, FacilityItem } from '../lib/api';
import ScrollToTop from '../components/ScrollToTop';
import ScrollProgress from '../components/ScrollProgress';
import ScrollReveal from '../components/ScrollReveal';
import FloatingElements from '../components/FloatingElements';
import MouseFollower from '../components/MouseFollower';
import Footer from '../components/Footer';
import Header from '../components/Header';
import TestimonialsSection from '../components/TestimonialsSection';
import SplineScene from '../components/SplineScene';

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [facilities, setFacilities] = useState<FacilityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [facilitiesLoading, setFacilitiesLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);


  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await newsApi.getAll(1);
        setNews(response.data.slice(0, 3)); // Ambil 3 berita terbaru
        setError(null);
      } catch (err) {
        console.error('Error fetching news:', err);
        setError('Gagal memuat berita');
        // Fallback ke data dummy jika API gagal
        setNews([
          {
            id: 1,
            title: "Workshop Digital Marketing 2024",
            content: "Pelatihan intensif keterampilan digital marketing untuk mahasiswa Teknik Informatika dan Sistem Informasi.",
            excerpt: "Pelatihan intensif keterampilan digital marketing untuk mahasiswa Teknik Informatika dan Sistem Informasi.",
            slug: "workshop-digital-marketing-2024",
            is_published: true,
            published_at: "2024-12-15T00:00:00.000000Z",
            created_at: "2024-12-15T00:00:00.000000Z",
            updated_at: "2024-12-15T00:00:00.000000Z"
          },
          {
            id: 2,
            title: "Pengumuman Beasiswa Unggulan",
            content: "Program beasiswa untuk mahasiswa berprestasi dengan nilai IPK minimal 3.5 untuk semester depan.",
            excerpt: "Program beasiswa untuk mahasiswa berprestasi dengan nilai IPK minimal 3.5 untuk semester depan.",
            slug: "pengumuman-beasiswa-unggulan",
            is_published: true,
            published_at: "2024-12-12T00:00:00.000000Z",
            created_at: "2024-12-12T00:00:00.000000Z",
            updated_at: "2024-12-12T00:00:00.000000Z"
          },
          {
            id: 3,
            title: "Seminar Nasional AI & Machine Learning",
            content: "Diskusi mendalam tentang perkembangan Artificial Intelligence dan penerapannya di industri.",
            excerpt: "Diskusi mendalam tentang perkembangan Artificial Intelligence dan penerapannya di industri.",
            slug: "seminar-nasional-ai-machine-learning",
            is_published: true,
            published_at: "2024-12-20T00:00:00.000000Z",
            created_at: "2024-12-20T00:00:00.000000Z",
            updated_at: "2024-12-20T00:00:00.000000Z"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const response = await partnersApi.getAll();
        setPartners(response.data || []);
      } catch (err) {
        console.error('Error fetching partners:', err);
        setPartners([]); // Kosongkan jika gagal
      }
    };

    fetchPartners();
  }, []);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setServicesLoading(true);
        const response = await servicesApi.getAll();
        console.log('Services API response:', response); // Debug log
        const servicesData = response.data?.data || response.data || [];
        console.log('Services data:', servicesData); // Debug log
        setServices(servicesData);
      } catch (err) {
        console.error('Error fetching services:', err);
        setServices([]); // Kosongkan jika gagal
      } finally {
        setServicesLoading(false);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        setFacilitiesLoading(true);
        const response = await facilitiesApi.getAll();
        console.log('Facilities API response:', response); // Debug log
        const facilitiesData = response.data?.data || response.data || [];
        console.log('Facilities data:', facilitiesData); // Debug log
        setFacilities(facilitiesData);
      } catch (err) {
        console.error('Error fetching facilities:', err);
        setFacilities([]); // Kosongkan jika gagal
      } finally {
        setFacilitiesLoading(false);
      }
    };

    fetchFacilities();
  }, []);


  // Carousel functions
  const getTotalSlides = () => Math.ceil(partners.length / 3);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      const totalSlides = getTotalSlides();
      return totalSlides > 0 ? (prev + 1) % totalSlides : 0;
    });
  }, [partners.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      const totalSlides = getTotalSlides();
      return totalSlides > 0 ? (prev - 1 + totalSlides) % totalSlides : 0;
    });
  }, [partners.length]);

  // Auto-play carousel
  useEffect(() => {
    if (partners.length > 0) {
      const interval = setInterval(() => {
        nextSlide();
      }, 5000); // Change slide every 5 seconds

      return () => clearInterval(interval);
    }
  }, [partners.length, nextSlide]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Floating Background Elements */}
      <FloatingElements />

      {/* Mouse Follower Effect */}
      <MouseFollower />

      {/* Header */}
      <Header />

      {/* Hero Section - Enhanced with Complex Blue Gradients */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 via-blue-700 to-indigo-900 text-white pt-24 pb-20">
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-transparent to-purple-600/20 animate-pulse"></div>
        {/* Radial Gradient for Depth */}
        <div className="absolute inset-0 bg-gradient-radial from-blue-500/10 via-transparent to-transparent"></div>
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-32 right-1/3 w-8 h-8 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            {/* Animated Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-6 animate-fade-in">
              <span className="text-sm font-medium">🎓 Penerimaan Mahasiswa Baru 2024</span>
            </div>

            {/* Main Heading with Complex Gradient Animation */}
            <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              <span className="block bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                Bergabunglah dengan
              </span>
              <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent animate-gradient-x">
                Komunitas Akademik
              </span>
              <span className="block bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 bg-clip-text text-transparent mt-2">
                Politeknik Krakatau
              </span>
            </h2>

            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Raih masa depan gemilang dengan pendidikan berkualitas tinggi dan fasilitas modern
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <a
                href="#"
                className="group relative overflow-hidden bg-gradient-to-r from-white via-blue-50 to-white text-blue-700 px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 transform hover:scale-110 hover:rotate-1"
              >
                <span className="relative z-10 bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                  Daftar Sekarang
                </span>
                {/* Animated gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-gradient-x"></div>
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -skew-x-12 group-hover:animate-shine"></div>
                {/* Ripple effect */}
                <div className="absolute inset-0 rounded-2xl bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500 origin-center"></div>
              </a>

              <a
                href="#"
                className="group relative overflow-hidden border-2 border-white/60 text-white px-10 py-5 rounded-2xl font-semibold text-xl backdrop-blur-md hover:bg-white/10 hover:border-white/80 transition-all duration-500 transform hover:scale-105 hover:-rotate-1"
              >
                <span className="flex items-center space-x-2 relative z-10">
                  <span className="bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent">
                    Pelajari Lebih Lanjut
                  </span>
                  <svg className="w-6 h-6 text-cyan-300 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
                {/* Animated border gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/20 via-blue-400/20 to-indigo-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-gradient-x"></div>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-slide-up" style={{ animationDelay: '0.6s' }}>
              {[
                { number: '2500+', label: 'Mahasiswa Aktif' },
                { number: '150+', label: 'Dosen Berkualitas' },
                { number: '95%', label: 'Tingkat Kepuasan' },
                { number: '24/7', label: 'Support Online' }
              ].map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="text-2xl md:text-3xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm md:text-base text-blue-100">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Spline 3D Scene - Disembunyikan sementara */}
      {/*
      <ScrollReveal direction="up" delay={100}>
        <section className="py-20 bg-gray-50 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-25 h-25 bg-purple-200/20 rounded-full animate-float"></div>
            <div className="absolute top-40 right-24 w-19 h-19 bg-pink-300/20 rounded-full animate-float" style={{ animationDelay: '1.8s' }}></div>
            <div className="absolute bottom-28 left-1/3 w-21 h-21 bg-indigo-300/20 rounded-full animate-float" style={{ animationDelay: '2.7s' }}></div>
            <div className="absolute bottom-20 right-1/4 w-15 h-15 bg-blue-400/20 rounded-full animate-float" style={{ animationDelay: '0.6s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-11 h-11 bg-violet-300/20 rounded-full animate-pulse" style={{ animationDelay: '3.1s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Scene 3D Interaktif
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Jelajahi scene 3D interaktif yang menarik dan dinamis
              </p>
            </div>

            <SplineScene sceneUrl="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
          </div>
        </section>
      </ScrollReveal>
      */}

      {/* Enhanced Berita Terbaru */}
      <ScrollReveal direction="up" delay={300}>
        <section className="py-20 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-16 left-16 w-24 h-24 bg-blue-200/20 rounded-full animate-float"></div>
            <div className="absolute top-32 right-24 w-16 h-16 bg-indigo-300/20 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
            <div className="absolute bottom-24 left-1/3 w-20 h-20 bg-cyan-300/20 rounded-full animate-float" style={{ animationDelay: '3s' }}></div>
            <div className="absolute bottom-16 right-1/4 w-12 h-12 bg-blue-400/20 rounded-full animate-float" style={{ animationDelay: '0.8s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-purple-300/20 rounded-full animate-pulse" style={{ animationDelay: '2.2s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal direction="up" delay={0}>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Berita & Pengumuman Terbaru
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Tetap update dengan informasi terkini dari kegiatan akademik dan kemahasiswaan
                </p>
              </div>
            </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {loading ? (
              // Loading skeleton
              Array.from({ length: 3 }).map((_, index) => (
                <article
                  key={index}
                  className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-pulse"
                >
                  <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-3"></div>
                    <div className="h-6 bg-gray-200 rounded mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </article>
              ))
            ) : error ? (
              // Error state
              <div className="col-span-3 text-center py-12">
                <div className="text-red-500 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Gagal Memuat Berita</h3>
                <p className="text-gray-600">{error}</p>
              </div>
            ) : (
              news.map((newsItem, index) => {
                const delay = `${(index + 1) * 0.1}s`;
                const publishedDate = new Date(newsItem.published_at).toLocaleDateString('id-ID', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                });

                return (
                  <article
                    key={newsItem.id}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift animate-scale-in border border-gray-100 overflow-hidden"
                    style={{ animationDelay: delay }}
                  >
                    {/* Image/Icon */}
                    <div className="h-48 bg-gradient-to-br from-blue-100 via-blue-150 to-blue-200 flex items-center justify-center relative overflow-hidden">
                      {newsItem.image ? (
                        <img
                          src={newsItem.image.startsWith('http') ? newsItem.image : `${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '')}/storage/${newsItem.image}`}
                          alt={newsItem.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            // Fallback to icon if image fails to load
                            const target = e.currentTarget as HTMLImageElement;
                            const fallback = target.nextElementSibling as HTMLDivElement;
                            if (target && fallback) {
                              target.style.display = 'none';
                              fallback.style.display = 'block';
                            }
                          }}
                        />
                      ) : null}
                      <div
                        className={`text-6xl group-hover:scale-110 transition-transform duration-500 relative z-10 ${newsItem.image ? 'hidden' : ''}`}
                      >
                        📄
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-semibold rounded-full shadow-lg">
                          Berita
                        </span>
                      </div>
                      {/* Shine effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 group-hover:animate-shine"></div>
                      {/* Animated gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-200/20 via-indigo-200/20 to-purple-200/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-gradient-xy"></div>
                      {/* Floating particles */}
                      <div className="absolute top-6 left-6 w-1 h-1 bg-blue-400/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-float"></div>
                      <div className="absolute bottom-8 right-8 w-1.5 h-1.5 bg-indigo-400/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-float" style={{ animationDelay: '0.5s' }}></div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center text-sm text-gray-500 mb-3">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {publishedDate}
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                        {newsItem.title}
                      </h3>

                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {newsItem.excerpt || newsItem.content.substring(0, 150) + '...'}
                      </p>

                      <a
                        href={`/news/${newsItem.slug}`}
                        className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300 group-hover:translate-x-1 transform"
                      >
                        <span>Baca selengkapnya</span>
                        <svg className="w-4 h-4 ml-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    </div>

                    {/* Hover border effect */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-300 transition-colors duration-300 pointer-events-none"></div>
                  </article>
                );
              })
            )}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <a
              href="#"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <span>Lihat Semua Berita</span>
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      </ScrollReveal>


      {/* Enhanced Quick Links */}
      <ScrollReveal direction="up" delay={200}>
        <section className="py-20 bg-gradient-to-r from-blue-50 to-white relative overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-28 h-28 bg-green-200/20 rounded-full animate-float"></div>
            <div className="absolute top-40 right-16 w-18 h-18 bg-purple-300/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute bottom-28 left-1/4 w-22 h-22 bg-teal-300/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-20 right-1/3 w-14 h-14 bg-indigo-400/20 rounded-full animate-float" style={{ animationDelay: '3.5s' }}></div>
            <div className="absolute top-3/4 left-3/4 w-10 h-10 bg-cyan-300/20 rounded-full animate-pulse" style={{ animationDelay: '1.8s' }}></div>
            <div className="absolute top-1/3 right-1/2 w-6 h-6 bg-blue-400/20 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal direction="up" delay={0}>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Layanan Unggulan Kami
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Akses berbagai layanan digital terintegrasi untuk mendukung kegiatan akademik Anda
                </p>
              </div>
            </ScrollReveal>

          {servicesLoading ? (
            // Loading state with colored placeholders
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {Array.from({ length: 4 }).map((_, index) => {
                const delay = `${(index + 1) * 0.1}s`;
                const colors = [
                  'from-blue-100 to-blue-200',
                  'from-green-100 to-green-200',
                  'from-purple-100 to-purple-200',
                  'from-orange-100 to-orange-200'
                ];
                return (
                  <div
                    key={index}
                    className={`group relative bg-gradient-to-br ${colors[index]} p-8 rounded-2xl animate-pulse border border-white/50 backdrop-blur-sm overflow-hidden`}
                    style={{ animationDelay: delay }}
                  >
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                      <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform rotate-12"></div>
                    </div>

                    {/* Icon Placeholder */}
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/50 rounded-2xl mb-6">
                      <div className="w-8 h-8 bg-gray-300 rounded"></div>
                    </div>

                    {/* Content Placeholder */}
                    <div className="h-6 bg-white/50 rounded mb-3"></div>
                    <div className="h-4 bg-white/30 rounded mb-2"></div>
                    <div className="h-4 bg-white/30 rounded w-3/4"></div>
                  </div>
                );
              })}
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada Layanan</h3>
              <p className="text-gray-500">Layanan akan segera ditambahkan.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => {
                const delay = `${(index + 1) * 0.1}s`;
                console.log('Service object:', service); // Debug log
                console.log('Service bg_color:', service.bg_color); // Debug log
                return (
                  <a
                    key={service.id}
                    href={service.href || '#'}
                    className={`group relative bg-gradient-to-br ${service.color && service.color !== 'null' && service.color !== 'undefined' ? service.color.replace('500', '100') + ' ' + service.color.replace('500', '200') : 'from-blue-100 to-blue-200'} p-8 rounded-2xl hover-lift animate-scale-in border border-white/50 backdrop-blur-sm overflow-hidden`}
                    style={{ animationDelay: delay }}
                  >
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
                      <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform rotate-12"></div>
                    </div>

                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg relative overflow-hidden`}>
                      <span className="text-3xl relative z-10">{service.icon}</span>
                      {/* Animated inner glow */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-50 transition-opacity duration-500 animate-gradient-x`}></div>
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -skew-x-12 group-hover:animate-shine"></div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                      {service.description}
                    </p>

                    {/* Hover Arrow */}
                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:animate-shine"></div>

                    {/* Animated gradient background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-700 animate-gradient-xy`}></div>

                    {/* Floating particles effect */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-float"></div>
                    <div className="absolute bottom-6 left-6 w-1 h-1 bg-white/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-float" style={{ animationDelay: '1s' }}></div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </section>
      </ScrollReveal>

      {/* Fasilitas Kampus */}
      <ScrollReveal direction="up" delay={400}>
        <section className="py-20 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-24 left-24 w-26 h-26 bg-emerald-200/20 rounded-full animate-float"></div>
            <div className="absolute top-36 right-20 w-20 h-20 bg-teal-300/20 rounded-full animate-float" style={{ animationDelay: '2.5s' }}></div>
            <div className="absolute bottom-32 left-1/3 w-24 h-24 bg-cyan-300/20 rounded-full animate-float" style={{ animationDelay: '1.2s' }}></div>
            <div className="absolute bottom-24 right-1/4 w-16 h-16 bg-green-400/20 rounded-full animate-float" style={{ animationDelay: '3.8s' }}></div>
            <div className="absolute top-2/3 left-2/3 w-12 h-12 bg-blue-300/20 rounded-full animate-pulse" style={{ animationDelay: '0.9s' }}></div>
            <div className="absolute top-1/4 right-3/4 w-8 h-8 bg-indigo-400/20 rounded-full animate-bounce" style={{ animationDelay: '1.7s' }}></div>
            <div className="absolute bottom-1/3 left-1/2 w-6 h-6 bg-purple-300/20 rounded-full animate-float" style={{ animationDelay: '4.2s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal direction="up" delay={0}>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Fasilitas Modern Kampus
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Nikmati fasilitas lengkap dan modern yang mendukung kegiatan belajar mengajar serta pengembangan diri mahasiswa
                </p>
              </div>
            </ScrollReveal>

            {facilitiesLoading ? (
              // Loading state with colored placeholders
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 3 }).map((_, index) => {
                  const delay = `${(index + 1) * 0.1}s`;
                  const colors = [
                    'from-emerald-100 to-emerald-200',
                    'from-teal-100 to-teal-200',
                    'from-cyan-100 to-cyan-200'
                  ];
                  return (
                    <div
                      key={index}
                      className={`group relative bg-gradient-to-br ${colors[index]} p-6 rounded-xl animate-pulse border border-white/50 backdrop-blur-sm overflow-hidden`}
                      style={{ animationDelay: delay }}
                    >
                      {/* Background Pattern */}
                      <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
                        <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform rotate-12"></div>
                      </div>

                      {/* Icon Placeholder */}
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-white/50 rounded-xl mb-4">
                        <div className="w-6 h-6 bg-gray-300 rounded"></div>
                      </div>

                      {/* Content Placeholder */}
                      <div className="h-5 bg-white/50 rounded mb-2"></div>
                      <div className="h-4 bg-white/30 rounded mb-3"></div>
                      <div className="space-y-1">
                        <div className="h-3 bg-white/30 rounded"></div>
                        <div className="h-3 bg-white/30 rounded w-3/4"></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : facilities.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada Fasilitas</h3>
                <p className="text-gray-500">Fasilitas kampus akan segera ditambahkan.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {facilities.map((facility, index) => {
                  const delay = `${(index + 1) * 0.1}s`;
                  console.log('Facility object:', facility); // Debug log
                  console.log('Facility bg_color:', facility.bg_color); // Debug log
                  return (
                    <div
                      key={facility.id}
                      className={`group relative bg-gradient-to-br ${facility.color && facility.color !== 'null' && facility.color !== 'undefined' ? facility.color.replace('500', '100') + ' ' + facility.color.replace('500', '200') : 'from-emerald-100 to-emerald-200'} p-6 rounded-xl hover-lift animate-scale-in border border-white/50 backdrop-blur-sm overflow-hidden`}
                      style={{ animationDelay: delay }}
                    >
                      {/* Background Pattern */}
                      <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
                        <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform rotate-12"></div>
                      </div>

                      {/* Icon */}
                      <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${facility.color} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg relative overflow-hidden`}>
                        <span className="text-2xl relative z-10">{facility.icon}</span>
                        {/* Animated inner glow */}
                        <div className={`absolute inset-0 bg-gradient-to-r ${facility.color} opacity-0 group-hover:opacity-50 transition-opacity duration-500 animate-gradient-x`}></div>
                      </div>

                      {/* Content */}
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-300">
                        {facility.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3 group-hover:text-gray-700 transition-colors duration-300">
                        {facility.description}
                      </p>

                      {/* Features List */}
                      {facility.features && facility.features.length > 0 && (
                        <ul className="space-y-1">
                          {facility.features.slice(0, 4).map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-center text-xs text-gray-600">
                              <svg className="w-3 h-3 text-green-500 mr-1.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Hover Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${facility.color} opacity-0 group-hover:opacity-5 transition-opacity duration-700 animate-gradient-xy`}></div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
        </ScrollReveal>
  
        {/* Testimoni Alumni */}
        <ScrollReveal direction="up" delay={500}>
          <TestimonialsSection />
        </ScrollReveal>

      {/* Kerjasama & Mitra */}
      <ScrollReveal direction="up" delay={600}>
        <section className="py-20 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
          {/* Parallax Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200/20 rounded-full animate-float"></div>
            <div className="absolute top-32 right-20 w-24 h-24 bg-blue-300/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-blue-400/20 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
            <div className="absolute bottom-32 right-1/3 w-16 h-16 bg-blue-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal direction="up" delay={0}>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Kerjasama & Mitra Kami
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Kolaborasi strategis dengan berbagai institusi dan perusahaan untuk kemajuan pendidikan
                </p>
              </div>
            </ScrollReveal>

            {/* Carousel Container */}
            <div className="relative max-w-5xl mx-auto">
              {partners.length === 0 ? (
                // Error state jika tidak ada data
                <div className="text-center py-12">
                  <div className="text-red-500 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Gagal Memuat Data Mitra</h3>
                  <p className="text-gray-600">Tidak dapat mengambil data dari server. Periksa koneksi internet atau coba lagi nanti.</p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl">
                  <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                    {/* Group partners into slides of 3 */}
                    {Array.from({ length: Math.ceil(partners.length / 3) }, (_, slideIndex) => {
                      const startIndex = slideIndex * 3;
                      const slidePartners = partners.slice(startIndex, startIndex + 3);
                      return slidePartners;
                    }).map((slide, slideIndex) => (
                      <div key={slideIndex} className="flex-shrink-0 w-full flex justify-center space-x-6 py-8">
                        {slide.map((partner, partnerIndex) => (
                          <div
                            key={partner.id}
                            className="flex-shrink-0 w-48 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover-lift border border-gray-100 overflow-hidden group"
                          >
                            {/* Partner Logo/Icon */}
                            <div className={`h-32 bg-gradient-to-r ${partner.color} flex items-center justify-center relative overflow-hidden`}>
                              {partner.logo ? (
                                <img
                                  src={`${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '')}/storage/${partner.logo}`}
                                  alt={partner.name}
                                  className="w-16 h-16 object-cover relative z-10 rounded-lg"
                                />
                              ) : (
                                <span className="text-4xl relative z-10">🏢</span>
                              )}
                              {/* Animated background */}
                              <div className={`absolute inset-0 bg-gradient-to-r ${partner.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 animate-gradient-x`}></div>
                              {/* Shine effect */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -skew-x-12 group-hover:animate-shine"></div>
                            </div>

                            {/* Partner Logo and Name */}
                            <div className="p-6 text-center">
                              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${partner.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                <span className="text-2xl">{partner.logo}</span>
                              </div>
                              <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                                {partner.name}
                              </h3>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {partners.length > 0 && (
                <>
                  {/* Navigation Arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
                  >
                    <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
                  >
                    <svg className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {/* Carousel Indicators */}
                  <div className="flex justify-center space-x-3 mt-8">
                    {Array.from({ length: Math.ceil(partners.length / 3) }, (_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          currentSlide === index
                            ? 'bg-blue-600 scale-125'
                            : 'bg-blue-300 hover:bg-blue-400'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}
