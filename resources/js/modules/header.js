/**
 * Header Module
 * Handles header scroll effects and behavior
 */

export function initHeader() {
    const header = document.getElementById('mainHeader');
    const headerSpacer = document.querySelector('.header-spacer');

    if (!header) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateHeader() {
        const currentScrollY = window.scrollY;

        // Add/remove scrolled class
        if (currentScrollY > 50) {
            header.classList.add('header-scrolled');
            header.classList.remove('header-transparent');

            // Adjust spacer height on desktop
            if (headerSpacer && window.innerWidth >= 1024) {
                headerSpacer.style.height = '66px';
            }
        } else {
            header.classList.remove('header-scrolled');
            header.classList.add('header-transparent');

            // Reset spacer height
            if (headerSpacer) {
                if (window.innerWidth >= 1024) {
                    headerSpacer.style.height = '76px';
                } else {
                    headerSpacer.style.height = '66px';
                }
            }
        }

        // Hide/show header on scroll direction (optional)
        if (header.dataset.hideOnScroll === 'true') {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    // Initial check
    updateHeader();

    // Scroll listener with throttling
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }, { passive: true });

    // Handle resize
    window.addEventListener('resize', () => {
        if (headerSpacer) {
            if (window.innerWidth >= 1024) {
                headerSpacer.style.height = window.scrollY > 50 ? '66px' : '76px';
            } else {
                headerSpacer.style.height = '66px';
            }
        }
    });

    // Handle navigation links smooth scroll
    initSmoothScroll(header);
}

// Smooth scroll for anchor links
function initSmoothScroll(header) {
    const navLinks = header.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();

                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;

                window.scrollTo({
                    top: targetPosition - headerHeight - 20,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobileMenu');
                const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                if (mobileMenu?.classList.contains('open')) {
                    mobileMenu.classList.remove('open');
                    mobileMenuBtn?.classList.remove('active');
                }
            }
        });
    });
}
