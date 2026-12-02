import { Link, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';
import ScrollReveal from '@/Components/ScrollReveal';

export default function Testimonials({ testimonials = [] }) {
    const { props } = usePage();
    const settings = props.settings || {};

    return (
        <AppLayout title="Testimoni Alumni - Politeknik Krakatau">
            <PublicPageHeader
                breadcrumbs={[{ label: 'Testimoni Alumni' }]}
                badge="Cerita Sukses"
                title="Testimoni Alumni"
                subtitle="Kisah inspiratif alumni yang telah sukses berkarir di berbagai bidang industri"
            />

            {/* Testimonials Grid */}
            <section className="py-14 md:py-20 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-[1400px] mx-auto px-6">
                    {testimonials && testimonials.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {testimonials.map((testimonial, idx) => (
                                <ScrollReveal key={testimonial.id} delay={(idx % 3) * 80} className="h-full">
                                    <div className="h-full flex flex-col justify-between p-7 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive hover:border-blue-500/40 group relative">
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-6">
                                            <div className="flex items-center gap-1 text-amber-400">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                            {testimonial.graduation_year && (
                                                <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                                    Angkatan {testimonial.graduation_year}
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed mb-8 font-normal italic">
                                            &quot;{testimonial.message || testimonial.content}&quot;
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-4 pt-6 border-t border-slate-100 dark:border-white/10">
                                        <div className="relative shrink-0">
                                            <div className="w-13 h-13 rounded-xl bg-gradient-to-tr from-[#061844] via-blue-600 to-amber-400 p-0.5 shadow-md">
                                                <div className="w-full h-full rounded-xl bg-white dark:bg-slate-900 overflow-hidden flex items-center justify-center">
                                                    {testimonial.photo ? (
                                                        <img
                                                            src={
                                                                testimonial.photo.startsWith('http')
                                                                    ? testimonial.photo
                                                                    : `/storage/${testimonial.photo}`
                                                            }
                                                            alt={testimonial.name}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <span className="text-base font-black text-blue-600 dark:text-blue-400">
                                                            {(testimonial.name || 'A').charAt(0).toUpperCase()}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center shadow ring-2 ring-white dark:ring-slate-900">
                                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="min-w-0">
                                            <h4 className="font-bold text-slate-900 dark:text-white text-base truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {testimonial.name}
                                            </h4>
                                            <p className="text-xs font-semibold text-blue-600 dark:text-cyan-400 truncate mt-0.5">
                                                {testimonial.program}
                                            </p>
                                        </div>
                                    </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="text-6xl mb-4">🎓</div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Belum Ada Testimoni</h3>
                            <p className="text-gray-600 dark:text-slate-400">Testimoni alumni akan segera ditambahkan.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                {settings.stat_alumni || '5000'}+
                            </div>
                            <div className="text-blue-200">Alumni Sukses</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                {settings.stat_kepuasan || '95'}%
                            </div>
                            <div className="text-blue-200">Terserap Kerja</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                {settings.stat_mitra || '100'}+
                            </div>
                            <div className="text-blue-200">Mitra Industri</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                                {settings.stat_tahun || '25'}+
                            </div>
                            <div className="text-blue-200">Tahun Berdiri</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white dark:bg-slate-950">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Jadilah Bagian dari Kesuksesan
                    </h2>
                    <p className="text-gray-600 dark:text-slate-400 mb-8">
                        Mulai perjalanan akademik Anda bersama Politeknik Krakatau
                    </p>
                    <Link
                        href="/program-studi"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300"
                    >
                        Lihat Program Studi
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </section>
        </AppLayout>
    );
}
