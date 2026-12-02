import { Link } from '@inertiajs/react';

/**
 * Shared Navy institutional page header for public subpages.
 * Includes fixed-navbar top spacer, ambient glow, breadcrumb, eyebrow badge, and title.
 */
export default function PublicPageHeader({
    breadcrumbs = [],
    badge = '',
    title,
    subtitle = '',
    align = 'center',
    children = null,
}) {
    const isCentered = align === 'center';

    return (
        <>
            <div className="pt-[64px] lg:pt-[68px] bg-[#07142b]" />
            <section className="relative bg-gradient-to-br from-[#07142b] via-[#0b1f42] to-[#081733] text-white overflow-hidden border-b border-white/10">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-28 right-0 w-[440px] h-[440px] bg-blue-600/15 rounded-full blur-[120px] portal-ambient-float" />
                    <div className="absolute bottom-0 left-0 w-[360px] h-[360px] bg-amber-500/10 rounded-full blur-[120px] portal-ambient-float-slow" />
                </div>

                <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pt-10 pb-14 md:pt-12 md:pb-16">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-xs text-slate-300 mb-8" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-amber-400 transition-colors font-medium">
                            Beranda
                        </Link>
                        {breadcrumbs.map((crumb, idx) => (
                            <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                                <span className="text-slate-500">›</span>
                                {crumb.href ? (
                                    <Link href={crumb.href} className="hover:text-amber-400 transition-colors">
                                        {crumb.label}
                                    </Link>
                                ) : (
                                    <span className="text-amber-300 font-bold truncate max-w-[240px] sm:max-w-md">
                                        {crumb.label}
                                    </span>
                                )}
                            </span>
                        ))}
                    </nav>

                    {children ? (
                        children
                    ) : (
                        <div className={isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
                            {badge && (
                                <div className="portal-hero-enter inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-widest text-amber-300 mb-5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                    <span>{badge}</span>
                                </div>
                            )}
                            <h1 className="portal-hero-enter portal-delay-100 text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.15] mb-4">
                                {title}
                            </h1>
                            {subtitle && (
                                <p className="portal-hero-enter portal-delay-200 text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
