'use client';

import { useState, useEffect } from 'react';
import ScrollReveal from '../../components/ScrollReveal';
import LoadingSpinner from '../../components/LoadingSpinner';
import { apiClient } from '../../lib/api';
import Footer from '../../components/Footer';
import Header from '../../components/Header';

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
          sejarah: 'Politeknik Krakatau didirikan pada tahun 2020 sebagai respon terhadap kebutuhan akan tenaga profesional di bidang teknologi informasi yang semakin meningkat.',
          alamat: 'Jl. Contoh No. 123, Kota, Provinsi',
          telepon: '(021) 1234567',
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Gagal Memuat Profil</h3>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Tentang {profile?.nama_kampus || 'Politeknik Krakatau'}</h1>
          <p className="text-xl">Mengenal lebih dekat kampus yang berkomitmen untuk excellence dalam pendidikan</p>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Visi</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {profile?.visi}
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Misi</h2>
              <ul className="text-lg text-gray-700 space-y-4">
                {profile?.misi?.map((misi, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-600 mr-3">•</span>
                    {misi}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sejarah */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Sejarah Kampus</h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                {profile?.sejarah}
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Footer */}
      <Footer />
    </div>
  );
}