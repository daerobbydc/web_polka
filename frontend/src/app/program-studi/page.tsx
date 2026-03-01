'use client';

import { useState, useEffect } from 'react';
import { programsApi } from '../../lib/api';
import type { ProgramItem } from '../../lib/api';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { ScrollReveal3D, StaggerContainer } from '../../components/ParallaxSection';
import { GradientText } from '../../components/AnimatedText';
import ThreeDCard from '../../components/ThreeDCard';

export default function ProgramStudi() {
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await programsApi.getAll();
        setPrograms(response.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching programs:', err);
        setError('Gagal memuat data program studi');
        setPrograms([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  const getProgramColor = (index: number) => {
    const gradients = [
      'from-blue-600 to-blue-800',
      'from-indigo-600 to-indigo-800',
      'from-purple-600 to-purple-800',
      'from-cyan-600 to-cyan-800',
      'from-teal-600 to-teal-800',
      'from-violet-600 to-violet-800'
    ];
    return gradients[index % gradients.length];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-blue-200">Memuat program studi...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Gagal Memuat Data</h3>
          <p className="text-blue-200">Tidak dapat mengambil data program studi dari server.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <Header />

      {/* Hero Section dengan Navy Gradient */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white pt-24 pb-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-800/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '4s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <ScrollReveal3D direction="up">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-6 border border-white/20">
                🎓 Pilihan Karir
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Program <GradientText text="Studi" gradient="from-blue-300 via-white to-indigo-300" />
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                Pilih program studi yang sesuai dengan passion dan karir impian Anda
              </p>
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
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-200/30 rounded-full animate-float blur-3xl" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-indigo-200/20 rounded-full animate-float blur-3xl" style={{ animationDelay: '2s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {programs.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada Program Studi</h3>
              <p className="text-gray-500">Program studi akan segera ditambahkan.</p>
            </div>
          ) : (
            <StaggerContainer staggerDelay={100} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program, index) => {
                const colorGradient = getProgramColor(index);
                return (
                  <ThreeDCard key={program.id} className="h-full">
                    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 h-full flex flex-col">
                      <div className={`bg-gradient-to-r ${colorGradient} text-white p-6`}>
                        <h3 className="text-2xl font-bold">{program.name}</h3>
                        <p className="text-white/80">{program.degree} - {program.duration_years} Tahun</p>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <p className="text-gray-700 mb-4">{program.description}</p>

                        {program.curriculum && (
                          <div className="space-y-2 mb-6">
                            <h4 className="font-semibold text-gray-900">Mata Kuliah Utama:</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {program.curriculum.split(',').slice(0, 5).map((course, courseIndex) => (
                                <li key={courseIndex} className="flex items-center">
                                  <svg className="w-4 h-4 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                                  </svg>
                                  {course.trim()}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {program.career_prospects && (
                          <div className="space-y-2 mt-auto">
                            <h4 className="font-semibold text-gray-900">Prospek Karir:</h4>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {program.career_prospects.split(',').slice(0, 4).map((career, careerIndex) => (
                                <li key={careerIndex} className="flex items-center">
                                  <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  {career.trim()}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Decorative bottom border */}
                      <div className={`h-1 bg-gradient-to-r ${colorGradient}`}></div>
                    </div>
                  </ThreeDCard>
                );
              })}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal3D direction="up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Siap Memulai <GradientText text="Perjalanan" gradient="from-blue-300 to-indigo-300" /> Anda?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Daftar sekarang dan jadilah bagian dari komunitas akademik Politeknik Krakatau
            </p>
            <a
              href="https://pmb.polka.ac.id/"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Daftar Sekarang
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </ScrollReveal3D>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
