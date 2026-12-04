import { Link } from '@inertiajs/react';
import ProfileLayout from '@/Components/ProfileLayout';
import ScrollReveal from '@/Components/ScrollReveal';

export default function Accreditation({ page = null, programs = [], partners = [], settings = {} }) {
    const siteName = settings?.site_name || settings?.app_name || 'Politeknik Krakatau';

    return (
        <ProfileLayout
            activeTab="akreditasi"
            title="Akreditasi & Pengakuan"
            breadcrumbLabel="Akreditasi & Pengakuan"
            description={`Standar mutu, akreditasi program studi, dan kemitraan industri ${siteName}.`}
            customCss={page?.custom_css || ''}
        >
            <section className="py-12 md:py-16 bg-slate-50 dark:bg-slate-950">
                <div className="w-full max-w-[1400px] mx-auto px-6">
                    <ScrollReveal>
                        <div className="text-center max-w-2xl mx-auto mb-10">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                                Mutu &amp; Standar Akademik
                            </p>
                            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
                                Pengakuan &amp; Akreditasi Institusi
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                Penjaminan mutu berkelanjutan untuk memastikan kualitas pembelajaran, fasilitas, dan kompetensi lulusan {siteName}.
                            </p>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
                        <ScrollReveal delay={0} className="h-full">
                            <div className="h-full p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive flex flex-col justify-between">
                                <div>
                                    <span className="inline-block px-2.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 text-[10px] font-black uppercase tracking-wider mb-3">
                                        Akreditasi Program Studi
                                    </span>
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                        Program Vokasi Terakreditasi
                                    </h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                        Seluruh program studi dikelola sesuai Standar Nasional Pendidikan Tinggi (SN-Dikti).
                                    </p>
                                    <div className="space-y-2">
                                        {(programs || []).map((p) => {
                                            const activeCert =
                                                (p.accreditations || []).find((a) => a.is_active && a.certificate_file) ||
                                                (p.accreditations || []).find((a) => a.certificate_file);
                                            return (
                                                <div
                                                    key={p.id}
                                                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/40 flex items-center justify-between gap-2 text-xs transition-colors"
                                                >
                                                    <Link
                                                        href={`/program-studi/${p.slug}`}
                                                        className="font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-amber-400 truncate"
                                                    >
                                                        {p.name}
                                                    </Link>
                                                    <div className="flex items-center gap-2 shrink-0">
                                                        <span className="font-bold text-blue-700 dark:text-amber-400">
                                                            {p.accreditation_grade || p.degree || 'Vokasi'}
                                                        </span>
                                                        {activeCert?.certificate_file && (
                                                            <a
                                                                href={`/storage/${activeCert.certificate_file}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="px-2 py-0.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold hover:underline"
                                                                title="Unduh Sertifikat Akreditasi"
                                                            >
                                                                SK ↗
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                                    Penjaminan Mutu Internal &amp; Eksternal
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={90} className="h-full">
                            <div className="h-full p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive flex flex-col justify-between">
                                <div>
                                    <span className="inline-block px-2.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider mb-3">
                                        Sinergi Industri
                                    </span>
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                        Kemitraan Industri Strategis
                                    </h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                        Kolaborasi magang kerja, kuliah praktisi, dan penyaluran tenaga ahli terapan.
                                    </p>
                                    <div className="space-y-2">
                                        {partners && partners.length > 0 ? (
                                            partners.slice(0, 6).map((partner) => (
                                                <div
                                                    key={partner.id}
                                                    className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs"
                                                >
                                                    <span className="font-semibold text-slate-700 dark:text-slate-200 truncate">
                                                        {partner.name}
                                                    </span>
                                                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                                        Mitra Aktif
                                                    </span>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 text-xs text-slate-400">
                                                Mitra industri manufaktur, energi, dan teknologi informasi nasional.
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                                    Program Link &amp; Match Industri
                                </p>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={180} className="h-full">
                            <div className="h-full p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs portal-card-interactive flex flex-col justify-between">
                                <div>
                                    <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider mb-3">
                                        Kompetensi &amp; Mutu
                                    </span>
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                                        Sertifikasi &amp; Tata Kelola
                                    </h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                                        Bekal sertifikasi kompetensi kerja untuk memastikan kesiapan lulusan di dunia industri.
                                    </p>
                                    <div className="space-y-2.5">
                                        {[
                                            { title: 'Sertifikasi Profesi (BNSP / LSP)', sub: 'Uji kompetensi mahasiswa tingkat akhir' },
                                            { title: 'Sistem Penjaminan Mutu Internal', sub: 'Audit mutu akademik berkala' },
                                            { title: 'Keselamatan & Kesehatan Kerja (K3)', sub: 'Standar operasional laboratorium & bengkel' },
                                        ].map((cert) => (
                                            <div
                                                key={cert.title}
                                                className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800"
                                            >
                                                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{cert.title}</p>
                                                <p className="text-[11px] text-slate-400 mt-0.5">{cert.sub}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-[11px] text-slate-400 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                                    Standar Mutu Pendidikan Vokasi
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>

                    <div className="flex justify-between items-center pt-4">
                        <Link
                            href="/profil/struktur-organisasi"
                            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#0a192f] dark:hover:text-amber-400 transition-colors"
                        >
                            ← Struktur Organisasi
                        </Link>
                        <Link
                            href="/profil/kontak"
                            className="px-4 py-2.5 rounded-xl bg-[#0a192f] hover:bg-[#132b52] text-white text-xs font-bold transition-colors"
                        >
                            Lanjut ke Lokasi &amp; Kontak →
                        </Link>
                    </div>
                </div>
            </section>
        </ProfileLayout>
    );
}
