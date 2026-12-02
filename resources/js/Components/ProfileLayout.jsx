import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import ScrollReveal from '@/Components/ScrollReveal';

export const PROFILE_TABS = [
    { id: 'ikhtisar', label: 'Ikhtisar Kampus', href: '/profil' },
    { id: 'sejarah', label: 'Sejarah & Tonggak', href: '/profil/sejarah' },
    { id: 'visi-misi', label: 'Visi & Misi', href: '/profil/visi-misi' },
    { id: 'pimpinan', label: 'Struktur Organisasi', href: '/profil/struktur-organisasi' },
    { id: 'akreditasi', label: 'Akreditasi & Pengakuan', href: '/profil/akreditasi' },
    { id: 'kontak', label: 'Lokasi & Kontak', href: '/profil/kontak' },
];

export const resolveStorageUrl = (path, fallback = '') => {
    if (!path) return fallback;
    return path.startsWith('http') || path.startsWith('/') ? path : `/storage/${path}`;
};

export default function ProfileLayout({
    activeTab = 'ikhtisar',
    title,
    description,
    breadcrumbLabel,
    customCss = '',
    children,
}) {
    const { props } = usePage();
    const settings = props.settings || {};

    const siteName = settings?.site_name || settings?.app_name || 'Politeknik Krakatau';
    const contactAddress = settings?.contact_address || 'Kawasan Industri Cilegon, Jl. Raya Cilegon No. 1, Banten';
    const contactPhone = settings?.contact_phone || '(0254) 123456';
    const contactEmail = settings?.contact_email || 'info@poltek-krakatau.ac.id';

    const resolvedTitle = title ? `${title} - ${siteName}` : `Profil Institusi - ${siteName}`;
    const resolvedDesc =
        description || `Informasi resmi profil, sejarah, visi misi, pimpinan, dan akreditasi ${siteName}.`;

    return (
        <AppLayout title={resolvedTitle}>
            <Head>
                <meta name="description" content={resolvedDesc} />
            </Head>

            {customCss && <style>{customCss}</style>}

            {/* Spacer for fixed Navbar */}
            <div className="pt-[64px] lg:pt-[68px] bg-slate-50 dark:bg-slate-950" />

            {/* Top Breadcrumb Bar */}
            <section className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800">
                <div className="w-full max-w-[1400px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                    <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-[#0a192f] dark:hover:text-white transition-colors font-medium">
                            Beranda
                        </Link>
                        <span>›</span>
                        <Link href="/profil" className="hover:text-[#0a192f] dark:hover:text-white transition-colors">
                            Profil Institusi
                        </Link>
                        {breadcrumbLabel && (
                            <>
                                <span>›</span>
                                <span className="font-bold text-[#0a192f] dark:text-amber-400">{breadcrumbLabel}</span>
                            </>
                        )}
                    </nav>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                        Profil Resmi {siteName}
                    </span>
                </div>
            </section>

            {/* Active Tab Page Content */}
            <main>{children}</main>

            {/* Shared Campus Location & Navy Helpdesk CTA */}
            <section className="py-12 bg-white dark:bg-slate-950 border-t border-slate-200/70 dark:border-slate-800">
                <div className="w-full max-w-[1400px] mx-auto px-6 space-y-6">
                    <ScrollReveal>
                        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <span className="w-10 h-10 rounded-xl bg-[#07142b] text-amber-400 flex items-center justify-center font-black text-xs shrink-0">
                                    PK
                                </span>
                                <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                                    {contactAddress}
                                </p>
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0">
                                <Link
                                    href="/peta-kampus"
                                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 transition-colors"
                                >
                                    Peta Kampus
                                </Link>
                                <Link
                                    href="/kontak"
                                    className="px-4 py-2 rounded-xl bg-[#0a192f] hover:bg-[#132b52] text-white text-xs font-bold transition-colors"
                                >
                                    Lihat Kontak
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="scale">
                        <div className="rounded-xl bg-gradient-to-br from-[#07142b] via-[#0b1f42] to-[#081733] text-white p-8 md:p-10 border border-white/10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-7">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400 mb-2">
                                    Terhubung Dengan Kampus
                                </p>
                                <h3 className="text-2xl sm:text-3xl font-black mb-3">
                                    Butuh Informasi Lebih Lanjut?
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 max-w-xl">
                                    Hubungi layanan informasi resmi {siteName} untuk konsultasi program studi, pendaftaran mahasiswa baru, atau kerja sama institusi.
                                </p>
                                <div className="flex flex-wrap items-center gap-3">
                                    <a
                                        href={`tel:${contactPhone.replace(/[^0-9]/g, '')}`}
                                        className="portal-btn-sheen px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all"
                                    >
                                        📞 Hubungi Layanan ({contactPhone})
                                    </a>
                                    <a
                                        href={`mailto:${contactEmail}`}
                                        className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-all"
                                    >
                                        ✉️ {contactEmail}
                                    </a>
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <div className="p-5 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-sm space-y-2.5">
                                    <p className="text-xs font-bold text-amber-300 mb-3">Akses Cepat Layanan Resmi</p>
                                    <Link
                                        href="/akademik"
                                        className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-xs font-semibold transition-colors"
                                    >
                                        <span>Kalender &amp; Informasi Akademik</span>
                                        <span>→</span>
                                    </Link>
                                    <Link
                                        href="/program-studi"
                                        className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-xs font-semibold transition-colors"
                                    >
                                        <span>Direktori Program Studi Vokasi</span>
                                        <span>→</span>
                                    </Link>
                                    <Link
                                        href="/download-center"
                                        className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 text-xs font-semibold transition-colors"
                                    >
                                        <span>Pusat Unduhan &amp; Panduan</span>
                                        <span>→</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </AppLayout>
    );
}
