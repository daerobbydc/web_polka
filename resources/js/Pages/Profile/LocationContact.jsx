import { Link } from '@inertiajs/react';
import ProfileLayout from '@/Components/ProfileLayout';
import ScrollReveal from '@/Components/ScrollReveal';

export default function LocationContact({ page = null, contactInfos = [], settings = {} }) {
    const siteName = settings?.site_name || settings?.app_name || 'Politeknik Krakatau';
    const contactAddress = settings?.contact_address || 'Kawasan Industri Cilegon, Jl. Raya Cilegon No. 1, Banten';
    const contactPhone = settings?.contact_phone || '(0254) 123456';
    const contactEmail = settings?.contact_email || 'info@poltek-krakatau.ac.id';

    return (
        <ProfileLayout
            activeTab="kontak"
            title="Lokasi & Kontak Kampus"
            breadcrumbLabel="Lokasi & Kontak"
            description={`Alamat lengkap, jam layanan, dan kanal kontak resmi ${siteName}.`}
            customCss={page?.custom_css || ''}
        >
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-[1400px] mx-auto px-6">
                    <ScrollReveal>
                        <div className="mb-10">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-1.5">
                                Aksesibilitas &amp; Layanan Informasi
                            </p>
                            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                                Lokasi &amp; Kontak Resmi {siteName}
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
                                Kunjungi kampus kami atau hubungi kanal layanan resmi untuk informasi akademik, admisi mahasiswa baru, dan kemitraan.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                        <ScrollReveal delay={0}>
                            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive h-full">
                                <div className="w-10 h-10 rounded-xl bg-[#07142b] text-amber-400 flex items-center justify-center font-bold mb-4">
                                    📍
                                </div>
                                <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">Alamat Kampus Utama</h2>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{contactAddress}</p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={80}>
                            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive h-full">
                                <div className="w-10 h-10 rounded-xl bg-[#07142b] text-amber-400 flex items-center justify-center font-bold mb-4">
                                    📞
                                </div>
                                <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">Layanan Telepon</h2>
                                <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">Senin – Jumat, 08:00 – 16:00 WIB</p>
                                <a
                                    href={`tel:${contactPhone.replace(/[^0-9]/g, '')}`}
                                    className="text-xs font-bold text-[#0a192f] dark:text-amber-400 hover:underline"
                                >
                                    {contactPhone}
                                </a>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={160}>
                            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive h-full">
                                <div className="w-10 h-10 rounded-xl bg-[#07142b] text-amber-400 flex items-center justify-center font-bold mb-4">
                                    ✉️
                                </div>
                                <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">Email Resmi</h2>
                                <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">Admisi, Akademik &amp; Kerja Sama</p>
                                <a
                                    href={`mailto:${contactEmail}`}
                                    className="text-xs font-bold text-[#0a192f] dark:text-amber-400 hover:underline"
                                >
                                    {contactEmail}
                                </a>
                            </div>
                        </ScrollReveal>
                    </div>

                    {contactInfos && contactInfos.length > 0 && (
                        <ScrollReveal>
                            <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 mb-8">
                                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                                    Unit Layanan &amp; Informasi Tambahan
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {contactInfos.map((info) => (
                                        <div
                                            key={info.id}
                                            className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800"
                                        >
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                                                {info.type}
                                            </p>
                                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                                {info.label || info.title || info.type}
                                            </p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 break-all">
                                                {info.value}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    )}

                    <div className="flex justify-between items-center pt-4">
                        <Link
                            href="/profil/akreditasi"
                            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#0a192f] dark:hover:text-amber-400 transition-colors"
                        >
                            ← Akreditasi &amp; Pengakuan
                        </Link>
                        <Link
                            href="/kontak"
                            className="px-4 py-2.5 rounded-xl bg-[#0a192f] hover:bg-[#132b52] text-white text-xs font-bold transition-colors"
                        >
                            Buka Formulir Kontak →
                        </Link>
                    </div>
                </div>
            </section>
        </ProfileLayout>
    );
}
