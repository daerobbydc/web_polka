import { useEffect, useRef, useState, useCallback } from 'react';

export default function CardCarousel({
    items = [],
    renderItem,
    itemClassName = 'w-[85%] sm:w-[48%] lg:w-[calc(25%-15px)]',
    autoPlayMs = 4500,
}) {
    const trackRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const scrollToIndex = useCallback(
        (idx) => {
            const track = trackRef.current;
            if (!track || items.length === 0) return;
            const targetIdx = ((idx % items.length) + items.length) % items.length;
            const child = track.children[targetIdx];
            if (child) {
                track.scrollTo({
                    left: child.offsetLeft - track.offsetLeft,
                    behavior: 'smooth',
                });
                setActiveIndex(targetIdx);
            }
        },
        [items.length]
    );

    const handleNext = useCallback(() => {
        const track = trackRef.current;
        if (!track || items.length <= 1) return;
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 10) {
            scrollToIndex(0);
        } else {
            scrollToIndex(activeIndex + 1);
        }
    }, [activeIndex, items.length, scrollToIndex]);

    const handlePrev = useCallback(() => {
        const track = trackRef.current;
        if (!track || items.length <= 1) return;
        if (track.scrollLeft <= 10) {
            scrollToIndex(items.length - 1);
        } else {
            scrollToIndex(activeIndex - 1);
        }
    }, [activeIndex, items.length, scrollToIndex]);

    useEffect(() => {
        if (!autoPlayMs || isPaused || items.length <= 1) return;
        if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
        const timer = window.setInterval(handleNext, autoPlayMs);
        return () => window.clearInterval(timer);
    }, [autoPlayMs, isPaused, items.length, handleNext]);

    const handleScroll = () => {
        const track = trackRef.current;
        if (!track || !track.children.length) return;
        let closest = 0;
        let minDiff = Infinity;
        Array.from(track.children).forEach((child, idx) => {
            const diff = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
            if (diff < minDiff) {
                minDiff = diff;
                closest = idx;
            }
        });
        setActiveIndex(closest);
    };

    if (!items || items.length === 0) return null;

    return (
        <div
            className="relative group/carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
        >
            {/* Scrollable Track */}
            <div
                ref={trackRef}
                onScroll={handleScroll}
                className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
                {items.map((item, idx) => (
                    <div key={item.id ?? idx} className={`shrink-0 snap-start ${itemClassName}`}>
                        {renderItem(item, idx)}
                    </div>
                ))}
            </div>

            {/* Prev / Next Controls */}
            {items.length > 1 && (
                <div className="mt-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1.5">
                        {items.map((item, idx) => (
                            <button
                                key={item.id ?? idx}
                                type="button"
                                onClick={() => scrollToIndex(idx)}
                                aria-label={`Slide ${idx + 1}`}
                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                    activeIndex === idx
                                        ? 'w-6 bg-[#061844] dark:bg-amber-400'
                                        : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                                }`}
                            />
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Sebelumnya"
                            className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#061844] dark:text-white hover:bg-[#061844] hover:text-white dark:hover:bg-blue-600 shadow-xs flex items-center justify-center transition-all cursor-pointer"
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Berikutnya"
                            className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#061844] dark:text-white hover:bg-[#061844] hover:text-white dark:hover:bg-blue-600 shadow-xs flex items-center justify-center transition-all cursor-pointer"
                        >
                            →
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
