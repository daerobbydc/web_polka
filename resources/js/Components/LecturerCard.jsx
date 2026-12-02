import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from '@inertiajs/react';

const resolvePhotoUrl = (path) => {
    if (!path) return '';
    return path.startsWith('http') || path.startsWith('/') ? path : `/storage/${path}`;
};

const parseExpertiseTags = (expertise) => {
    if (!expertise) return [];
    return expertise
        .split(/[,;]+/)
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 3);
};

/**
 * Modern Royal Navy & Amber portrait card for Lecturers.
 */
export function LecturerCard({ lecturer, onQuickView }) {
    const tags = parseExpertiseTags(lecturer.expertise);
    const photoUrl = resolvePhotoUrl(lecturer.photo_url || lecturer.photo);

    return (
        <div className="group h-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
            {/* Clean Royal Navy Header Strip */}
            <div className="relative h-16 bg-gradient-to-r from-[#061844] via-[#0a2563] to-[#1e3a8a] shrink-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.18),transparent_60%)] pointer-events-none" />
                {lecturer.program?.name && (
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-xl bg-amber-400 text-[#061844] text-[9px] font-black uppercase tracking-wider shadow-xs max-w-[65%] truncate">
                        {lecturer.program.name}
                    </span>
                )}
            </div>

            {/* Overlapping Framed Portrait */}
            <div className="px-5 flex items-end justify-between -mt-10 relative z-10">
                <div className="w-20 h-20 rounded-xl overflow-hidden ring-4 ring-white dark:ring-slate-900 shadow-md bg-slate-100 dark:bg-slate-800 shrink-0 flex items-center justify-center">
                    {photoUrl ? (
                        <img
                            src={photoUrl}
                            alt={lecturer.name}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                        />
                    ) : (
                        <span className="text-2xl font-black text-[#061844] dark:text-amber-400">
                            {(lecturer.name || 'D').charAt(0).toUpperCase()}
                        </span>
                    )}
                </div>
            </div>

            {/* Card Body */}
            <div className="px-5 pb-4 pt-3 flex flex-col flex-grow justify-between space-y-3">
                <div className="space-y-2">
                    <div>
                        <h3 className="text-[15px] font-black text-slate-900 dark:text-white leading-snug line-clamp-2 group-hover:text-blue-700 dark:group-hover:text-amber-400 transition-colors">
                            {lecturer.name}
                        </h3>
                        <p className="text-xs font-semibold text-blue-600 dark:text-amber-400 mt-0.5 truncate">
                            {lecturer.position || 'Dosen Tetap'}
                        </p>
                    </div>

                    {lecturer.education && (
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            <span>🎓</span>
                            <span className="truncate">{lecturer.education}</span>
                        </div>
                    )}

                    {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                            {tags.slice(0, 2).map((tag, idx) => (
                                <span
                                    key={idx}
                                    className="px-2 py-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-300 truncate max-w-full"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Action Footer */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    {onQuickView ? (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onQuickView(lecturer);
                            }}
                            className="text-xs font-semibold text-slate-500 hover:text-[#061844] dark:text-slate-400 dark:hover:text-amber-300 transition-colors cursor-pointer"
                        >
                            Lihat Cepat
                        </button>
                    ) : (
                        <span />
                    )}
                    <Link
                        href={`/dosen/${lecturer.id}`}
                        className="px-3 py-1.5 rounded-xl bg-[#061844] hover:bg-blue-700 text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors"
                    >
                        <span>Profil</span>
                        <span>→</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}

/**
 * Quick-view modal for inspecting a lecturer profile without leaving the page.
 */
export function LecturerQuickModal({ lecturer, onClose }) {
    useEffect(() => {
        if (!lecturer) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lecturer, onClose]);

    if (!lecturer) return null;

    const photoUrl = resolvePhotoUrl(lecturer.photo_url || lecturer.photo);
    const tags = parseExpertiseTags(lecturer.expertise);

    const modalContent = (
        <div className="fixed inset-0 z-[9999] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4" onClick={onClose}>
            <div
                className="w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-6 py-5 bg-gradient-to-r from-[#061844] to-[#0a2563] text-white flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-amber-400/50 bg-white/10 shrink-0 flex items-center justify-center">
                            {photoUrl ? (
                                <img src={photoUrl} alt={lecturer.name} className="w-full h-full object-cover object-top" />
                            ) : (
                                <span className="text-2xl font-black text-amber-400">
                                    {(lecturer.name || 'D').charAt(0).toUpperCase()}
                                </span>
                            )}
                        </div>
                        <div className="min-w-0">
                            {lecturer.program?.name && (
                                <span className="inline-block px-2.5 py-0.5 rounded-xl bg-amber-500 text-[#061844] text-[10px] font-black uppercase tracking-wider mb-1">
                                    {lecturer.program.name}
                                </span>
                            )}
                            <h3 className="text-lg font-black leading-snug truncate">{lecturer.name}</h3>
                            <p className="text-xs text-blue-100/80">{lecturer.position || 'Dosen Tetap'}</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pendidikan</div>
                            <div className="text-xs font-bold text-slate-800 dark:text-white mt-0.5">
                                {lecturer.education || '-'}
                            </div>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">NIDN / Email</div>
                            <div className="text-xs font-bold text-slate-800 dark:text-white mt-0.5 truncate">
                                {lecturer.nidn || lecturer.email || '-'}
                            </div>
                        </div>
                    </div>

                    {tags.length > 0 && (
                        <div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Bidang Keahlian</div>
                            <div className="flex flex-wrap gap-1.5">
                                {tags.map((t, i) => (
                                    <span
                                        key={i}
                                        className="px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/50 text-xs font-bold text-blue-700 dark:text-blue-300"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {lecturer.bio && (
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {lecturer.bio}
                        </div>
                    )}
                </div>

                <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-end gap-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                    >
                        Tutup
                    </button>
                    <Link
                        href={`/dosen/${lecturer.id}`}
                        className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#061844] text-xs font-bold shadow-sm transition-colors"
                    >
                        Buka Profil Lengkap &rarr;
                    </Link>
                </div>
            </div>
        </div>
    );

    if (typeof document !== 'undefined') {
        return createPortal(modalContent, document.body);
    }

    return modalContent;
}
