'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { newsApi, partnersApi, servicesApi, facilitiesApi, settingsApi } from '../lib/api';
import type { NewsItem, PartnerItem, ServiceItem, FacilityItem, StatisticsData } from '../lib/api';
import ScrollToTop from '../components/ScrollToTop';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TestimonialsSection from '../components/TestimonialsSection';
import ParticlesBackground from '../components/ParticlesBackground';
import { ScrollReveal3D, StaggerContainer, MagneticButton } from '../components/ParallaxSection';
import { GradientText } from '../components/AnimatedText';
import ThreeDCard from '../components/ThreeDCard';
import { NavyButton } from '../components/Button';
import { NewsCard, ServiceCard } from '../components/Card';

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [facilities, setFacilities] = useState<FacilityItem[]>([]);
  const [statistics, setStatistics] = useState<StatisticsData>({
    mahasiswa: { value: 2500, suffix: '+', label: 'Mahasiswa Aktif' },
    dosen: { value: 150, suffix: '+', label: 'Dosen Berkualitas' },
    kepuasan: { value: 95, suffix: '%', label: 'Tingkat Kepuasan' },
    mitra: { value: 50, suffix: '+', label: 'Mitra Industri' },
  });
  const [loading, setLoading] = useState(true);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [facilitiesLoading, setFacilitiesLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentNewsSlide, setCurrentNewsSlide] = useState(0);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await newsApi.getAll(1);
        setNews(response.data.slice(0, 3));
      } catch (err) {
        console.error('Error fetching news:', err);
        setNews([
          {
            id: 1,
            title: "Workshop Digital Marketing 2024",
            content: "Pelatihan intensif keterampilan digital marketing untuk mahasiswa.",
            excerpt: "Pelatihan intensif keterampilan digital marketing untuk mahasiswa.",
            slug: "workshop-digital-marketing-2024",
            is_published: true,
            published_at: "2024-12-15T00:00:00.000000Z",
            created_at: "2024-12-15T00:00:00.000000Z",
            updated_at: "2024-12-15T00:00:00.000000Z"
          },
          {
            id: 2,
            title: "Pengumuman Beasiswa Unggulan",
            content: "Program beasiswa untuk mahasiswa berprestasi dengan IPK minimal 3.5.",
            excerpt: "Program beasiswa untuk mahasiswa berprestasi dengan IPK minimal 3.5.",
            slug: "pengumuman-beasiswa-unggulan",
            is_published: true,
            published_at: "2024-12-12T00:00:00.000000Z",
            created_at: "2024-12-12T00:00:00.000000Z",
            updated_at: "2024-12-12T00:00:00.000000Z"
          },
          {
            id: 3,
            title: "Seminar Nasional AI & Machine Learning",
            content: "Diskusi mendalam tentang perkembangan Artificial Intelligence.",
            excerpt: "Diskusi mendalam tentang perkembangan Artificial Intelligence.",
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
        setPartners([]);
      }
    };

    fetchPartners();
  }, []);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setServicesLoading(true);
        const response = await servicesApi.getAll();
        const servicesData = response.data?.data || response.data || [];
        setServices(servicesData);
      } catch (err) {
        console.error('Error fetching services:', err);
        setServices([]);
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
        const facilitiesData = response.data?.data || response.data || [];
        setFacilities(facilitiesData);
      } catch (err) {
        console.error('Error fetching facilities:', err);
        setFacilities([]);
      } finally {
        setFacilitiesLoading(false);
      }
    };

    fetchFacilities();
  }, []);

  // Fetch statistics from backend
  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        const data = await settingsApi.getStatistics();
        if (data) {
          setStatistics(data);
        }
      } catch (err) {
        console.error('Error fetching statistics:', err);
        // Keep default values on error
      }
    };

    fetchStatistics();
  }, []);

  // Carousel functions
  const getTotalSlides = useCallback(() => Math.ceil(partners.length / 3), [partners.length]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      const totalSlides = getTotalSlides();
      return totalSlides > 0 ? (prev + 1) % totalSlides : 0;
    });
  }, [getTotalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      const totalSlides = getTotalSlides();
      return totalSlides > 0 ? (prev - 1 + totalSlides) % totalSlides : 0;
    });
  }, [getTotalSlides]);

  useEffect(() => {
    if (partners.length > 0) {
      const interval = setInterval(() => {
        nextSlide();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [partners.length, nextSlide]);

  // News Slider Functions
  const itemsPerNewsSlide = 3;
  const getTotalNewsSlides = useCallback(() => Math.ceil(news.length / itemsPerNewsSlide), [news.length]);

  const nextNewsSlide = useCallback(() => {
    setCurrentNewsSlide((prev) => {
      const totalSlides = getTotalNewsSlides();
      return totalSlides > 1 ? (prev + 1) % totalSlides : 0;
    });
  }, [getTotalNewsSlides]);

  const prevNewsSlide = useCallback(() => {
    setCurrentNewsSlide((prev) => {
      const totalSlides = getTotalNewsSlides();
      return totalSlides > 1 ? (prev - 1 + totalSlides) % totalSlides : 0;
    });
  }, [getTotalNewsSlides]);

  // Auto-slide for news
  useEffect(() => {
    if (news.length > itemsPerNewsSlide) {
      const interval = setInterval(() => {
        nextNewsSlide();
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [news.length, nextNewsSlide]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header />

      {/* Hero Section dengan Background Navy seperti Footer */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900">
        {/* Particles Background */}
        <ParticlesBackground 
          particleCount={80}
          color="#60a5fa"
          connectParticles={true}
          mouseInteraction={true}
          className="opacity-30"
        />

        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-blue-900/70 to-indigo-900/80" />
        
        {/* Animated Background Elements - Blob Effects seperti Footer */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-800/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '4s' }} />
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '3s' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center">
            {/* Main Heading */}
            <ScrollReveal3D direction="up" delay={200}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="block text-white mb-2">
                  Bergabunglah Bersama
                </span>
                <span className="block mb-2">
                  <GradientText text="Politeknik Krakatau" gradient="from-blue-300 via-white to-indigo-300" animate={true} />
                </span>
              </h1>
            </ScrollReveal3D>

            {/* Subtitle */}
            <ScrollReveal3D direction="up" delay={400}>
              <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                Raih masa depan gemilang dengan pendidikan vokasi berkualitas tinggi, 
                fasilitas modern, dan jaringan industri yang luas.
              </p>
            </ScrollReveal3D>

            {/* CTA Buttons */}
            <ScrollReveal3D direction="up" delay={500}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <MagneticButton href="/program-studi" className="group">
                  <span className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-gray-900 shadow-lg hover:shadow-xl transition-all duration-300">
                    Daftar Sekarang
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </MagneticButton>
                
                <MagneticButton href="/profil" className="group">
                  <span className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold rounded-xl border-2 border-white/50 text-gray-900 bg-white hover:bg-gray-100 hover:border-white shadow-lg transition-all duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Profil Kampus
                  </span>
                </MagneticButton>
              </div>
            </ScrollReveal3D>

            {/* Stats */}
            <ScrollReveal3D direction="up" delay={600}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
                <div className="group bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover-lift">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400/30 to-indigo-600/30 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">🎓</span>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300 text-transparent bg-gradient-to-r from-white to-blue-200 bg-clip-text">
                    <Counter end={statistics.mahasiswa.value} suffix={statistics.mahasiswa.suffix} />
                  </div>
                  <div className="text-sm md:text-base text-blue-200">
                    {statistics.mahasiswa.label}
                  </div>
                </div>

                <div className="group bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover-lift">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400/30 to-indigo-600/30 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">👨‍🏫</span>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300 text-transparent bg-gradient-to-r from-white to-blue-200 bg-clip-text">
                    <Counter end={statistics.dosen.value} suffix={statistics.dosen.suffix} />
                  </div>
                  <div className="text-sm md:text-base text-blue-200">
                    {statistics.dosen.label}
                  </div>
                </div>

                <div className="group bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover-lift">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400/30 to-indigo-600/30 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">⭐</span>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300 text-transparent bg-gradient-to-r from-white to-blue-200 bg-clip-text">
                    <Counter end={statistics.kepuasan.value} suffix={statistics.kepuasan.suffix} />
                  </div>
                  <div className="text-sm md:text-base text-blue-200">
                    {statistics.kepuasan.label}
                  </div>
                </div>

                <div className="group bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover-lift">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400/30 to-indigo-600/30 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl">🤝</span>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300 text-transparent bg-gradient-to-r from-white to-blue-200 bg-clip-text">
                    <Counter end={statistics.mitra.value} suffix={statistics.mitra.suffix} />
                  </div>
                  <div className="text-sm md:text-base text-blue-200">
                    {statistics.mitra.label}
                  </div>
                </div>
              </div>
            </ScrollReveal3D>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* News Section dengan Background Terang */}
      <section className="py-24 relative overflow-hidden bg-gray-50">
        {/* Background Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-200/30 rounded-full animate-float blur-3xl" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-indigo-200/20 rounded-full animate-float blur-3xl" style={{ animationDelay: '2s' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
                📰 Informasi Terkini
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Berita & <GradientText text="Pengumuman" gradient="from-blue-800 to-indigo-600" />
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Tetap update dengan informasi terkini dari kegiatan akademik dan kemahasiswaan
              </p>
            </div>
          </ScrollReveal3D>

          {loading ? (
            <div className="flex justify-center gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl h-96 w-96 animate-pulse shadow-md overflow-hidden">
                  <div className="h-48 bg-gray-200 animate-pulse" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-1/4" />
                    <div className="h-6 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : news.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Berita akan segera ditambahkan.</p>
            </div>
          ) : (
            <div className="relative max-w-6xl mx-auto">
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentNewsSlide * 100}%)` }}
                >
                  {Array.from({ length: Math.ceil(news.length / itemsPerNewsSlide) }, (_, slideIndex) => {
                    const startIndex = slideIndex * itemsPerNewsSlide;
                    return news.slice(startIndex, startIndex + itemsPerNewsSlide);
                  }).map((slide, slideIndex) => (
                    <div key={slideIndex} className="flex-shrink-0 w-full flex justify-center gap-6 py-8">
                      {slide.map((newsItem, index) => (
                        <ThreeDCard key={newsItem.id} className="flex-shrink-0 w-96">
                          <a href={`/news/${newsItem.slug}`} className="block group h-full">
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group-hover:shadow-2xl group-hover:border-blue-200 transition-all duration-300 h-full flex flex-col">
                              {/* Image Container */}
                              <div className="relative h-48 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
                                  {newsItem.image ? (
                                    <img
                                      src={newsItem.image}
                                      alt={newsItem.title}
                                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                      <span className="text-6xl">📰</span>
                                    </div>
                                  )}
                                </div>
                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                
                                {/* Category Badge */}
                                <div className="absolute top-4 left-4">
                                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-blue-600 text-xs font-bold rounded-full shadow-md">
                                    BERITA
                                  </span>
                                </div>
                                
                                {/* Date Badge */}
                                <div className="absolute bottom-4 left-4">
                                  <span className="px-3 py-1 bg-blue-600/90 backdrop-blur-sm text-white text-xs font-medium rounded-full shadow-md flex items-center gap-1">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    {new Date(newsItem.published_at).toLocaleDateString('id-ID', {
                                      day: 'numeric',
                                      month: 'short',
                                      year: 'numeric'
                                    })}
                                  </span>
                                </div>
                              </div>
                              
                              {/* Content */}
                              <div className="p-6 flex flex-col flex-grow">
                                <h3 className="font-bold text-xl text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                                  {newsItem.title}
                                </h3>
                                <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
                                  {newsItem.excerpt || (newsItem.content ? newsItem.content.substring(0, 120) + '...' : '')}
                                </p>
                                
                                {/* Read More Link */}
                                <div className="flex items-center text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all">
                                  <span>Baca Selengkapnya</span>
                                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </a>
                        </ThreeDCard>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              {news.length > itemsPerNewsSlide && (
                <>
                  <button
                    onClick={prevNewsSlide}
                    className="absolute -left-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform border border-gray-200 z-10"
                  >
                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextNewsSlide}
                    className="absolute -right-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform border border-gray-200 z-10"
                  >
                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              {/* Indicators */}
              {news.length > itemsPerNewsSlide && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: Math.ceil(news.length / itemsPerNewsSlide) }, (_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentNewsSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        currentNewsSlide === index ? 'bg-blue-600 w-8' : 'bg-blue-300'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="text-center mt-12">
            <NavyButton href="/news" className="group">
              Lihat Semua Berita
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </NavyButton>
          </div>
        </div>
      </section>

      {/* Services Section dengan Gradient Navy */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-pattern-grid opacity-10" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
                🚀 Layanan Digital
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Layanan <GradientText text="Unggulan" gradient="from-blue-300 to-indigo-300" />
              </h2>
              <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                Akses berbagai layanan digital terintegrasi untuk mendukung kegiatan akademik Anda
              </p>
            </div>
          </ScrollReveal3D>

          {servicesLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl h-64 animate-pulse border border-white/10" />
              ))}
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-blue-300 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <p className="text-blue-200">Layanan akan segera ditambahkan.</p>
            </div>
          ) : (
            <StaggerContainer staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service) => (
                <ThreeDCard key={service.id} className="h-full">
                  <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-500 hover-lift h-full group">
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <span className="text-3xl">{service.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-blue-100">{service.description}</p>
                    <div className="mt-4 flex items-center text-blue-300 group-hover:text-white transition-colors">
                      <span className="text-sm">Selengkapnya</span>
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </ThreeDCard>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
                🏢 Fasilitas Modern
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Fasilitas <GradientText text="Kampus" gradient="from-blue-800 to-indigo-600" />
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Nikmati fasilitas lengkap dan modern yang mendukung kegiatan belajar mengajar
              </p>
            </div>
          </ScrollReveal3D>

          {facilitiesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-100 rounded-2xl h-64 animate-pulse" />
              ))}
            </div>
          ) : facilities.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Fasilitas kampus akan segera ditambahkan.</p>
            </div>
          ) : (
            <StaggerContainer staggerDelay={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {facilities.map((facility) => (
                <ThreeDCard key={facility.id} className="h-full">
                  <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 h-full group">
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${facility.color} rounded-xl mb-4 text-2xl group-hover:scale-110 transition-transform`}>
                      {facility.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{facility.title}</h3>
                    <p className="text-gray-600 text-sm">{facility.description}</p>
                    {facility.features && (
                      <ul className="mt-4 space-y-2">
                        {facility.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </ThreeDCard>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* Testimonials Section dengan Navy Background */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <ParticlesBackground particleCount={50} color="#60a5fa" className="opacity-20" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
        </div>
        <div className="relative z-10">
          <ScrollReveal3D direction="up">
            <TestimonialsSection />
          </ScrollReveal3D>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
                🤝 Kerjasama
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                Mitra <GradientText text="Strategis" gradient="from-blue-800 to-indigo-600" />
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Kolaborasi dengan berbagai institusi dan perusahaan untuk kemajuan pendidikan
              </p>
            </div>
          </ScrollReveal3D>

          {partners.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Mitra akan segera ditambahkan.</p>
            </div>
          ) : (
            <div className="relative max-w-5xl mx-auto">
              <div className="overflow-hidden rounded-2xl">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {Array.from({ length: Math.ceil(partners.length / 3) }, (_, slideIndex) => {
                    const startIndex = slideIndex * 3;
                    return partners.slice(startIndex, startIndex + 3);
                  }).map((slide, slideIndex) => (
                    <div key={slideIndex} className="flex-shrink-0 w-full flex justify-center gap-8 py-8">
                      {slide.map((partner) => (
                        <ThreeDCard key={partner.id} className="flex-shrink-0 w-64">
                          <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl shadow-md border border-gray-200 text-center group hover:shadow-xl transition-shadow">
                            <div className={`h-32 bg-gradient-to-r ${partner.color} rounded-xl flex items-center justify-center mb-4`}>
                              <span className="text-5xl">{partner.logo || '🏢'}</span>
                            </div>
                            <h3 className="font-bold text-gray-900">{partner.name}</h3>
                          </div>
                        </ThreeDCard>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              {partners.length > 3 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute -left-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform border border-gray-200 z-10"
                  >
                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute -right-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform border border-gray-200 z-10"
                  >
                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              {/* Indicators */}
              {partners.length > 3 && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: Math.ceil(partners.length / 3) }, (_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        currentSlide === index ? 'bg-blue-600 w-8' : 'bg-blue-300'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top */}
      <ScrollToTop />
    </div>
  );
}

// Counter Component for Stats
function Counter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}
