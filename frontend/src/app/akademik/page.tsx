'use client';

import { useState, useEffect } from 'react';
import { announcementsApi, AnnouncementItem, academicCalendarApi, courseSchedulesApi, AcademicCalendarItem, CourseScheduleItem } from '../../lib/api';
import ScrollToTop from '../../components/ScrollToTop';
import ScrollProgress from '../../components/ScrollProgress';
import ScrollReveal from '../../components/ScrollReveal';
import FloatingElements from '../../components/FloatingElements';
import Footer from '../../components/Footer';
import Header from '../../components/Header';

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
        // Filter announcements yang berkaitan dengan beasiswa
        const scholarshipAnnouncements = response.data.filter(
          (announcement: AnnouncementItem) =>
            announcement.title.toLowerCase().includes('beasiswa') ||
            announcement.content.toLowerCase().includes('beasiswa')
        );
        setScholarships(scholarshipAnnouncements.slice(0, 3)); // Ambil 3 beasiswa terbaru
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
          setCourseSchedules(response.data.slice(0, 5)); // Ambil 5 jadwal terbaru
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
                Informasi Akademik
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Panduan lengkap untuk kegiatan akademik dan layanan mahasiswa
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
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan Akademik
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Akses berbagai informasi dan layanan akademik untuk mendukung kegiatan belajar Anda
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            <a href="#kalender" className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 text-center border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📅</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Kalender Akademik</h3>
              <p className="text-sm text-gray-600">Jadwal kegiatan akademik</p>
            </a>
            <a href="#jadwal" className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 text-center border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⏰</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Jadwal Kuliah</h3>
              <p className="text-sm text-gray-600">Informasi jadwal perkuliahan</p>
            </a>
            <a href="#beasiswa" className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 text-center border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Beasiswa</h3>
              <p className="text-sm text-gray-600">Program bantuan studi</p>
            </a>
            <a href="#siakad" className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 text-center border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💻</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">SIAKAD</h3>
              <p className="text-sm text-gray-600">Sistem Informasi Akademik</p>
            </a>
          </div>
        </div>
      </section>

      {/* Kalender Akademik */}
      <section id="kalender" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Kalender Akademik</h2>

          {calendarLoading ? (
            <div className="bg-white rounded-lg shadow p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded mb-4"></div>
              <div className="space-y-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="border-b pb-2">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Kalender Akademik Aktif</h3>
                {academicEvents.length > 0 && (
                  <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    Tahun Akademik {academicEvents[0]?.academic_year}
                  </span>
                )}
              </div>
              <div className="space-y-4">
                {academicEvents.length > 0 ? (
                  academicEvents
                    .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
                    .map((event, index) => (
                      <div key={event.id} className="flex justify-between items-center border-b pb-3 last:border-b-0">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <p className="font-medium text-gray-900">{event.title}</p>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              event.semester === 'ganjil' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                            }`}>
                              {event.semester === 'ganjil' ? 'Ganjil' : 'Genap'}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">
                            {new Date(event.start_date).toLocaleDateString('id-ID')} - {new Date(event.end_date).toLocaleDateString('id-ID')}
                          </p>
                          {event.description && (
                            <p className="text-sm text-gray-500 mt-1">{event.description}</p>
                          )}
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ml-4 ${
                          event.event_type === 'registration' ? 'bg-green-100 text-green-800' :
                          event.event_type === 'lecture' ? 'bg-blue-100 text-blue-800' :
                          event.event_type === 'mid_exam' ? 'bg-yellow-100 text-yellow-800' :
                          event.event_type === 'final_exam' ? 'bg-red-100 text-red-800' :
                          event.event_type === 'holiday' ? 'bg-purple-100 text-purple-800' :
                          event.event_type === 'graduation' ? 'bg-indigo-100 text-indigo-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {event.event_type === 'registration' ? 'Pendaftaran' :
                           event.event_type === 'lecture' ? 'Kuliah' :
                           event.event_type === 'mid_exam' ? 'UTS' :
                           event.event_type === 'final_exam' ? 'UAS' :
                           event.event_type === 'holiday' ? 'Libur' :
                           event.event_type === 'graduation' ? 'Wisuda' :
                           'Lainnya'}
                        </span>
                      </div>
                    ))
                ) : (
                  <div className="text-center py-8">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada jadwal akademik</h3>
                    <p className="text-gray-500">Kalender akademik akan segera diumumkan</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Jadwal Kuliah */}
      <section id="jadwal" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Jadwal Kuliah</h2>

          {scheduleLoading ? (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="h-6 bg-gray-200 rounded w-1/3"></div>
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
                    {Array.from({ length: 5 }).map((_, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-4 bg-gray-200 rounded"></div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-4 bg-gray-200 rounded w-16"></div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-4 bg-gray-200 rounded w-20"></div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-4 bg-gray-200 rounded w-24"></div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="h-4 bg-gray-200 rounded w-32"></div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipe</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {courseSchedules.length > 0 ? (
                      courseSchedules.map((schedule, index) => (
                        <tr key={schedule.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {schedule.course_name}
                            {schedule.course_code && (
                              <span className="block text-xs text-gray-500">({schedule.course_code})</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{schedule.day_of_week}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {schedule.start_time} - {schedule.end_time}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{schedule.room}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{schedule.lecturer_name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span className={`px-2 py-1 rounded text-xs ${
                              schedule.class_type === 'theory' ? 'bg-blue-100 text-blue-800' :
                              schedule.class_type === 'practice' ? 'bg-green-100 text-green-800' :
                              schedule.class_type === 'lab' ? 'bg-purple-100 text-purple-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {schedule.class_type === 'theory' ? 'Teori' :
                               schedule.class_type === 'practice' ? 'Praktikum' :
                               schedule.class_type === 'lab' ? 'Lab' :
                               'Lainnya'}
                            </span>
                          </td>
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
          )}
        </div>
      </section>

      {/* Beasiswa */}
      <ScrollReveal direction="up" delay={400}>
        <section id="beasiswa" className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal direction="up" delay={0}>
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Program Beasiswa</h2>
            </ScrollReveal>

          {loading ? (
            // Loading skeleton
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6 animate-pulse">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : error ? (
            // Error state
            <div className="text-center py-12">
              <div className="text-red-500 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Gagal Memuat Beasiswa</h3>
              <p className="text-gray-600">{error}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {scholarships.length > 0 ? (
                scholarships.map((scholarship, index) => {
                  const colors = [
                    { bg: 'bg-blue-100', text: 'text-blue-600', button: 'bg-blue-600 hover:bg-blue-700' },
                    { bg: 'bg-green-100', text: 'text-green-600', button: 'bg-green-600 hover:bg-green-700' },
                    { bg: 'bg-purple-100', text: 'text-purple-600', button: 'bg-purple-600 hover:bg-purple-700' }
                  ];
                  const colorScheme = colors[index % colors.length];

                  return (
                    <div key={scholarship.id} className="bg-white rounded-lg shadow p-6">
                      <div className={`w-12 h-12 ${colorScheme.bg} rounded-lg flex items-center justify-center mb-4`}>
                        <span className="text-2xl">🎓</span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{scholarship.title}</h3>
                      <p className="text-gray-700 mb-4">
                        {scholarship.content.length > 100
                          ? scholarship.content.substring(0, 100) + '...'
                          : scholarship.content
                        }
                      </p>
                      <div className="text-sm text-gray-500 mb-4">
                        Diumumkan: {new Date(scholarship.published_at).toLocaleDateString('id-ID')}
                      </div>
                      <button className={`w-full ${colorScheme.button} text-white py-2 px-4 rounded-lg transition-colors`}>
                        Daftar Beasiswa
                      </button>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 col-span-full">
                  <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada program beasiswa</h3>
                  <p className="text-gray-500">Program beasiswa akan segera diumumkan</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
      </ScrollReveal>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}