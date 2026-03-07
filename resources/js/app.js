import './bootstrap';

// ===== MODULE IMPORTS =====
import { initRevealAnimations } from './modules/animations';
import { initHeader } from './modules/header';
import { initMobileMenu } from './modules/mobile-menu';
import { initScrollToTop } from './modules/scroll';
import { initForms } from './modules/forms';
import { initTooltips } from './modules/tooltips';
import { initLazyLoading } from './modules/lazy-loading';
import { initHeroMascot, initMobileMascot } from './modules/mascot';
import { Toast, Modal } from './modules/notifications';

// ===== INITIALIZE ALL MODULES =====
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    initHeader();
    initMobileMenu();
    initScrollToTop();
    initRevealAnimations();

    // Forms and interactions
    initForms();
    initTooltips();

    // Performance optimizations
    initLazyLoading();

    // Initialize page-specific functionality
    initPageSpecific();

    console.log('🚀 Politeknik Krakatau - Frontend initialized');
});

// ===== PAGE SPECIFIC INITIALIZATIONS =====
function initPageSpecific() {
    const path = window.location.pathname;

    // Home page specific
    if (path === '/' || path === '/home') {
        initHomePage();
    }

    // Contact page specific
    if (path.includes('/kontak') || path.includes('/contact')) {
        initContactPage();
    }

    // News page specific
    if (path.includes('/news') || path.includes('/berita')) {
        initNewsPage();
    }
}

// ===== HOME PAGE FEATURES =====
function initHomePage() {
    // Hero mascot (large version in hero section - desktop only)
    initHeroMascot();

    // Mobile mascot (simple small version)
    initMobileMascot();

    // Partner logo carousel
    initPartnerCarousel();

    // News card hover effects
    initNewsCardEffects();
}

// Counter animation function
function animateCounter(element) {
    const target = parseInt(element.dataset.counter);
    const suffix = element.dataset.suffix || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString() + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString() + suffix;
        }
    };

    requestAnimationFrame(updateCounter);
}

// Partner carousel
function initPartnerCarousel() {
    const carousel = document.querySelector('.partner-carousel');
    if (!carousel) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    carousel.addEventListener('mousedown', (e) => {
        isDown = true;
        carousel.classList.add('active');
        startX = e.pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
    });

    carousel.addEventListener('mouseleave', () => {
        isDown = false;
        carousel.classList.remove('active');
    });

    carousel.addEventListener('mouseup', () => {
        isDown = false;
        carousel.classList.remove('active');
    });

    carousel.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - carousel.offsetLeft;
        const walk = (x - startX) * 2;
        carousel.scrollLeft = scrollLeft - walk;
    });
}

// News card effects
function initNewsCardEffects() {
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ===== CONTACT PAGE FEATURES =====
function initContactPage() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Map initialization placeholder
    const mapContainer = document.getElementById('map');
    if (mapContainer) {
        initMap(mapContainer);
    }
}

// Handle contact form submission
async function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Validate form
    if (!validateForm(form)) {
        return;
    }

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loader loader-sm"></span> Mengirim...';

    try {
        const formData = new FormData(form);
        const response = await fetch(form.action, {
            method: 'POST',
            body: formData,
            headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                'X-Requested-With': 'XMLHttpRequest'
            }
        });

        const data = await response.json();

        if (response.ok) {
            Toast.success(data.message || 'Pesan berhasil dikirim!');
            form.reset();
        } else {
            throw new Error(data.message || 'Terjadi kesalahan');
        }
    } catch (error) {
        Toast.error(error.message || 'Gagal mengirim pesan. Silakan coba lagi.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }
}

// Form validation
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

    inputs.forEach(input => {
        const formGroup = input.closest('.form-group') || input.parentElement;
        const errorElement = formGroup.querySelector('.form-error');

        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            if (errorElement) {
                errorElement.textContent = 'Field ini wajib diisi';
                errorElement.style.display = 'flex';
            }
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
            isValid = false;
            input.classList.add('error');
            if (errorElement) {
                errorElement.textContent = 'Email tidak valid';
                errorElement.style.display = 'flex';
            }
        } else {
            input.classList.remove('error');
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        }
    });

    return isValid;
}

// Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Map initialization
function initMap(container) {
    // Placeholder for map initialization
    // Can be replaced with Google Maps, Leaflet, etc.
    container.innerHTML = `
        <div class="flex items-center justify-center h-full bg-slate-100 rounded-xl">
            <p class="text-slate-500">Peta lokasi akan ditampilkan di sini</p>
        </div>
    `;
}

// ===== NEWS PAGE FEATURES =====
function initNewsPage() {
    // Search functionality
    const searchInput = document.getElementById('newsSearch');
    if (searchInput) {
        let debounceTimer;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                filterNews(e.target.value);
            }, 300);
        });
    }

    // Category filters
    const categoryBtns = document.querySelectorAll('.category-filter');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterByCategory(btn.dataset.category);
        });
    });
}

// Filter news by search
function filterNews(query) {
    const newsCards = document.querySelectorAll('.news-item');
    const normalizedQuery = query.toLowerCase();

    newsCards.forEach(card => {
        const title = card.querySelector('.news-title')?.textContent.toLowerCase() || '';
        const excerpt = card.querySelector('.news-excerpt')?.textContent.toLowerCase() || '';

        if (title.includes(normalizedQuery) || excerpt.includes(normalizedQuery)) {
            card.style.display = '';
            card.style.animation = 'fadeIn 0.3s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
}

// Filter news by category
function filterByCategory(category) {
    const newsCards = document.querySelectorAll('.news-item');

    newsCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = '';
            card.style.animation = 'fadeIn 0.3s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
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
