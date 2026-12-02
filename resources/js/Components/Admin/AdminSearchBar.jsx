import { useState, useEffect, useRef } from 'react';
import { router } from '@inertiajs/react';

/**
 * Live debounced search bar for Admin Index pages using Inertia GET navigation.
 */
export default function AdminSearchBar({
    endpoint,
    initialSearch = '',
    placeholder = 'Cari data...',
    extraParams = {},
}) {
    const [search, setSearch] = useState(initialSearch || '');
    const [isSearching, setIsSearching] = useState(false);
    const isFirstRender = useRef(true);

    const submitSearch = (value) => {
        setIsSearching(true);
        router.get(
            endpoint,
            {
                ...extraParams,
                ...(value ? { search: value } : {}),
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
                onFinish: () => setIsSearching(false),
            }
        );
    };

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timer = setTimeout(() => {
            submitSearch(search.trim());
        }, 350);

        return () => clearTimeout(timer);
    }, [search]);

    const handleSubmit = (e) => {
        e.preventDefault();
        submitSearch(search.trim());
    };

    const handleClear = () => {
        setSearch('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full sm:w-auto sm:min-w-[280px]">
            <div className="relative flex-1">
                <svg
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-9 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                />
                {isSearching ? (
                    <svg
                        className="animate-spin w-4 h-4 text-blue-600 absolute right-3 top-1/2 -translate-y-1/2"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                    </svg>
                ) : (
                    search && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                            title="Reset pencarian"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )
                )}
            </div>
        </form>
    );
}
