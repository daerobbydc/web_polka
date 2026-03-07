/**
 * Lazy Loading Module
 * Handles lazy loading of images and resources
 */

export function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    loadImage(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '50px 0px' });

        document.querySelectorAll('img[data-src]').forEach(img => {
            img.classList.add('img-loading');
            observer.observe(img);
        });
    } else {
        document.querySelectorAll('img[data-src]').forEach(loadImage);
    }
}

function loadImage(img) {
    const src = img.dataset.src;
    if (!src) return;
    img.addEventListener('load', () => img.classList.remove('img-loading'));
    img.addEventListener('error', () => img.classList.add('error'));
    img.src = src;
    img.removeAttribute('data-src');
}
