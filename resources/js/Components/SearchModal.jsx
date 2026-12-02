import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, router } from '@inertiajs/react';
import axios from 'axios';

const stripHtml = (html) => {
    if (!html) return '';
    return html.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
};

const QUICK_LINKS = [
    { label: 'Program Studi', href: '/program-studi', desc: 'Daftar jurusan vokasi D3 & D4' },
    { label: 'Portal Akademik', href: '/akademik', desc: 'Kalender & pengumuman kuliah' },
    { label: 'Pusat Unduhan', href: '/download-center', desc: 'Panduan, formulir & SK' },
    { label: 'Profil Kampus', href: '/profil', desc: 'Sejarah, visi-misi & akreditasi' },
    { label: 'Peta Kampus', href: '/peta-kampus', desc: 'Lokasi gedung & fasilitas' },
    { label: 'Hubungi Kami', href: '/kontak', desc: 'Layanan informasi & admisi' },
];

const POPULAR_TAGS = ['Teknik', 'Pendaftaran', 'Akademik', 'Beasiswa', 'Wisuda'];

export default function SearchModal({ show, onClose }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState({ news: [], programs: [], announcements: [] });
    const [isLoading, setIsLoading] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const debounceRef = useRef(null);
    const inputRef = useRef(null);

    const flatResults = useMemo(() => {
        const items = [];
        (results.programs || []).forEach((prog) => {
            items.push({
                type: 'program',
                id: `prog-${prog.id}`,
                title: `${prog.name}${prog.degree ? ` (${prog.degree})` : ''}`,
                subtitle: stripHtml(prog.short_description || prog.description),
                href: `/program-studi/${prog.slug}`,
                badge: 'Program Studi',
            });
        });
        (results.news || []).forEach((item) => {
            items.push({
                type: 'news',
                id: `news-${item.id}`,
                title: item.title,
                subtitle: stripHtml(item.excerpt || item.content),
                href: `/news/${item.slug}`,
                badge: item.category || 'Berita',
            });
        });
        (results.announcements || []).forEach((ann) => {
            items.push({
                type: 'announcement',
                id: `ann-${ann.id}`,
                title: ann.title,
                subtitle: stripHtml(ann.excerpt || ann.content),
                href: ann.slug ? `/news/${ann.slug}` : '/akademik',
                badge: 'Pengumuman',
            });
        });
        return items;
    }, [results]);

    useEffect(() => {
        if (show) {
            setSearchQuery('');
            setResults({ news: [], programs: [], announcements: [] });
            setSelectedIndex(-1);
            setTimeout(() => inputRef.current?.focus(), 20);
        }
    }, [show]);

    useEffect(() => {
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, []);

    useEffect(() => {
        if (!show) return;
        const handleKeydown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            } else if (e.key === 'ArrowDown' && flatResults.length > 0) {
                e.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % flatResults.length);
            } else if (e.key === 'ArrowUp' && flatResults.length > 0) {
                e.preventDefault();
                setSelectedIndex((prev) => (prev <= 0 ? flatResults.length - 1 : prev - 1));
            } else if (e.key === 'Enter' && selectedIndex >= 0 && flatResults[selectedIndex]) {
                e.preventDefault();
                onClose();
                router.visit(flatResults[selectedIndex].href);
            }
        };
        window.addEventListener('keydown', handleKeydown);
        return () => window.removeEventListener('keydown', handleKeydown);
    }, [show, onClose, flatResults, selectedIndex]);

    const handleSearch = (value) => {
        setSearchQuery(value);
        setSelectedIndex(-1);
        if (debounceRef.current) clearTimeout(debounceRef.current);

        if (!value.trim() || value.trim().length < 2) {
            setResults({ news: [], programs: [], announcements: [] });
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        debounceRef.current = setTimeout(async () => {
            try {
                const res = await axios.get('/api/search', {
                    params: { q: value.trim() },
                });
                setResults(res.data || { news: [], programs: [], announcements: [] });
            } catch (err) {
                console.error('Search error:', err);
            } finally {
                setIsLoading(false);
            }
        }, 250);
    };

    if (!show) return null;

    const totalResults = flatResults.length;

    return (
        <div className="fixed inset-0 z-[1060] flex items-start justify-center pt-14 sm:pt-20 px-4 sm:px-6">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-[#040d21]/75 backdrop-blur-md transition-opacity"
                onClick={onClose}
            />

            {/* Command Palette Dialog */}
            <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl shadow-[0_25px_70px_rgba(4,13,33,0.45)] border border-slate-200/80 dark:border-slate-700/80 overflow-hidden z-10 page-transition">
                {/* Top Royal Navy Accent Line */}
                <div className="h-1 w-full bg-gradient-to-r from-[#061844] via-blue-600 to-amber-400" />

                {/* Search Input Header */}
                <div className="flex items-center px-5 py-4 border-b border-slate-100 dark:border-slate-800 gap-3 bg-white dark:bg-slate-900">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        ref={inputRef}
                        value={searchQuery}
                        onChange={(e) => handleSearch(e.target.value)}
                        type="text"
                        placeholder="Cari program studi, berita, pengumuman, atau informasi kampus..."
                        className="flex-1 bg-transparent text-sm sm:text-base font-medium text-slate-900 dark:text-white outline-none placeholder:text-slate-400"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => handleSearch('')}
                            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 flex items-center justify-center text-xs font-bold cursor-pointer"
                            aria-label="Hapus pencarian"
                        >
                            ×
                        </button>
                    )}
                    <button
                        onClick={onClose}
                        type="button"
                        className="px-2.5 py-1 text-[11px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400 rounded-xl hover:text-slate-800 dark:hover:text-white border border-slate-200 dark:border-slate-700 cursor-pointer"
                    >
                        ESC
                    </button>
                </div>

                {/* Body */}
                <div className="max-h-[60vh] overflow-y-auto p-5 space-y-6 bg-slate-50/50 dark:bg-slate-950/50">
                    {isLoading ? (
                        <div className="space-y-3 py-2">
                            {[1, 2, 3].map((n) => (
                                <div key={n} className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 animate-pulse flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800 shrink-0" />
                                    <div className="flex-1 space-y-2">
                                        <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                                        <div className="h-2.5 bg-slate-100 dark:bg-slate-800/60 rounded w-1/2" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : searchQuery.trim().length < 2 ? (
                        <div className="space-y-6">
                            {/* Popular Keywords */}
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">
                                    Pencarian Populer
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {POPULAR_TAGS.map((tag) => (
                                        <button
                                            key={tag}
                                            type="button"
                                            onClick={() => handleSearch(tag)}
                                            className="px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:text-blue-600 dark:hover:text-amber-400 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                                        >
                                            # {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">
                                    Akses Cepat Halaman
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    {QUICK_LINKS.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={onClose}
                                            className="group p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 hover:shadow-xs flex items-center justify-between gap-3 transition-all"
                                        >
                                            <div className="min-w-0">
                                                <div className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors">
                                                    {item.label}
                                                </div>
                                                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                                                    {item.desc}
                                                </div>
                                            </div>
                                            <span className="text-xs font-bold text-slate-300 group-hover:text-blue-600 dark:group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all">
                                                →
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : totalResults === 0 ? (
                        <div className="text-center py-10 px-4">
                            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <div className="text-sm font-bold text-slate-800 dark:text-white mb-1">
                                Tidak ada hasil ditemukan
                            </div>
                            <p className="text-xs text-slate-400">
                                Coba gunakan kata kunci lain untuk &quot;<span className="font-semibold text-slate-600 dark:text-slate-300">{searchQuery}</span>&quot;
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                                Hasil Pencarian ({totalResults})
                            </div>
                            {flatResults.map((item, idx) => {
                                const isSelected = selectedIndex === idx;
                                const badgeStyle =
                                    item.type === 'program'
                                        ? 'bg-amber-400/20 text-amber-800 dark:text-amber-300'
                                        : item.type === 'announcement'
                                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                        : 'bg-blue-500/15 text-blue-700 dark:text-blue-300';

                                return (
                                    <Link
                                        key={item.id}
                                        href={item.href}
                                        onClick={onClose}
                                        onMouseEnter={() => setSelectedIndex(idx)}
                                        className={`group flex items-center justify-between gap-4 p-3.5 rounded-xl border transition-all ${
                                            isSelected
                                                ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500/50 shadow-xs'
                                                : 'bg-white dark:bg-slate-900 border-slate-200/70 dark:border-slate-800 hover:border-blue-500/40'
                                        }`}
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`px-2 py-0.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${badgeStyle}`}>
                                                    {item.badge}
                                                </span>
                                                <span className="font-bold text-sm text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors">
                                                    {item.title}
                                                </span>
                                            </div>
                                            {item.subtitle && (
                                                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                                                    {item.subtitle}
                                                </p>
                                            )}
                                        </div>
                                        <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-[#061844] group-hover:text-white dark:group-hover:bg-amber-400 dark:group-hover:text-slate-950 flex items-center justify-center text-xs font-bold shrink-0 transition-colors">
                                            →
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Footer Keyboard Hints */}
                <div className="px-5 py-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                    <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1">
                            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-[10px]">↑↓</kbd>
                            <span>Navigasi</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-[10px]">↵</kbd>
                            <span>Buka</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-[10px]">ESC</kbd>
                            <span>Tutup</span>
                        </span>
                    </div>
                    <span className="font-semibold text-[#061844] dark:text-blue-400">
                        Pencarian Terpadu
                    </span>
                </div>
            </div>
        </div>
    );
}
