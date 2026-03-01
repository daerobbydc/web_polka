'use client';

import { useState, useEffect } from 'react';
import { announcementsApi, AnnouncementItem, academicCalendarApi, courseSchedulesApi, AcademicCalendarItem, CourseScheduleItem } from '../../lib/api';
import ScrollToTop from '../../components/ScrollToTop';
import Footer from '../../components/Footer';
import Header from '../../components/Header';
import { ScrollReveal3D, StaggerContainer } from '../../components/ParallaxSection';
import { GradientText } from '../../components/AnimatedText';
import ThreeDCard from '../../components/ThreeDCard';

export default function Akademik() {
  const [scholarships, setScholarships] = useState<AnnouncementItem[]>([]);
  const [academicEvents, setAcademicEvents] = useState<AcademicCalendarItem[]>([]);
  const [courseSchedules, setCourseSchedules] = useState<CourseScheduleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [calendarLoading, setCalendarLoading] = useState(true);
  const [scheduleLoading, setScheduleLoading] = useState(true);

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        setLoading(true);
        const response = await announcementsApi.getAll(1);
        const scholarshipAnnouncements = response.data.filter(
          (announcement: AnnouncementItem) =>
            announcement.title.toLowerCase().includes('beasiswa') ||
            announcement.content.toLowerCase().includes('beasiswa')
        );
        setScholarships(scholarshipAnnouncements.slice(0, 3));
        setError(null);
      } catch (err) {
        console.error('Error fetching scholarships:', err);
        setError('Gagal memuat informasi beasiswa');
        setScholarships([]);
      } finally {
        setLoading(false);
      }
    };

    const fetchAcademicCalendar = async () => {
      try {
        setCalendarLoading(true);
        const response = await academicCalendarApi.getCurrent();
        if (response.success) {
          setAcademicEvents(response.data);
        }
      } catch (err) {
        console.error('Error fetching academic calendar:', err);
        setAcademicEvents([]);
      } finally {
        setCalendarLoading(false);
      }
    };

    const fetchCourseSchedules = async () => {
      try {
        setScheduleLoading(true);
        const response = await courseSchedulesApi.getCurrent();
        if (response.success) {
          setCourseSchedules(response.data.slice(0, 5));
        }
      } catch (err) {
        console.error('Error fetching course schedules:', err);
        setCourseSchedules([]);
      } finally {
        setScheduleLoading(false);
      }
    };

    fetchScholarships();
    fetchAcademicCalendar();
    fetchCourseSchedules();
  }, []);

  const menuItems = [
    { id: 'kalender', icon: '📅', title: 'Kalender Akademik', desc: 'Jadwal kegiatan akademik', color: 'from-blue-600 to-blue-800' },
    { id: 'jadwal', icon: '⏰', title: 'Jadwal Kuliah', desc: 'Informasi jadwal perkuliahan', color: 'from-green-600 to-green-800' },
    { id: 'beasiswa', icon: '🎓', title: 'Beasiswa', desc: 'Program bantuan studi', color: 'from-purple-600 to-purple-800' },
    { id: 'siakad', icon: '💻', title: 'SIAKAD', desc: 'Sistem Informasi Akademik', color: 'from-indigo-600 to-indigo-800' },
  ];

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
                📚 Layanan Mahasiswa
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Informasi <GradientText text="Akademik" gradient="from-blue-300 via-white to-indigo-300" />
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                Panduan lengkap untuk kegiatan akademik dan layanan mahasiswa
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

      {/* Menu Akademik */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-200/30 rounded-full animate-float blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Layanan <GradientText text="Akademik" gradient="from-blue-800 to-indigo-600" />
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Akses berbagai informasi dan layanan akademik untuk mendukung kegiatan belajar Anda
              </p>
            </div>
          </ScrollReveal3D>

          <StaggerContainer staggerDelay={100} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 text-center border border-gray-100 hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl">{item.icon}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </a>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Kalender Akademik */}
      <section id="kalender" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full animate-blob blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
                📅 Jadwal Kegiatan
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Kalender <GradientText text="Akademik" gradient="from-blue-300 to-indigo-300" />
              </h2>
            </div>
          </ScrollReveal3D>

          {calendarLoading ? (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 animate-pulse">
              <div className="h-6 bg-white/20 rounded mb-4"></div>
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="border-b border-white/10 pb-2">
                    <div className="h-4 bg-white/20 rounded mb-2"></div>
                    <div className="h-3 bg-white/20 rounded w-3/4"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <ScrollReveal3D direction="up" delay={200}>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-white">Kalender Akademik Aktif</h3>
                  {academicEvents.length > 0 && (
                    <span className="text-sm text-blue-200 bg-white/10 px-3 py-1 rounded-full border border-white/20">
                      Tahun Akademik {academicEvents[0]?.academic_year}
                    </span>
                  )}
                </div>
                <div className="space-y-4">
                  {academicEvents.length > 0 ? (
                    academicEvents
                      .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
                      .map((event) => (
                        <div key={event.id} className="flex justify-between items-center border-b border-white/10 pb-3 last:border-b-0">
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <p className="font-medium text-white">{event.title}</p>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                event.semester === 'ganjil' ? 'bg-blue-500/30 text-blue-200' : 'bg-green-500/30 text-green-200'
                              }`}>
                                {event.semester === 'ganjil' ? 'Ganjil' : 'Genap'}
                              </span>
                            </div>
                            <p className="text-sm text-blue-200 mt-1">
                              {new Date(event.start_date).toLocaleDateString('id-ID')} - {new Date(event.end_date).toLocaleDateString('id-ID')}
                            </p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-4 ${
                            event.event_type === 'registration' ? 'bg-green-500/30 text-green-200' :
                            event.event_type === 'lecture' ? 'bg-blue-500/30 text-blue-200' :
                            event.event_type === 'mid_exam' ? 'bg-yellow-500/30 text-yellow-200' :
                            event.event_type === 'final_exam' ? 'bg-red-500/30 text-red-200' :
                            event.event_type === 'holiday' ? 'bg-purple-500/30 text-purple-200' :
                            'bg-gray-500/30 text-gray-200'
                          }`}>
                            {event.event_type === 'registration' ? 'Pendaftaran' :
                             event.event_type === 'lecture' ? 'Kuliah' :
                             event.event_type === 'mid_exam' ? 'UTS' :
                             event.event_type === 'final_exam' ? 'UAS' :
                             event.event_type === 'holiday' ? 'Libur' : 'Lainnya'}
                          </span>
                        </div>
                      ))
                  ) : (
                    <div className="text-center py-8">
                      <svg className="w-16 h-16 text-blue-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <h3 className="text-lg font-medium text-white mb-2">Belum ada jadwal akademik</h3>
                      <p className="text-blue-200">Kalender akademik akan segera diumumkan</p>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal3D>
          )}
        </div>
      </section>

      {/* Jadwal Kuliah */}
      <section id="jadwal" className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
                ⏰ Perkuliahan
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Jadwal <GradientText text="Kuliah" gradient="from-blue-800 to-indigo-600" />
              </h2>
            </div>
          </ScrollReveal3D>

          {scheduleLoading ? (
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-pulse">
              <div className="h-16 bg-gray-100"></div>
              <div className="h-64"></div>
            </div>
          ) : (
            <ScrollReveal3D direction="up" delay={200}>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                  <h3 className="text-lg font-medium text-gray-900">
                    Jadwal Perkuliahan {courseSchedules.length > 0 ? courseSchedules[0]?.academic_year : '2024/2025'}
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mata Kuliah</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hari</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Waktu</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ruangan</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosen</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {courseSchedules.length > 0 ? (
                        courseSchedules.map((schedule) => (
                          <tr key={schedule.id} className="hover:bg-blue-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {schedule.course_name}
                              {schedule.course_code && (
                                <span className="block text-xs text-gray-500">({schedule.course_code})</span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{schedule.day_of_week}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {schedule.start_time} - {schedule.end_time}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{schedule.room}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{schedule.lecturer_name}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="px-6 py-12 text-center">
                            <div className="flex flex-col items-center">
                              <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada jadwal kuliah</h3>
                              <p className="text-gray-500">Jadwal kuliah akan segera diumumkan</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </ScrollReveal3D>
          )}
        </div>
      </section>

      {/* Beasiswa */}
      <section id="beasiswa" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/10 rounded-full animate-blob blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal3D direction="up">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-4 border border-white/20">
                🎓 Bantuan Pendidikan
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Program <GradientText text="Beasiswa" gradient="from-blue-300 to-indigo-300" />
              </h2>
            </div>
          </ScrollReveal3D>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((_, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 animate-pulse h-64"></div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-red-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Gagal Memuat Beasiswa</h3>
              <p className="text-blue-200">{error}</p>
            </div>
          ) : (
            <StaggerContainer staggerDelay={100} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {scholarships.length > 0 ? (
                scholarships.map((scholarship, index) => {
                  const gradients = [
                    'from-blue-600 to-blue-800',
                    'from-green-600 to-green-800',
                    'from-purple-600 to-purple-800'
                  ];
                  const gradient = gradients[index % gradients.length];

                  return (
                    <ThreeDCard key={scholarship.id}>
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6 hover:bg-white/20 transition-all">
                        <div className={`w-12 h-12 bg-gradient-to-r ${gradient} rounded-xl flex items-center justify-center mb-4`}>
                          <span className="text-2xl">🎓</span>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-3">{scholarship.title}</h3>
                        <p className="text-blue-100 mb-4">
                          {scholarship.content.length > 100
                            ? scholarship.content.substring(0, 100) + '...'
                            : scholarship.content
                          }
                        </p>
                        <div className="text-sm text-blue-200 mb-4">
                          Diumumkan: {new Date(scholarship.published_at).toLocaleDateString('id-ID')}
                        </div>
                        <button className={`w-full bg-gradient-to-r ${gradient} text-white py-2 px-4 rounded-xl hover:shadow-lg transition-all`}>
                          Daftar Beasiswa
                        </button>
                      </div>
                    </ThreeDCard>
                  );
                })
              ) : (
                <div className="text-center py-12 col-span-full">
                  <svg className="w-16 h-16 text-blue-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <h3 className="text-lg font-medium text-white mb-2">Belum ada program beasiswa</h3>
                  <p className="text-blue-200">Program beasiswa akan segera diumumkan</p>
                </div>
              )}
            </StaggerContainer>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}
