import './bootstrap';

// ===== MODULE IMPORTS =====
import { initRevealAnimations } from './modules/animations';
import { initHeader } from './modules/header';
import { initMobileMenu } from './modules/mobile-menu';
import { initScrollToTop } from './modules/scroll';
import { initTooltips } from './modules/tooltips';
import { initLazyLoading } from './modules/lazy-loading';
import { initHeroMascot, initMobileMascot } from './modules/mascot';
import { Toast, Modal } from './modules/notifications';

// ===== INITIALIZE CORE MODULES =====
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    initHeader();
    initMobileMenu();
    initScrollToTop();
    initRevealAnimations();
    
    // UI elements
    initTooltips();
    initLazyLoading();

    // Specific features (optional/visual)
    if (window.location.pathname === '/' || window.location.pathname === '/home') {
        initHeroEffects();
    }

    console.log('🚀 Politeknik Krakatau - Frontend initialized');
});

// ===== HERO EFFECTS =====
function initHeroEffects() {
    // Hero mascot (large version in hero section - desktop only)
    initHeroMascot();

    // Mobile mascot (simple small version)
    initMobileMascot();
}

// ===== UTILITY FUNCTIONS =====

// Debounce function
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
export function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Format date
export function formatDate(date, options = {}) {
    if (!date) return '';
    const d = new Date(date);
    const defaultOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        ...options
    };
    return d.toLocaleDateString('id-ID', defaultOptions);
}

// Truncate text
export function truncateText(text, maxLength = 100) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
}

// Copy to clipboard
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        Toast.success('Berhasil disalin ke clipboard');
    } catch (err) {
        Toast.error('Gagal menyalin teks');
    }
}

// Export utilities for global access
window.Poltek = {
    Toast,
    Modal,
    debounce,
    throttle,
    formatDate,
    truncateText,
    copyToClipboard
};

