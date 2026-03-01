'use client';

import { useState } from 'react';
import { ScrollReveal3D } from './ParallaxSection';
import { GradientText } from './AnimatedText';
import { useSettings } from '@/lib/SettingsContext';

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const { getValue, getImageUrl } = useSettings();

  // Get settings values
  const logoUrl = getImageUrl('app_logo');
  const siteName = getValue('app_name', 'Politeknik Krakatau');
  const siteTagline = getValue('app_tagline', 'Cilegon, Banten - Indonesia');
  const contactAddress = getValue('contact_address', 'Jl. Krakatau No. 123, Cilegon');
  const contactPhone = getValue('contact_phone', '(0254) 123456');
  const contactEmail = getValue('contact_email', 'info@polka.ac.id');
  const socialFacebook = getValue('social_facebook', '#');
  const socialInstagram = getValue('social_instagram', '#');
  const socialYoutube = getValue('social_youtube', '#');
  const socialLinkedin = getValue('social_linkedin', '#');

  const quickLinks = [
    { name: 'Tentang Kami', href: '/profil' },
    { name: 'Program Studi', href: '/program-studi' },
    { name: 'Akademik', href: '/akademik' },
    { name: 'Fasilitas', href: '/fasilitas' },
    { name: 'Berita', href: '/news' },
    { name: 'Kontak', href: '/kontak' },
  ];

  const services = [
    { name: 'PMB Online', href: '#' },
    { name: 'SIAKAD', href: '#' },
    { name: 'E-Learning', href: '#' },
    { name: 'Perpustakaan', href: '#' },
    { name: 'Tracer Study', href: '#' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: socialFacebook, color: 'from-blue-600 to-blue-700' },
    { name: 'Instagram', icon: '📷', href: socialInstagram, color: 'from-pink-500 to-purple-600' },
    { name: 'YouTube', icon: '📺', href: socialYoutube, color: 'from-red-500 to-red-600' },
    { name: 'LinkedIn', icon: '💼', href: socialLinkedin, color: 'from-blue-700 to-blue-800' },
  ];

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-navy-600/20 rounded-full animate-blob blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-navy-700/20 rounded-full animate-blob blur-3xl" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-navy-800/10 rounded-full animate-blob blur-3xl" style={{ animationDelay: '4s' }} />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-pattern-grid opacity-20" />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-transparent" />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Section with Logo and Newsletter */}
          <ScrollReveal3D direction="up" delay={100}>
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-12 border-b border-white/10">
              <div className="flex items-center gap-4">
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={siteName}
                    className="w-16 h-16 rounded-2xl object-contain shadow-navy-glow"
                  />
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-navy-500 to-navy-700 rounded-2xl flex items-center justify-center shadow-navy-glow">
                    <span className="text-white font-bold text-3xl">{siteName.charAt(0)}</span>
                  </div>
                )}
                <div>
                  <h2 className="text-2xl font-bold">
                    <GradientText text={siteName} gradient="from-white via-navy-200 to-navy-400" />
                  </h2>
                  <p className="text-navy-200 text-sm">{siteTagline}</p>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="w-full lg:w-auto">
                <p className="text-navy-200 text-sm mb-3">Berlangganan newsletter kami</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Email Anda"
                    className="flex-1 lg:w-64 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-navy-400 focus:ring-1 focus:ring-navy-400 transition-all duration-300"
                  />
                  <button className="px-6 py-3 bg-gradient-to-r from-navy-600 to-navy-700 rounded-xl font-semibold hover:from-navy-500 hover:to-navy-600 transition-all duration-300 hover:shadow-navy">
                    Daftar
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal3D>

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-12">
            {/* About Column */}
            <ScrollReveal3D direction="up" delay={200}>
              <div>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-0.5 bg-gradient-to-r from-navy-400 to-navy-600" />
                  Tentang Kami
                </h3>
                <p className="text-navy-200 text-sm leading-relaxed mb-6">
                  Politeknik Krakatau adalah institusi pendidikan vokasi terkemuka yang berkomitmen menghasilkan lulusan berkualitas tinggi dan siap bersaing di dunia kerja.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-navy-200 text-sm">
                    <div className="w-10 h-10 bg-navy-800/50 rounded-lg flex items-center justify-center">
                      📍
                    </div>
                    <div>
                      <p className="text-white font-medium">Alamat</p>
                      <p>{contactAddress}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-navy-200 text-sm">
                    <div className="w-10 h-10 bg-navy-800/50 rounded-lg flex items-center justify-center">
                      📞
                    </div>
                    <div>
                      <p className="text-white font-medium">Telepon</p>
                      <p>{contactPhone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-navy-200 text-sm">
                    <div className="w-10 h-10 bg-navy-800/50 rounded-lg flex items-center justify-center">
                      ✉️
                    </div>
                    <div>
                      <p className="text-white font-medium">Email</p>
                      <p>{contactEmail}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal3D>

            {/* Quick Links */}
            <ScrollReveal3D direction="up" delay={300}>
              <div>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-0.5 bg-gradient-to-r from-navy-400 to-navy-600" />
                  Link Cepat
                </h3>
                <ul className="space-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="group flex items-center text-navy-200 hover:text-white transition-colors duration-300"
                        onMouseEnter={() => setHoveredLink(link.name)}
                        onMouseLeave={() => setHoveredLink(null)}
                      >
                        <span className={`w-0 h-0.5 bg-navy-400 transition-all duration-300 mr-0 ${hoveredLink === link.name ? 'w-4 mr-3' : ''}`} />
                        <span className="relative">
                          {link.name}
                          <span className={`absolute -bottom-0.5 left-0 h-px bg-navy-400 transition-all duration-300 ${hoveredLink === link.name ? 'w-full' : 'w-0'}`} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal3D>

            {/* Services */}
            <ScrollReveal3D direction="up" delay={400}>
              <div>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-0.5 bg-gradient-to-r from-navy-400 to-navy-600" />
                  Layanan
                </h3>
                <ul className="space-y-3">
                  {services.map((service) => (
                    <li key={service.name}>
                      <a
                        href={service.href}
                        className="group flex items-center text-navy-200 hover:text-white transition-colors duration-300"
                      >
                        <span className="w-2 h-2 bg-navy-500 rounded-full mr-3 group-hover:bg-navy-400 group-hover:scale-125 transition-all duration-300" />
                        {service.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal3D>

            {/* Map Section */}
            <ScrollReveal3D direction="up" delay={500}>
              <div>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <span className="w-8 h-0.5 bg-gradient-to-r from-navy-400 to-navy-600" />
                  Lokasi Kampus
                </h3>
                <div className="relative rounded-2xl overflow-hidden group">
                  <div className="h-48 bg-gradient-to-br from-navy-800 to-navy-900 relative">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.8774534126833!2d106.0500258!3d-6.011559999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e4191cd43c915cb%3A0x647db44d8553c603!2sPoliteknik%20Krakatau%20Cilegon!5e0!3m2!1sid!2sid!4v1756732696403!5m2!1sid!2sid"
                      width="100%"
                      height="100%"
                      style={{ border: 0, filter: 'grayscale(30%) contrast(1.1)' }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-transparent transition-colors duration-300" />
                  </div>
                </div>
              </div>
            </ScrollReveal3D>
          </div>

          {/* Social Links & Copyright */}
          <ScrollReveal3D direction="up" delay={600}>
            <div className="pt-8 border-t border-white/10">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                {/* Social Links */}
                <div className="flex items-center gap-4">
                  <span className="text-navy-300 text-sm">Ikuti Kami:</span>
                  <div className="flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        className={`w-10 h-10 bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-lg`}
                        aria-label={social.name}
                      >
                        <span className="text-lg">{social.icon}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Copyright */}
                <div className="text-center md:text-right">
                  <p className="text-navy-300 text-sm">
                    © {new Date().getFullYear()}{' '}
                    <span className="text-white font-semibold">{siteName}</span>
                    . All rights reserved.
                  </p>
                </div>
              </div>

              {/* Bottom Links */}
              <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-navy-300">
                <a href="#" className="hover:text-white transition-colors duration-300">Kebijakan Privasi</a>
                <span className="text-navy-600">•</span>
                <a href="#" className="hover:text-white transition-colors duration-300">Syarat & Ketentuan</a>
                <span className="text-navy-600">•</span>
                <a href="#" className="hover:text-white transition-colors duration-300">Peta Situs</a>
                <span className="text-navy-600">•</span>
                <a href="#" className="hover:text-white transition-colors duration-300">Aksesibilitas</a>
              </div>
            </div>
          </ScrollReveal3D>
        </div>
      </div>
    </footer>
  );
}
