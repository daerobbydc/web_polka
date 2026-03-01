'use client';

import { useState, useEffect } from 'react';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { contactInfosApi, contactsApi } from '../../lib/api';
import { ScrollReveal3D } from '../../components/ParallaxSection';
import { GradientText } from '../../components/AnimatedText';
import ThreeDCard from '../../components/ThreeDCard';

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
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Terjadi kesalahan jaringan. Silakan coba lagi.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
                📞 Hubungi Kami
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <GradientText text="Hubungi" gradient="from-blue-300 via-white to-indigo-300" /> Kami
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                Kami siap membantu Anda dengan informasi dan layanan Politeknik Krakatau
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
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ScrollReveal3D direction="left">
              <ThreeDCard className="h-full">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 h-full">
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Kirim Pesan</h2>
                  {submitStatus.type && (
                    <div className={`mb-6 p-4 rounded-xl ${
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
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Depan
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Belakang
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Nomor Telepon
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        disabled={isSubmitting}
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subjek
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Pesan
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={6}
                        className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                        placeholder="Tuliskan pesan Anda di sini..."
                        required
                        disabled={isSubmitting}
                      ></textarea>
                    </div>

                    <div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-xl hover:shadow-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02]"
                      >
                        {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                      </button>
                    </div>
                  </form>
                </div>
              </ThreeDCard>
            </ScrollReveal3D>

            {/* Contact Information */}
            <ScrollReveal3D direction="right">
              <div className="h-full">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Informasi Kontak</h2>

                {loading ? (
                  <div className="space-y-6">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex items-start space-x-4">
                        <div className="w-14 h-14 bg-gray-200 rounded-xl animate-pulse"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Address Information */}
                    {contactInfo.address?.map((info) => (
                      <div key={info.id} className="flex items-start space-x-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">{info.icon || '📍'}</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{info.label}</h3>
                          <p className="text-gray-600 whitespace-pre-wrap">{info.value}</p>
                        </div>
                      </div>
                    ))}

                    {/* Phone Information */}
                    {contactInfo.phone?.map((info) => (
                      <div key={info.id} className="flex items-start space-x-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-teal-800 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">{info.icon || '📞'}</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{info.label}</h3>
                          <p className="text-gray-600 whitespace-pre-wrap">{info.value}</p>
                        </div>
                      </div>
                    ))}

                    {/* Email Information */}
                    {contactInfo.email?.map((info) => (
                      <div key={info.id} className="flex items-start space-x-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-800 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">{info.icon || '✉️'}</span>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{info.label}</h3>
                          <p className="text-gray-600 whitespace-pre-wrap">{info.value}</p>
                        </div>
                      </div>
                    ))}

                    {/* Hours Information */}
                    {contactInfo.hours?.map((info) => (
                      <div key={info.id} className="flex items-start space-x-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <div className="w-14 h-14 bg-gradient-to-br from-yellow-600 to-orange-800 rounded-xl flex items-center justify-center flex-shrink-0">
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
                      <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ikuti Kami</h3>
                        <div className="flex space-x-4">
                          {contactInfo.social.map((info) => (
                            <a
                              key={info.id}
                              href="#"
                              className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all"
                              title={info.label}
                            >
                              <span className="text-xl">{info.icon || '🔗'}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </ScrollReveal3D>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
                ❓ FAQ
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Pertanyaan yang Sering <GradientText text="Diajukan" gradient="from-blue-300 to-indigo-300" />
              </h2>
              <p className="text-lg text-blue-200 max-w-2xl mx-auto">
                Temukan jawaban untuk pertanyaan umum tentang Politeknik Krakatau
              </p>
            </div>
          </ScrollReveal3D>

          <div className="space-y-6">
            {[
              {
                q: 'Bagaimana cara mendaftar sebagai mahasiswa baru?',
                a: 'Untuk mendaftar sebagai mahasiswa baru, kunjungi halaman PMB di website kami atau datang langsung ke kampus. Persyaratan pendaftaran dapat dilihat di halaman PMB.',
                gradient: 'from-blue-500 via-indigo-500 to-purple-500'
              },
              {
                q: 'Apakah tersedia beasiswa untuk mahasiswa?',
                a: 'Ya, Politeknik Krakatau menyediakan berbagai program beasiswa untuk mahasiswa berprestasi dan mahasiswa dari keluarga kurang mampu. Informasi lengkap dapat dilihat di halaman Akademik.',
                gradient: 'from-green-500 via-teal-500 to-cyan-500'
              },
              {
                q: 'Bagaimana cara mengakses E-Library?',
                a: 'E-Library dapat diakses menggunakan akun SIAKAD. Kunjungi halaman E-Library dan login dengan NIM/NIP dan password SIAKAD Anda.',
                gradient: 'from-purple-500 via-pink-500 to-rose-500'
              },
              {
                q: 'Apakah ada program magang atau kerja praktik?',
                a: 'Ya, Politeknik Krakatau memiliki program magang dan kerja praktik yang bekerja sama dengan berbagai perusahaan teknologi. Informasi lebih lanjut dapat diperoleh di bagian kemahasiswaan.',
                gradient: 'from-indigo-500 via-blue-500 to-cyan-500'
              }
            ].map((faq, index) => (
              <ScrollReveal3D key={index} direction="up" delay={index * 100}>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden hover:bg-white/20 transition-all">
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-white mb-3">{faq.q}</h3>
                    <p className="text-blue-100">{faq.a}</p>
                  </div>
                  <div className={`h-1 bg-gradient-to-r ${faq.gradient}`}></div>
                </div>
              </ScrollReveal3D>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
