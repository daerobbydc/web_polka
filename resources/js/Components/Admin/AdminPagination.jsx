import { Link } from '@inertiajs/react';

export default function AdminPagination({ links = [] }) {
    if (!links || links.length <= 3) return null;

    return (
        <div className="flex flex-wrap items-center justify-center gap-1.5 py-4">
            {links.map((link, key) =>
                link.url === null ? (
                    <div
                        key={key}
                        className="px-4 py-2 text-xs font-bold text-slate-400 dark:text-slate-600 rounded-xl bg-slate-100 dark:bg-slate-800/40 select-none opacity-60"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <Link
                        key={key}
                        href={link.url}
                        className={`px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200 ${
                            link.active
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60 border border-slate-200/80 dark:border-white/5'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                )
            )}
        </div>
    );
}
