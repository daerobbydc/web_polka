import { useState, useEffect } from 'react';
import TestimonialCard from './TestimonialCard';
import LoadingSpinner from './LoadingSpinner';
import { alumniTestimonialsApi, TestimonialItem } from '../lib/api';

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-25 h-25 bg-orange-200/20 rounded-full animate-float"></div>
          <div className="absolute top-40 right-24 w-19 h-19 bg-yellow-300/20 rounded-full animate-float" style={{ animationDelay: '1.8s' }}></div>
          <div className="absolute bottom-28 left-1/3 w-21 h-21 bg-amber-300/20 rounded-full animate-float" style={{ animationDelay: '2.7s' }}></div>
          <div className="absolute bottom-20 right-1/4 w-15 h-15 bg-red-400/20 rounded-full animate-float" style={{ animationDelay: '0.6s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-11 h-11 bg-pink-300/20 rounded-full animate-pulse" style={{ animationDelay: '3.1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Testimoni Alumni
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Apa kata mereka yang telah menyelesaikan pendidikan di Politeknik Krakatau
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
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-25 h-25 bg-red-200/20 rounded-full animate-float"></div>
          <div className="absolute top-40 right-24 w-19 h-19 bg-pink-300/20 rounded-full animate-float" style={{ animationDelay: '1.8s' }}></div>
          <div className="absolute bottom-28 left-1/3 w-21 h-21 bg-orange-300/20 rounded-full animate-float" style={{ animationDelay: '2.7s' }}></div>
          <div className="absolute bottom-20 right-1/4 w-15 h-15 bg-yellow-400/20 rounded-full animate-float" style={{ animationDelay: '0.6s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-11 h-11 bg-amber-300/20 rounded-full animate-pulse" style={{ animationDelay: '3.1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Testimoni Alumni
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Apa kata mereka yang telah menyelesaikan pendidikan di Politeknik Krakatau
            </p>
          </div>
          <div className="text-center">
            <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md mx-auto">
              <svg className="w-12 h-12 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return (
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-25 h-25 bg-gray-200/20 rounded-full animate-float"></div>
          <div className="absolute top-40 right-24 w-19 h-19 bg-slate-300/20 rounded-full animate-float" style={{ animationDelay: '1.8s' }}></div>
          <div className="absolute bottom-28 left-1/3 w-21 h-21 bg-zinc-300/20 rounded-full animate-float" style={{ animationDelay: '2.7s' }}></div>
          <div className="absolute bottom-20 right-1/4 w-15 h-15 bg-neutral-400/20 rounded-full animate-float" style={{ animationDelay: '0.6s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-11 h-11 bg-stone-300/20 rounded-full animate-pulse" style={{ animationDelay: '3.1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Testimoni Alumni
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Apa kata mereka yang telah menyelesaikan pendidikan Politeknik Krakatau
            </p>
          </div>
          <div className="text-center">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 max-w-md mx-auto">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-gray-500">Belum ada testimoni alumni yang tersedia</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-25 h-25 bg-purple-200/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-24 w-19 h-19 bg-violet-300/20 rounded-full animate-float" style={{ animationDelay: '1.8s' }}></div>
        <div className="absolute bottom-28 left-1/3 w-21 h-21 bg-fuchsia-300/20 rounded-full animate-float" style={{ animationDelay: '2.7s' }}></div>
        <div className="absolute bottom-20 right-1/4 w-15 h-15 bg-pink-400/20 rounded-full animate-float" style={{ animationDelay: '0.6s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-11 h-11 bg-rose-300/20 rounded-full animate-pulse" style={{ animationDelay: '3.1s' }}></div>
        <div className="absolute top-3/4 right-1/3 w-9 h-9 bg-indigo-300/20 rounded-full animate-bounce" style={{ animationDelay: '1.3s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Testimoni Alumni
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Apa kata mereka yang telah menyelesaikan pendidikan di POLKA AC.ID
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              program={testimonial.program}
              graduationYear={testimonial.graduation_year}
              message={testimonial.message}
              photo={testimonial.photo || undefined}
              delay={`${index * 0.1}s`}
              className="animate-fade-in"
            />
          ))}
        </div>
      </div>
    </section>
  );
}