import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import axios from 'axios';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';
import ScrollReveal from '@/Components/ScrollReveal';

const TYPE_LABELS = {
    phone: 'Telepon',
    email: 'Email Resmi',
    address: 'Alamat Kampus',
    whatsapp: 'WhatsApp',
    hours: 'Jam Operasional',
    fax: 'Faksimile',
};

const QUICK_TOPICS = ['Informasi PMB', 'Program Beasiswa', 'Layanan Akademik', 'Kerja Sama Industri'];

export default function Contact({ contactInfos = [] }) {
    const { props } = usePage();
    const settings = props.settings || {};
    const siteName = settings.site_name || settings.app_name || 'Politeknik Krakatau';
    const campusLat = parseFloat(settings.campus_latitude || '-6.01156');
    const campusLng = parseFloat(settings.campus_longitude || '106.0474509');
    const rawEmbed = settings.campus_maps_embed || settings.contact_maps_embed || '';
    const extractedEmbedSrc = rawEmbed.includes('<iframe')
        ? (rawEmbed.match(/src=["']([^"']+)["']/i)?.[1] || '')
        : rawEmbed;
    const mapsEmbedUrl =
        extractedEmbedSrc ||
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.8774534566305!2d106.04745087498861!3d-6.011559993973878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e4191cd43c915cb%3A0x647db44d8553c603!2sPolytechnic%20Krakatau%20%26%20LP3K!5e0!3m2!1sen!2sid!4v1796196686413!5m2!1sen!2sid';
    const googleMapsUrl =
        settings.campus_google_maps_url ||
        `https://www.google.com/maps/search/?api=1&query=${campusLat},${campusLng}`;

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errors, setErrors] = useState({});

    const submitForm = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrors({});

        try {
            await axios.post('/api/contacts', {
                first_name: form.firstName,
                last_name: form.lastName,
                email: form.email,
                phone: form.phone,
                subject: form.subject,
                message: form.message,
            });
            setSuccess(true);
            setForm({
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
            });
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors || {});
            } else {
                setErrors({ general: ['Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.'] });
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderContactIcon = (type) => {
        if (type === 'phone' || type === 'whatsapp') {
            return (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            );
        }
        if (type === 'email') {
            return (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            );
        }
        if (type === 'address') {
            return (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            );
        }
        return (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        );
    };

    const renderContactValue = (contact) => {
        if (contact.type === 'email') {
            return (
                <a href={`mailto:${contact.value}`} className="text-sm text-blue-100/90 hover:text-amber-300 transition-colors break-all">
                    {contact.value}
                </a>
            );
        }
        if (contact.type === 'phone') {
            return (
                <a href={`tel:${String(contact.value).replace(/[^0-9+]/g, '')}`} className="text-sm text-blue-100/90 hover:text-amber-300 transition-colors">
                    {contact.value}
                </a>
            );
        }
        return <p className="text-sm text-blue-100/85 leading-relaxed">{contact.value}</p>;
    };

    return (
        <AppLayout title={`Kontak Kami - ${siteName}`}>
            <PublicPageHeader
                breadcrumbs={[{ label: 'Kontak Kami' }]}
                badge="Layanan Informasi & Admisi"
                title="Kontak Kami"
                subtitle={`Punya pertanyaan seputar pendaftaran, program studi, atau kerja sama? Tim ${siteName} siap membantu Anda.`}
            />

            <section className="py-14 md:py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
                <div className="w-full max-w-[1400px] mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left Column (5 Cols): Royal Navy Institutional Contact Card */}
                        <ScrollReveal direction="left" className="lg:col-span-5">
                            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#061844] via-[#0a2563] to-[#051336] text-white p-7 sm:p-9 shadow-xl border border-white/10 space-y-8">
                                <div
                                    className="absolute inset-0 pointer-events-none opacity-60"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                                        backgroundSize: '36px 36px',
                                    }}
                                />
                                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <span className="inline-block px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider mb-3">
                                        Kanal Resmi Kampus
                                    </span>
                                    <h2 className="text-2xl font-black tracking-tight text-white">
                                        Informasi Kontak
                                    </h2>
                                    <p className="text-xs sm:text-sm text-blue-100/75 mt-1.5 leading-relaxed">
                                        Hubungi kami langsung melalui kanal resmi berikut pada jam kerja operasional.
                                    </p>
                                </div>

                                <div className="relative z-10 space-y-4">
                                    {contactInfos.map((contact) => (
                                        <div
                                            key={contact.id}
                                            className="p-4 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] transition-colors flex items-start gap-4"
                                        >
                                            <div className="shrink-0 w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center">
                                                {renderContactIcon(contact.type)}
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-0.5">
                                                    {TYPE_LABELS[contact.type] || contact.type}
                                                </h3>
                                                {renderContactValue(contact)}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Social Media & Peta Kampus */}
                                <div className="relative z-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                                    <div>
                                        <div className="text-[11px] font-bold uppercase tracking-wider text-blue-200/80 mb-2.5">
                                            Ikuti Media Sosial
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            {settings.social_facebook && settings.social_facebook !== '#' && (
                                                <a
                                                    href={settings.social_facebook}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-blue-600 border border-white/15 flex items-center justify-center text-white transition-all hover:-translate-y-0.5"
                                                    aria-label="Facebook"
                                                >
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                                    </svg>
                                                </a>
                                            )}
                                            {settings.social_instagram && settings.social_instagram !== '#' && (
                                                <a
                                                    href={settings.social_instagram}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-pink-600 border border-white/15 flex items-center justify-center text-white transition-all hover:-translate-y-0.5"
                                                    aria-label="Instagram"
                                                >
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                                                    </svg>
                                                </a>
                                            )}
                                            {settings.social_twitter && settings.social_twitter !== '#' && (
                                                <a
                                                    href={settings.social_twitter}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-sky-500 border border-white/15 flex items-center justify-center text-white transition-all hover:-translate-y-0.5"
                                                    aria-label="Twitter"
                                                >
                                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                                    </svg>
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <Link
                                        href="/peta-kampus"
                                        className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-slate-950 border border-white/15 text-xs font-bold transition-all inline-flex items-center gap-1.5"
                                    >
                                        <span>Lihat Peta Kampus</span>
                                        <span>→</span>
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>

                        {/* Right Column (7 Cols): Modern Contact Form */}
                        <ScrollReveal direction="right" delay={80} className="lg:col-span-7">
                            <div className="bg-white dark:bg-slate-900 rounded-xl p-7 sm:p-9 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                                <div className="mb-6">
                                    <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-1.5">
                                        <span className="w-5 h-0.5 bg-amber-500 rounded-full" />
                                        <span>Formulir Pesan</span>
                                    </div>
                                    <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                                        Kirim Pesan Langsung
                                    </h2>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        Isi formulir di bawah ini, tim kami akan merespons secepatnya melalui email atau telepon.
                                    </p>
                                </div>

                                {success ? (
                                    <div className="text-center py-12 px-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-800/50">
                                        <div className="w-16 h-16 bg-emerald-500 text-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/25">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">
                                            Pesan Berhasil Terkirim!
                                        </h3>
                                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
                                            Terima kasih telah menghubungi {siteName}. Tim layanan informasi kami akan segera menindaklanjuti pesan Anda.
                                        </p>
                                        <button
                                            onClick={() => setSuccess(false)}
                                            className="px-6 py-2.5 bg-[#061844] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                                            type="button"
                                        >
                                            Kirim Pesan Lain
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={submitForm} className="space-y-5">
                                        {errors.general && (
                                            <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs font-semibold text-red-600 dark:text-red-300">
                                                {errors.general[0]}
                                            </div>
                                        )}

                                        {/* Quick Subject Chips */}
                                        <div>
                                            <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                                                Topik Cepat
                                            </span>
                                            <div className="flex flex-wrap gap-2">
                                                {QUICK_TOPICS.map((topic) => (
                                                    <button
                                                        key={topic}
                                                        type="button"
                                                        onClick={() => setForm({ ...form, subject: topic })}
                                                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                                                            form.subject === topic
                                                                ? 'bg-[#061844] text-white border-[#061844] dark:bg-blue-600 dark:border-blue-600'
                                                                : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-500'
                                                        }`}
                                                    >
                                                        {topic}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                                    Nama Depan *
                                                </label>
                                                <input
                                                    value={form.firstName}
                                                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                                                    type="text"
                                                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all ${
                                                        errors.first_name || errors.firstName
                                                            ? 'border-red-500'
                                                            : 'border-slate-200 dark:border-slate-800'
                                                    }`}
                                                    placeholder="Contoh: Budi"
                                                    required
                                                />
                                                {(errors.first_name || errors.firstName) && (
                                                    <span className="text-xs text-red-500 mt-1 block">
                                                        {(errors.first_name || errors.firstName)[0]}
                                                    </span>
                                                )}
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                                    Nama Belakang *
                                                </label>
                                                <input
                                                    value={form.lastName}
                                                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                                                    type="text"
                                                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all ${
                                                        errors.last_name || errors.lastName
                                                            ? 'border-red-500'
                                                            : 'border-slate-200 dark:border-slate-800'
                                                    }`}
                                                    placeholder="Contoh: Santoso"
                                                    required
                                                />
                                                {(errors.last_name || errors.lastName) && (
                                                    <span className="text-xs text-red-500 mt-1 block">
                                                        {(errors.last_name || errors.lastName)[0]}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                                    Alamat Email *
                                                </label>
                                                <input
                                                    value={form.email}
                                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                                    type="email"
                                                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all ${
                                                        errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                                                    }`}
                                                    placeholder="budi@email.com"
                                                    required
                                                />
                                                {errors.email && (
                                                    <span className="text-xs text-red-500 mt-1 block">{errors.email[0]}</span>
                                                )}
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                                    Nomor Telepon / WhatsApp
                                                </label>
                                                <input
                                                    value={form.phone}
                                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                                    type="tel"
                                                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all ${
                                                        errors.phone ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                                                    }`}
                                                    placeholder="081234567890"
                                                />
                                                {errors.phone && (
                                                    <span className="text-xs text-red-500 mt-1 block">{errors.phone[0]}</span>
                                                )}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                                Subjek Pesan *
                                            </label>
                                            <input
                                                value={form.subject}
                                                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                                type="text"
                                                className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all ${
                                                    errors.subject ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                                                }`}
                                                placeholder="Tuliskan topik pertanyaan Anda..."
                                                required
                                            />
                                            {errors.subject && (
                                                <span className="text-xs text-red-500 mt-1 block">{errors.subject[0]}</span>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                                                Pesan *
                                            </label>
                                            <textarea
                                                value={form.message}
                                                onChange={(e) => setForm({ ...form, message: e.target.value })}
                                                rows={4}
                                                className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white text-sm outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all resize-none ${
                                                    errors.message ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                                                }`}
                                                placeholder="Tulis pesan Anda secara lengkap di sini..."
                                                required
                                            />
                                            {errors.message && (
                                                <span className="text-xs text-red-500 mt-1 block">{errors.message[0]}</span>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="portal-btn-sheen w-full py-3.5 px-6 bg-blue-600 hover:bg-[#061844] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all duration-300 disabled:opacity-60 cursor-pointer"
                                        >
                                            {isSubmitting ? (
                                                <span>Mengirim Pesan...</span>
                                            ) : (
                                                <>
                                                    <span>Kirim Pesan Sekarang</span>
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                    </svg>
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Google Maps Location Card */}
                    <ScrollReveal delay={100}>
                        <div className="mt-10 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
                            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800">
                                <div>
                                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-1">
                                        Lokasi Kampus
                                    </span>
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white">
                                        Titik Google Maps {siteName}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                                        {settings.contact_address || `Koordinat ${campusLat}, ${campusLng}`}
                                    </p>
                                </div>
                                <a
                                    href={googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="shrink-0 px-5 py-3 rounded-xl bg-[#061844] hover:bg-blue-600 text-white text-xs font-bold transition-colors inline-flex items-center gap-2 shadow-sm"
                                >
                                    <span>Buka di Google Maps</span>
                                    <span>↗</span>
                                </a>
                            </div>
                            <div className="w-full h-[320px] sm:h-[380px] bg-slate-100 dark:bg-slate-800">
                                <iframe
                                    title={`Google Maps ${siteName}`}
                                    src={mapsEmbedUrl}
                                    className="w-full h-full border-0"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </AppLayout>
    );
}
