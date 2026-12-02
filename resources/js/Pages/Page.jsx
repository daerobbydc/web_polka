import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import PublicPageHeader from '@/Components/PublicPageHeader';

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function Page({ page, settings = {} }) {
    const pageTitle = page.meta_title || `${page.title} - ${settings?.site_name || 'Politeknik Krakatau'}`;
    const pageDescription = page.meta_description || page.excerpt || page.title;

    return (
        <AppLayout title={pageTitle}>
            <Head>
                <meta name="description" content={pageDescription} />
            </Head>

            {page.custom_css && <style>{page.custom_css}</style>}

            <PublicPageHeader
                breadcrumbs={[{ label: page.title }]}
                badge="Informasi Halaman"
                title={page.title}
                subtitle={page.excerpt || ''}
            />

            {/* Page Content */}
            <section className="py-12 md:py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-black dark:to-slate-950 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-blue-500/5 dark:bg-blue-600/10 blur-[120px] pointer-events-none" />

                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {page.featured_image && (
                        <div className="rounded-xl overflow-hidden shadow-2xl mb-12 border border-slate-200/80 dark:border-slate-800">
                            <img
                                src={
                                    page.featured_image.startsWith('http')
                                        ? page.featured_image
                                        : `/storage/${page.featured_image}`
                                }
                                alt={page.title}
                                className="w-full h-auto object-cover max-h-[500px]"
                            />
                        </div>
                    )}

                    <div className="page-content-wrapper">
                        <div
                            className="jodit-content text-slate-700 dark:text-slate-300 leading-relaxed font-normal"
                            dangerouslySetInnerHTML={{ __html: page.content || '' }}
                        />
                    </div>

                    {page.updated_at && (
                        <div className="mt-16 pt-8 border-t border-slate-200/60 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 font-semibold">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-slate-600 dark:text-slate-400">Informasi Resmi Politeknik Krakatau</span>
                            </div>
                            <div>
                                Terakhir diperbarui:{' '}
                                <span className="text-slate-700 dark:text-slate-200 font-bold">
                                    {formatDate(page.updated_at)}
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </AppLayout>
    );
}
