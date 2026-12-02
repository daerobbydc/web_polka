import { useState, useEffect, useCallback } from 'react';

export default function AccessibilityWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [fontSize, setFontSize] = useState('normal'); // 'normal' | 'medium' | 'large'
    const [highContrast, setHighContrast] = useState(false);
    const [dyslexicFriendly, setDyslexicFriendly] = useState(false);

    const applySettings = useCallback((size, contrast, dyslexic) => {
        const root = document.documentElement;

        root.classList.remove('font-scale-medium', 'font-scale-large');
        if (size === 'medium') {
            root.classList.add('font-scale-medium');
        } else if (size === 'large') {
            root.classList.add('font-scale-large');
        }

        if (contrast) {
            root.classList.add('high-contrast-mode');
        } else {
            root.classList.remove('high-contrast-mode');
        }

        if (dyslexic) {
            root.classList.add('reading-comfort-mode');
        } else {
            root.classList.remove('reading-comfort-mode');
        }

        try {
            localStorage.setItem(
                'polka_accessibility',
                JSON.stringify({
                    fontSize: size,
                    highContrast: contrast,
                    dyslexicFriendly: dyslexic,
                })
            );
        } catch (e) {}
    }, []);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('polka_accessibility');
            if (saved) {
                const parsed = JSON.parse(saved);
                const size = parsed.fontSize || 'normal';
                const contrast = !!parsed.highContrast;
                const dyslexic = !!parsed.dyslexicFriendly;
                setFontSize(size);
                setHighContrast(contrast);
                setDyslexicFriendly(dyslexic);
                applySettings(size, contrast, dyslexic);
            }
        } catch (e) {}
    }, [applySettings]);

    const handleFontSize = (size) => {
        setFontSize(size);
        applySettings(size, highContrast, dyslexicFriendly);
    };

    const toggleHighContrast = () => {
        const next = !highContrast;
        setHighContrast(next);
        applySettings(fontSize, next, dyslexicFriendly);
    };

    const toggleDyslexicFriendly = () => {
        const next = !dyslexicFriendly;
        setDyslexicFriendly(next);
        applySettings(fontSize, highContrast, next);
    };

    const resetSettings = () => {
        setFontSize('normal');
        setHighContrast(false);
        setDyslexicFriendly(false);
        applySettings('normal', false, false);
    };

    return (
        <div className="fixed bottom-6 left-6 z-[1020] font-sans">
            {isOpen && (
                <div
                    className="absolute bottom-16 left-0 w-80 p-5 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200 dark:border-white/10 shadow-2xl shadow-blue-500/10 mb-2 overflow-hidden transition-all duration-300"
                    role="dialog"
                    aria-label="Panel Aksesibilitas"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-white/10">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                                ♿
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Aksesibilitas Web</h3>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Standar WCAG 2.1 Kampus</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            type="button"
                            className="w-7 h-7 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center transition-colors"
                            aria-label="Tutup panel"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Text Size Options */}
                    <div className="mb-4">
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                            Ukuran Teks Konten
                        </label>
                        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                            <button
                                type="button"
                                onClick={() => handleFontSize('normal')}
                                className={`py-1.5 px-2 rounded-xl text-xs transition-all flex items-center justify-center cursor-pointer ${
                                    fontSize === 'normal'
                                        ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm font-bold'
                                        : 'text-slate-600 dark:text-slate-400 font-medium'
                                }`}
                            >
                                A (100%)
                            </button>
                            <button
                                type="button"
                                onClick={() => handleFontSize('medium')}
                                className={`py-1.5 px-2 rounded-xl text-xs transition-all flex items-center justify-center cursor-pointer ${
                                    fontSize === 'medium'
                                        ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm font-bold'
                                        : 'text-slate-600 dark:text-slate-400 font-medium'
                                }`}
                            >
                                A+ (115%)
                            </button>
                            <button
                                type="button"
                                onClick={() => handleFontSize('large')}
                                className={`py-1.5 px-2 rounded-xl text-xs transition-all flex items-center justify-center cursor-pointer ${
                                    fontSize === 'large'
                                        ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm font-bold'
                                        : 'text-slate-600 dark:text-slate-400 font-medium'
                                }`}
                            >
                                A++ (130%)
                            </button>
                        </div>
                    </div>

                    {/* High Contrast Toggle */}
                    <div className="mb-3">
                        <button
                            type="button"
                            onClick={toggleHighContrast}
                            className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                                highContrast
                                    ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold'
                                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-white/5 text-slate-700 dark:text-slate-300'
                            }`}
                        >
                            <span className="flex items-center gap-2 text-xs">
                                <span>🌓</span>
                                <span>Kontras Tinggi</span>
                            </span>
                            <span className="text-xs font-bold">{highContrast ? 'Aktif' : 'Mati'}</span>
                        </button>
                    </div>

                    {/* Dyslexia/Reading Friendly Toggle */}
                    <div className="mb-4">
                        <button
                            type="button"
                            onClick={toggleDyslexicFriendly}
                            className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                                dyslexicFriendly
                                    ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold'
                                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-white/5 text-slate-700 dark:text-slate-300'
                            }`}
                        >
                            <span className="flex items-center gap-2 text-xs">
                                <span>📖</span>
                                <span>Kenyamanan Membaca</span>
                            </span>
                            <span className="text-xs font-bold">{dyslexicFriendly ? 'Aktif' : 'Mati'}</span>
                        </button>
                    </div>

                    {/* Footer / Reset */}
                    <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex justify-between items-center text-xs">
                        <button
                            type="button"
                            onClick={resetSettings}
                            className="text-slate-500 hover:text-red-500 transition-colors font-medium cursor-pointer"
                        >
                            🔄 Reset Standar
                        </button>
                        <span className="text-[10px] text-slate-400">Politeknik Krakatau</span>
                    </div>
                </div>
            )}

            {/* Floating Accessibility Trigger Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-12 h-12 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/20 shadow-xl flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 group cursor-pointer ${
                    isOpen ? 'ring-4 ring-blue-500/20 bg-blue-600 text-white' : ''
                }`}
                aria-label="Buka Opsi Aksesibilitas"
            >
                <span className="text-xl group-hover:scale-110 transition-transform">♿</span>
            </button>
        </div>
    );
}
