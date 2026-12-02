import { useState } from 'react';
import { router } from '@inertiajs/react';

/**
 * 1-click inline status toggle pill for Admin CRUD tables.
 */
export default function StatusTogglePill({
    active,
    endpoint,
    activeLabel = 'Published',
    inactiveLabel = 'Draft',
}) {
    const [loading, setLoading] = useState(false);

    const handleToggle = () => {
        if (loading) return;
        setLoading(true);
        router.patch(
            endpoint,
            {},
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => setLoading(false),
            }
        );
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            disabled={loading}
            title="Klik untuk mengubah status"
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer active:scale-95 disabled:opacity-60 ${
                active
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 dark:hover:bg-slate-700'
            }`}
        >
            <span
                className={`w-2 h-2 rounded-full ${
                    loading ? 'bg-amber-400 animate-ping' : active ? 'bg-emerald-500' : 'bg-slate-400'
                }`}
            />
            <span>{active ? activeLabel : inactiveLabel}</span>
        </button>
    );
}
