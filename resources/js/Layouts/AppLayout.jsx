import { useState, useEffect, useRef, useCallback } from 'react';
import { Head, usePage } from '@inertiajs/react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Chatbot from '../Components/Chatbot';
import SearchModal from '../Components/SearchModal';
import Toast from '../Components/Toast';
import AccessibilityWidget from '../Components/AccessibilityWidget';

export default function AppLayout({ title = '', children }) {
    const { url } = usePage();
    const [searchModalOpen, setSearchModalOpen] = useState(false);
    const [showScrollTop, setShowScrollTop] = useState(false);
    const revealObserverRef = useRef(null);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const initRevealAnimations = useCallback(() => {
        setTimeout(() => {
            const elements = document.querySelectorAll(
                '.reveal, .reveal-left, .reveal-right, .reveal-scale, [data-reveal]'
            );

            if (!elements.length) return;

            if (!('IntersectionObserver' in window)) {
                elements.forEach((el) => el.classList.add('active'));
                return;
            }

            if (revealObserverRef.current) {
                revealObserverRef.current.disconnect();
            }

            revealObserverRef.current = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('active');
                            revealObserverRef.current?.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.05, rootMargin: '0px 0px 50px 0px' }
            );

            elements.forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    el.classList.add('active');
                } else {
                    revealObserverRef.current?.observe(el);
                }
            });
        }, 0);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 400);
        };

        const handleGlobalKeydown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setSearchModalOpen(true);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('keydown', handleGlobalKeydown);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('keydown', handleGlobalKeydown);
            if (revealObserverRef.current) {
                revealObserverRef.current.disconnect();
            }
        };
    }, []);

    useEffect(() => {
        initRevealAnimations();
    }, [url, initRevealAnimations]);

    return (
        <div className="antialiased min-h-screen flex flex-col bg-[#f8fafc] dark:bg-slate-950 text-[#1e293b] dark:text-slate-100">
            <Head title={title} />

            {/* Toast Notifications */}
            <Toast />

            {/* Header / Navbar */}
            <Navbar onOpenSearch={() => setSearchModalOpen(true)} />

            {/* Main Content */}
            <main id="main-content" className="page-transition flex-grow">
                {children}
            </main>

            {/* Footer */}
            <Footer />

            {/* Search Modal Dialog */}
            <SearchModal show={searchModalOpen} onClose={() => setSearchModalOpen(false)} />

            {/* Polka AI Floating Chatbot */}
            <Chatbot />

            {/* WCAG 2.1 Accessibility Floating Widget */}
            <AccessibilityWidget />

            {/* Scroll to Top Button */}
            <button
                id="scrollToTop"
                className={showScrollTop ? 'show' : ''}
                onClick={scrollToTop}
                aria-label="Kembali ke atas"
                type="button"
            >
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
            </button>
        </div>
    );
}
