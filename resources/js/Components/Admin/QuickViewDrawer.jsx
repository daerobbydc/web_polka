import { useEffect } from 'react';
import { Link } from '@inertiajs/react';

/**
 * Slide-over quick preview drawer for Admin CRUD rows.
 */
export default function QuickViewDrawer({
    open,
    onClose,
    title,
    subtitle,
    badge,
    image,
    meta = [],
    contentHtml = '',
    description = '',
    editHref,
    publicHref,
}) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs" onClick={onClose}>
            <div
                className="w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Royal Navy Drawer Header */}
                <div className="px-6 py-5 bg-gradient-to-r from-[#061844] to-[#0a2563] text-white flex items-start justify-between gap-4 shrink-0">
                    <div className="min-w-0">
                        {badge && (
                            <span className="inline-block px-2.5 py-0.5 rounded-xl text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30 mb-2">
                                {badge}
                            </span>
                        )}
                        <h3 className="text-lg font-bold leading-snug line-clamp-2">{title}</h3>
                        {subtitle && <p className="text-xs text-blue-100/80 mt-1">{subtitle}</p>}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
                        title="Tutup pratinjau"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Drawer Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                    {image && (
                        <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                            <img src={image} alt={title} className="w-full h-52 object-cover" />
                        </div>
                    )}

                    {meta.length > 0 && (
                        <div className="grid grid-cols-2 gap-3">
                            {meta.map((m) => (
                                <div
                                    key={m.label}
                                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60"
                                >
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{m.label}</div>
                                    <div className="text-xs font-bold text-slate-800 dark:text-white mt-0.5 truncate">{m.value || '-'}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {description && (
                        <div className="p-4 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            {description}
                        </div>
                    )}

                    {contentHtml && (
                        <div className="prose prose-sm dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed">
                            <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
                        </div>
                    )}
                </div>

                {/* Drawer Footer */}
                <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-between gap-3 shrink-0">
                    {publicHref ? (
                        <a
                            href={publicHref}
                            target="_blank"
                            rel="noreferrer"
                            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            Lihat di Publik &rarr;
                        </a>
                    ) : (
                        <span />
                    )}
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                            Tutup
                        </button>
                        {editHref && (
                            <Link
                                href={editHref}
                                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#061844] text-xs font-bold shadow-sm transition-colors"
                            >
                                Edit Data
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
