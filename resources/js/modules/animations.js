/**
 * Animations Module
 * Handles scroll reveal animations and other animation effects
 */

// Initialize reveal animations using Intersection Observer
export function initRevealAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Handle stagger children if parent has data-stagger
                if (entry.target.dataset.stagger) {
                    const children = entry.target.querySelectorAll('[data-stagger-item]');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('active');
                        }, index * (entry.target.dataset.stagger || 100));
                    });
                }

                // Unobserve if not set to repeat
                if (!entry.target.dataset.repeat) {
                    observer.unobserve(entry.target);
                }
            } else if (entry.target.dataset.repeat) {
                entry.target.classList.remove('active');
            }
        });
    }, observerOptions);

    // Observe all reveal elements
    const revealElements = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale, [data-reveal]'
    );

    revealElements.forEach(el => observer.observe(el));

    // Add reveal classes to sections automatically if they don't have animation classes
    const sections = document.querySelectorAll('section > .container, section > div[class*="max-w"]');
    sections.forEach(section => {
        if (!section.classList.contains('reveal') &&
            !section.classList.contains('reveal-left') &&
            !section.classList.contains('reveal-right') &&
            !section.classList.contains('reveal-scale') &&
            !section.closest('[data-no-reveal]')) {
            section.classList.add('reveal');
            observer.observe(section);
        }
    });
}

// Parallax effect for elements
export function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length === 0) return;

    const handleParallax = () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.parallax) || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    };

    // Use requestAnimationFrame for smooth performance
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleParallax();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// Text typing animation
export function typeWriter(element, text, speed = 50) {
    return new Promise((resolve) => {
        let i = 0;
        element.textContent = '';

        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }

        type();
    });
}

// Animate number counting up
export function animateNumber(element, start = 0, end, duration = 2000, suffix = '') {
    return new Promise((resolve) => {
        const range = end - start;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (range * easeOut));

            element.textContent = current.toLocaleString() + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                resolve();
            }
        }

        requestAnimationFrame(update);
    });
}

// Shake animation for error feedback
export function shake(element) {
    element.style.animation = 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both';

    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Add shake keyframes dynamically if not exists
if (!document.getElementById('shake-animation')) {
    const style = document.createElement('style');
    style.id = 'shake-animation';
    style.textContent = `
        @keyframes shake {
            10%, 90% { transform: translate3d(-1px, 0, 0); }
            20%, 80% { transform: translate3d(2px, 0, 0); }
            30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
            40%, 60% { transform: translate3d(4px, 0, 0); }
        }
    `;
    document.head.appendChild(style);
}

// Smooth scroll to element
export function scrollToElement(selector, offset = 80) {
    const element = document.querySelector(selector);
    if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
        });
    }
}

// Fade in element with optional callback
export function fadeIn(element, duration = 300, callback) {
    element.style.opacity = '0';
    element.style.display = 'block';

    const start = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);

        element.style.opacity = progress.toString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else if (callback) {
            callback();
        }
    }

    requestAnimationFrame(update);
}

// Fade out element with optional callback
export function fadeOut(element, duration = 300, callback) {
    const start = performance.now();
    const initialOpacity = parseFloat(getComputedStyle(element).opacity);

    function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);

        element.style.opacity = (initialOpacity * (1 - progress)).toString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.style.display = 'none';
            if (callback) callback();
        }
    }

    requestAnimationFrame(update);
}

// Stagger animation for multiple elements
export function stagger(elements, animationClass, delay = 100) {
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add(animationClass);
        }, index * delay);
    });
}

// Initialize 3D Statistics Cards with counter animation and tilt effect
export function init3DStats() {
    const statCards = document.querySelectorAll('.stat-3d-card');
    if (statCards.length === 0) return;

    // Counter animation with Intersection Observer
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target.querySelector('.counter-3d');
                if (counter && !counter.classList.contains('counted')) {
                    const target = parseInt(counter.dataset.target) || 0;
                    const suffix = counter.dataset.suffix || '';
                    animateNumber(counter, 0, target, 2000, suffix);
                    counter.classList.add('counted');
                }
            }
        });
    }, observerOptions);

    statCards.forEach(card => counterObserver.observe(card));

    // 3D Tilt effect on mouse move
    statCards.forEach(card => {
        const inner = card.querySelector('.stat-3d-inner');
        if (!inner) return;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// Initialize floating 3D shapes
export function initFloatingShapes() {
    const shapes = document.querySelectorAll('.floating-shape');
    if (shapes.length === 0) return;

    let ticking = false;
    
    const handleScroll = () => {
        const scrolled = window.pageYOffset;
        
        shapes.forEach((shape, index) => {
            const speed = 0.1 + (index * 0.05);
            const yPos = scrolled * speed;
            const rotation = scrolled * 0.1;
            shape.style.transform = `translateY(${yPos}px) rotate(${rotation}deg)`;
        });
        
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(handleScroll);
            ticking = true;
        }
    }, { passive: true });
}
