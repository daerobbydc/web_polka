'use client';

import { useState, useEffect } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { apiClient } from '../../lib/api';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { ScrollReveal3D } from '../../components/ParallaxSection';
import { GradientText } from '../../components/AnimatedText';
import ThreeDCard from '../../components/ThreeDCard';

interface ProfileData {
  nama_kampus: string;
  visi: string;
  misi: string[];
  sejarah: string;
  alamat?: string;
  telepon?: string;
  email?: string;
  website?: string;
}

export default function ProfilKampus() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await apiClient.profile.get();
        if (!response.ok) {
          throw new Error('Failed to fetch profile data');
        }
        const data = await response.json();
        setProfile(data.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError('Gagal memuat data profil');
        // Fallback to static data if API fails
        setProfile({
          nama_kampus: 'Politeknik Krakatau',
          visi: 'Menjadi perguruan tinggi terkemuka yang unggul dalam bidang teknologi informasi, berwawasan global, dan berkontribusi bagi kemajuan bangsa melalui pendidikan, penelitian, dan pengabdian kepada masyarakat.',
          misi: [
            'Menyelenggarakan pendidikan tinggi berkualitas di bidang teknologi informasi',
            'Mengembangkan penelitian yang inovatif dan bermanfaat bagi masyarakat',
            'Melaksanakan pengabdian kepada masyarakat melalui berbagai program',
            'Membangun kemitraan dengan stakeholder untuk kemajuan bersama'
          ],
          sejarah: 'Politeknik Krakatau didirikan pada tahun 2020 sebagai respon terhadap kebutuhan akan tenaga profesional di bidang teknologi informasi yang semakin meningkat. Dengan dukungan dari berbagai pihak, kampus ini berkembang menjadi salah satu institusi pendidikan vokasi terkemuka di wilayah Banten.',
          alamat: 'Jl. Krakatau No. 123, Cilegon, Banten',
          telepon: '(0254) 1234567',
          email: 'info@polka.ac.id',
          website: 'https://polka.ac.id'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Gagal Memuat Profil</h3>
          <p className="text-blue-200">{error}</p>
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
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Tentang <GradientText text={profile?.nama_kampus || 'Politeknik Krakatau'} gradient="from-blue-300 via-white to-indigo-300" />
              </h1>
              <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                Mengenal lebih dekat kampus yang berkomitmen untuk excellence dalam pendidikan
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

      {/* Visi Misi dengan Cards */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-200/30 rounded-full animate-float blur-3xl" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-indigo-200/20 rounded-full animate-float blur-3xl" style={{ animationDelay: '2s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Visi */}
            <ScrollReveal3D direction="left" delay={100}>
              <ThreeDCard className="h-full">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Visi</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {profile?.visi}
                  </p>
                </div>
              </ThreeDCard>
            </ScrollReveal3D>

            {/* Misi */}
            <ScrollReveal3D direction="right" delay={200}>
              <ThreeDCard className="h-full">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Misi</h2>
                  <ul className="text-lg text-gray-700 space-y-4">
                    {profile?.misi?.map((misi, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-6 h-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                          <span className="text-white text-xs font-bold">{index + 1}</span>
                        </span>
                        {misi}
                      </li>
                    ))}
                  </ul>
                </div>
              </ThreeDCard>
            </ScrollReveal3D>
          </div>
        </div>
      </section>

      {/* Sejarah dengan Navy Background */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
                📚 Sejarah Kampus
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                Jejak <GradientText text="Perjalanan" gradient="from-blue-300 to-indigo-300" />
              </h2>
            </div>
          </ScrollReveal3D>

          <div className="max-w-4xl mx-auto">
            <ScrollReveal3D direction="up" delay={200}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-8 md:p-12">
                <div className="flex items-start gap-6">
                  <div className="hidden md:flex w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl items-center justify-center flex-shrink-0">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-lg text-blue-100 leading-relaxed">
                      {profile?.sejarah}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                      <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
                        <p className="text-3xl font-bold text-white">2020</p>
                        <p className="text-sm text-blue-200">Tahun Berdiri</p>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
                        <p className="text-3xl font-bold text-white">3</p>
                        <p className="text-sm text-blue-200">Program Studi</p>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
                        <p className="text-3xl font-bold text-white">50+</p>
                        <p className="text-sm text-blue-200">Mitra Industri</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal3D>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Informasi Kontak</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Hubungi kami untuk informasi lebih lanjut tentang Politeknik Krakatau
              </p>
            </div>
          </ScrollReveal3D>

          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal3D direction="up" delay={100}>
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-100 text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Alamat</h3>
                <p className="text-gray-600">{profile?.alamat}</p>
              </div>
            </ScrollReveal3D>

            <ScrollReveal3D direction="up" delay={200}>
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-100 text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📞</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Telepon</h3>
                <p className="text-gray-600">{profile?.telepon}</p>
              </div>
            </ScrollReveal3D>

            <ScrollReveal3D direction="up" delay={300}>
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-100 text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✉️</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600">{profile?.email}</p>
              </div>
            </ScrollReveal3D>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
