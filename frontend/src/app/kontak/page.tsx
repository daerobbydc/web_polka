'use client';

import { useState, useEffect } from 'react';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { contactInfosApi, contactsApi } from '../../lib/api';

interface ContactInfo {
  id: number;
  type: string;
  label: string;
  value: string;
  icon: string | null;
  sort_order: number;
  is_active: boolean;
}

export default function Kontak() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });
  const [contactInfo, setContactInfo] = useState<Record<string, ContactInfo[]>>({});
  const [loading, setLoading] = useState(true);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Fetch contact information on component mount
  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const data = await contactInfosApi.getAll();
        setContactInfo(data);
      } catch (error) {
        console.error('Failed to fetch contact information:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContactInfo();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await contactsApi.submit(formData);

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Pesan Anda telah berhasil dikirim! Kami akan segera menghubungi Anda.'
        });
        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });
      } else {
        const data = await response.json();
        setSubmitStatus({
          type: 'error',
          message: data.message || 'Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.'
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Terjadi kesalahan jaringan. Silakan coba lagi.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };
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
                Hubungi Kami
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Kami siap membantu Anda dengan informasi dan layanan Politeknik Krakatau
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
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Kirim Pesan</h2>
              {submitStatus.type && (
                <div className={`mb-6 p-4 rounded-lg ${
                  submitStatus.type === 'success'
                    ? 'bg-green-50 border border-green-200 text-green-800'
                    : 'bg-red-50 border border-red-200 text-red-800'
                }`}>
                  {submitStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                      Nama Depan
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                      Nama Belakang
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                    Subjek
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                    disabled={isSubmitting}
                  >
                    <option value="">Pilih subjek</option>
                    <option value="admission">Penerimaan Mahasiswa Baru</option>
                    <option value="academic">Informasi Akademik</option>
                    <option value="technical">Bantuan Teknis</option>
                    <option value="complaint">Pengaduan</option>
                    <option value="other">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Tuliskan pesan Anda di sini..."
                    required
                    disabled={isSubmitting}
                  ></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Informasi Kontak</h2>

              {loading ? (
                <div className="space-y-8">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-8">
                  {/* Address Information */}
                  {contactInfo.address && contactInfo.address.map((info) => (
                    <div key={info.id} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">{info.icon || '📍'}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{info.label}</h3>
                        <p className="text-gray-600 whitespace-pre-wrap">{info.value}</p>
                      </div>
                    </div>
                  ))}

                  {/* Phone Information */}
                  {contactInfo.phone && contactInfo.phone.map((info) => (
                    <div key={info.id} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">{info.icon || '📞'}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{info.label}</h3>
                        <p className="text-gray-600 whitespace-pre-wrap">{info.value}</p>
                      </div>
                    </div>
                  ))}

                  {/* Email Information */}
                  {contactInfo.email && contactInfo.email.map((info) => (
                    <div key={info.id} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">{info.icon || '✉️'}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{info.label}</h3>
                        <p className="text-gray-600 whitespace-pre-wrap">{info.value}</p>
                      </div>
                    </div>
                  ))}

                  {/* Hours Information */}
                  {contactInfo.hours && contactInfo.hours.map((info) => (
                    <div key={info.id} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">{info.icon || '🕒'}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{info.label}</h3>
                        <p className="text-gray-600 whitespace-pre-wrap">{info.value}</p>
                      </div>
                    </div>
                  ))}

                  {/* Social Media */}
                  {contactInfo.social && contactInfo.social.length > 0 && (
                    <div className="mt-8">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Ikuti Kami</h3>
                      <div className="flex space-x-4">
                        {contactInfo.social.map((info) => (
                          <a
                            key={info.id}
                            href="#"
                            className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                            title={info.label}
                          >
                            <span className="text-lg">{info.icon || '🔗'}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan umum tentang Politeknik Krakatau
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <button className="w-full px-6 py-4 text-left focus:outline-none">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Bagaimana cara mendaftar sebagai mahasiswa baru?</h3>
                  <span className="text-blue-600">▼</span>
                </div>
              </button>
              <div className="px-6 pb-4">
                <p className="text-gray-600">
                  Untuk mendaftar sebagai mahasiswa baru, kunjungi halaman PMB di website kami atau
                  datang langsung ke kampus. Persyaratan pendaftaran dapat dilihat di halaman PMB.
                </p>
              </div>

              {/* Decorative bottom border */}
              <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <button className="w-full px-6 py-4 text-left focus:outline-none">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Apakah tersedia beasiswa untuk mahasiswa?</h3>
                  <span className="text-blue-600">▼</span>
                </div>
              </button>
              <div className="px-6 pb-4">
                <p className="text-gray-600">
                  Ya, Politeknik Krakatau menyediakan berbagai program beasiswa untuk mahasiswa berprestasi
                  dan mahasiswa dari keluarga kurang mampu. Informasi lengkap dapat dilihat di halaman Akademik.
                </p>
              </div>

              {/* Decorative bottom border */}
              <div className="h-1 bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <button className="w-full px-6 py-4 text-left focus:outline-none">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Bagaimana cara mengakses E-Library?</h3>
                  <span className="text-blue-600">▼</span>
                </div>
              </button>
              <div className="px-6 pb-4">
                <p className="text-gray-600">
                  E-Library dapat diakses menggunakan akun SIAKAD. Kunjungi halaman E-Library
                  dan login dengan NIM/NIP dan password SIAKAD Anda.
                </p>
              </div>

              {/* Decorative bottom border */}
              <div className="h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <button className="w-full px-6 py-4 text-left focus:outline-none">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Apakah ada program magang atau kerja praktik?</h3>
                  <span className="text-blue-600">▼</span>
                </div>
              </button>
              <div className="px-6 pb-4">
                <p className="text-gray-600">
                  Ya, Politeknik Krakatau memiliki program magang dan kerja praktik yang bekerja sama
                  dengan berbagai perusahaan teknologi. Informasi lebih lanjut dapat diperoleh
                  di bagian kemahasiswaan.
                </p>
              </div>

              {/* Decorative bottom border */}
              <div className="h-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}