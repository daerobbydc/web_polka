/**
 * Mobile Menu Module
 * Handles mobile navigation menu toggle and interactions
 */

export function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');

    if (!mobileMenuBtn || !mobileMenu) return;

    // Toggle menu
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    // Close button
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => {
            closeMenu();
        });
    }

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('open') &&
            !mobileMenu.contains(e.target) &&
            !mobileMenuBtn.contains(e.target)) {
            closeMenu();
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            closeMenu();
        }
    });

    // Handle mobile dropdowns
    initMobileDropdowns();

    // Close menu when clicking on links
    const menuLinks = mobileMenu.querySelectorAll('a:not(.mobile-dropdown-btn)');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    function toggleMenu() {
        const isOpen = mobileMenu.classList.contains('open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    function openMenu() {
        mobileMenuBtn.classList.add('active');
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
        createOverlay();
        trapFocus(mobileMenu);
    }

    function closeMenu() {
        mobileMenuBtn.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        removeOverlay();
    }

    function createOverlay() {
        // Don't create overlay - it blocks interaction
        // The mobile menu itself covers the screen
    }

    function removeOverlay() {
        // Remove any existing overlay
        const overlay = document.getElementById('mobileMenuOverlay');
        if (overlay) {
            overlay.remove();
        }
    }

    function trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
        );
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        if (firstFocusable) firstFocusable.focus();

        element.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab') return;
            if (e.shiftKey && document.activeElement === firstFocusable) {
                lastFocusable.focus();
                e.preventDefault();
            } else if (!e.shiftKey && document.activeElement === lastFocusable) {
                firstFocusable.focus();
                e.preventDefault();
            }
        });
    }
}

function initMobileDropdowns() {
    const dropdownBtns = document.querySelectorAll('.mobile-dropdown-btn');

    dropdownBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const dropdown = btn.nextElementSibling;
            const arrow = btn.querySelector('.dropdown-arrow');
            const isOpen = !dropdown.classList.contains('hidden');

            document.querySelectorAll('.mobile-dropdown').forEach(d => {
                if (d !== dropdown) {
                    d.classList.add('hidden');
                    d.previousElementSibling?.classList.remove('active');
                    d.previousElementSibling?.querySelector('.dropdown-arrow')?.classList.remove('rotate-180');
                }
            });

            if (isOpen) {
                dropdown.classList.add('hidden');
                btn.classList.remove('active');
                arrow?.classList.remove('rotate-180');
            } else {
                dropdown.classList.remove('hidden');
                btn.classList.add('active');
                arrow?.classList.add('rotate-180');

                dropdown.style.maxHeight = '0';
                dropdown.style.overflow = 'hidden';
                requestAnimationFrame(() => {
                    dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
                    dropdown.style.transition = 'max-height 0.3s ease';
                });

                setTimeout(() => {
                    dropdown.style.maxHeight = '';
                    dropdown.style.overflow = '';
                }, 300);
            }
        });
    });
}
