import { router } from '@inertiajs/react';

/**
 * Quick filter pill tabs for Admin CRUD toolbars.
 */
export default function QuickFilterTabs({ endpoint, activeValue = '', paramName = 'status', options = [], extraParams = {} }) {
    const handleSelect = (val) => {
        const params = { ...extraParams };
        if (val) {
            params[paramName] = val;
        }
        router.get(endpoint, params, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    return (
        <div className="inline-flex flex-wrap items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/70 dark:border-slate-700/60">
            {options.map((opt) => {
                const isActive = (activeValue || '') === opt.value;
                return (
                    <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelect(opt.value)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            isActive
                                ? 'bg-[#061844] text-amber-300 shadow-sm'
                                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-700/60'
                        }`}
                    >
                        {opt.label}
                    </button>
                );
            })}
        </div>
    );
}
