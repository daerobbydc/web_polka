'use client';

import { useState, useEffect } from 'react';
import { programsApi } from '../../lib/api';
import type { ProgramItem } from '../../lib/api';
import Footer from '../../components/Footer';
import Header from '../../components/Header';

export default function ProgramStudi() {
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await programsApi.getAll();
        setPrograms(response.data || []);
      } catch (err) {
        console.error('Error fetching programs:', err);
        setPrograms([]); // Kosongkan jika gagal
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  const getProgramColor = (index: number) => {
    const colors = ['blue', 'green', 'purple', 'red', 'yellow', 'indigo', 'cyan'];
    return colors[index % colors.length];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat program studi...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Gagal Memuat Data</h3>
          <p className="text-gray-600">Tidak dapat mengambil data program studi dari server.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="block bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                Program Studi
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Pilih program studi yang sesuai dengan passion dan karir impian Anda
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program, index) => {
                const color = getProgramColor(index);
                return (
                  <div key={program.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                    <div className={`bg-${color}-600 text-white p-6`}>
                      <h3 className="text-2xl font-bold">{program.name}</h3>
                      <p className={`text-${color}-100`}>{program.degree} - {program.duration_years} Tahun</p>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-700 mb-4">{program.description}</p>

                      {program.curriculum && (
                        <div className="space-y-2 mb-6">
                          <h4 className="font-semibold text-gray-900">Mata Kuliah Utama:</h4>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {program.curriculum.split(',').slice(0, 5).map((course, courseIndex) => (
                              <li key={courseIndex}>• {course.trim()}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {program.career_prospects && (
                        <div className="space-y-2">
                          <h4 className="font-semibold text-gray-900">Prospek Karir:</h4>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {program.career_prospects.split(',').slice(0, 4).map((career, careerIndex) => (
                              <li key={careerIndex}>• {career.trim()}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Decorative bottom border */}
                    <div className={`h-1 bg-gradient-to-r from-${color}-500 via-${color}-600 to-${color}-700`}></div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

     {/* Footer */}
      <Footer />
    </div>
  );
}