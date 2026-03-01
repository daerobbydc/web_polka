import { useState, useEffect, useCallback } from 'react';
import ThreeDCard from './ThreeDCard';
import LoadingSpinner from './LoadingSpinner';
import { alumniTestimonialsApi, TestimonialItem } from '../lib/api';

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const itemsPerSlide = 3;
  const getTotalSlides = useCallback(() => Math.ceil(testimonials.length / itemsPerSlide), [testimonials.length]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      const totalSlides = getTotalSlides();
      return totalSlides > 1 ? (prev + 1) % totalSlides : 0;
    });
  }, [getTotalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      const totalSlides = getTotalSlides();
      return totalSlides > 1 ? (prev - 1 + totalSlides) % totalSlides : 0;
    });
  }, [getTotalSlides]);

  // Auto-slide
  useEffect(() => {
    if (testimonials.length > itemsPerSlide) {
      const interval = setInterval(() => {
        nextSlide();
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length, nextSlide]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const data = await alumniTestimonialsApi.getAll();
      setTestimonials(data.data);
    } catch (err) {
      setError('Gagal memuat testimoni alumni');
      console.error('Error fetching testimonials:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
              💬 Testimoni Alumni
            </span>
            <h2 className="text-4xl font-bold text-white mb-4">
              Apa Kata Alumni?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Cerita sukses dari mereka yang telah menyelesaikan pendidikan di Politeknik Krakatau
            </p>
          </div>
          <div className="flex justify-center">
            <LoadingSpinner />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
              💬 Testimoni Alumni
            </span>
            <h2 className="text-4xl font-bold text-white mb-4">
              Apa Kata Alumni?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Cerita sukses dari mereka yang telah menyelesaikan pendidikan di Politeknik Krakatau
            </p>
          </div>
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 max-w-md mx-auto">
              <svg className="w-12 h-12 text-white/60 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-white font-medium">{error}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return (
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
              💬 Testimoni Alumni
            </span>
            <h2 className="text-4xl font-bold text-white mb-4">
              Apa Kata Alumni?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Cerita sukses dari mereka yang telah menyelesaikan pendidikan di Politeknik Krakatau
            </p>
          </div>
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 max-w-md mx-auto">
              <svg className="w-12 h-12 text-white/60 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-white">Belum ada testimoni alumni yang tersedia</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
            💬 Testimoni Alumni
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">
            Apa Kata Alumni?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Cerita sukses dari mereka yang telah menyelesaikan pendidikan di Politeknik Krakatau
          </p>
        </div>

        {/* Testimonials Slider - Style like Partners */}
        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: Math.ceil(testimonials.length / itemsPerSlide) }, (_, slideIndex) => {
                const startIndex = slideIndex * itemsPerSlide;
                return testimonials.slice(startIndex, startIndex + itemsPerSlide);
              }).map((slide, slideIndex) => (
                <div key={slideIndex} className="flex-shrink-0 w-full flex justify-center gap-8 py-8">
                  {slide.map((testimonial) => (
                    <ThreeDCard key={testimonial.id} className="flex-shrink-0 w-80">
                      <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-2xl shadow-md border border-gray-200 text-center group hover:shadow-xl transition-shadow h-full">
                        <div className="h-32 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center mb-4 overflow-hidden">
                          {testimonial.photo ? (
                            <img
                              src={testimonial.photo}
                              alt={testimonial.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-5xl">👤</span>
                          )}
                        </div>
                        <div className="text-xs text-blue-600 font-semibold mb-1">
                          {testimonial.program} • {testimonial.graduation_year}
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">{testimonial.name}</h3>
                        <p className="text-sm text-gray-600 line-clamp-3">
                          "{testimonial.message}"
                        </p>
                      </div>
                    </ThreeDCard>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          {testimonials.length > itemsPerSlide && (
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
          {testimonials.length > itemsPerSlide && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: Math.ceil(testimonials.length / itemsPerSlide) }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index ? 'bg-blue-400 w-8' : 'bg-white/40 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
