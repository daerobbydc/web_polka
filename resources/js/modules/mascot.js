import { animate } from 'animejs';

/**
 * Mascot Module
 * Interactive mascot character that follows mouse movement using Anime.js
 */

// Mascot Module - Pure CSS/JS animations without external library dependency
// Using native Web Animations API for better performance

// Initialize mascot character
export function initMascot() {
    const mascot = document.getElementById('mascotCharacter');
    if (!mascot) return;

    const eyes = {
        left: mascot.querySelector('.mascot-eye-left'),
        right: mascot.querySelector('.mascot-eye-right'),
        leftPupil: mascot.querySelector('.mascot-pupil-left'),
        rightPupil: mascot.querySelector('.mascot-pupil-right')
    };

    const body = mascot.querySelector('.mascot-body');
    const arms = {
        left: mascot.querySelector('.mascot-arm-left'),
        right: mascot.querySelector('.mascot-arm-right')
    };

    let mouseX = 0;
    let mouseY = 0;
    let mascotX = 0;
    let mascotY = 0;
    let isIdle = true;

    // Get mascot position
    const updateMascotPosition = () => {
        const rect = mascot.getBoundingClientRect();
        mascotX = rect.left + rect.width / 2;
        mascotY = rect.top + rect.height / 2;
    };

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isIdle = false;
        
        // Reset idle timer
        clearTimeout(idleTimeout);
        idleTimeout = setTimeout(() => {
            isIdle = true;
            startIdleAnimation();
        }, 3000);
    });

    let idleTimeout;

    // Eye tracking
    const trackEyes = () => {
        if (!eyes.left || !eyes.right || !eyes.leftPupil || !eyes.rightPupil) return;

        const angle = Math.atan2(mouseY - mascotY, mouseX - mascotX);
        const distance = Math.min(5, Math.hypot(mouseX - mascotX, mouseY - mascotY) / 20);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        // Smooth pupil movement
        eyes.leftPupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
        eyes.rightPupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };

    // Body rotation based on mouse position
    const rotateBody = () => {
        if (!body) return;

        const rect = mascot.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const deltaX = mouseX - centerX;
        const deltaY = mouseY - centerY;

        // Calculate rotation (limited range)
        const rotateY = Math.max(-15, Math.min(15, deltaX / 20));
        const rotateX = Math.max(-10, Math.min(10, -deltaY / 20));

        body.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    };

    // Arm waving animation
    const waveArms = () => {
        if (!arms.left || !arms.right) return;

        // Left arm follows mouse
        const leftAngle = Math.max(-30, Math.min(30, (mouseX - mascotX) / 10));
        arms.left.style.transform = `rotate(${leftAngle}deg)`;

        // Right arm follows mouse with offset
        const rightAngle = Math.max(-30, Math.min(30, (mouseX - mascotX) / 10)) * -0.5;
        arms.right.style.transform = `rotate(${rightAngle}deg)`;
    };

    // Blink animation
    const blink = () => {
        if (!eyes.left || !eyes.right) return;

        eyes.left.style.transform = 'scaleY(0.1)';
        eyes.right.style.transform = 'scaleY(0.1)';

        setTimeout(() => {
            eyes.left.style.transform = 'scaleY(1)';
            eyes.right.style.transform = 'scaleY(1)';
        }, 100);

        // Random blink interval
        setTimeout(blink, Math.random() * 3000 + 2000);
    };

    // Idle animation
    let idleFrame = null;
    const startIdleAnimation = () => {
        if (!isIdle || !mascot) return;

        let startTime = null;
        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;

            // Floating animation
            const y = Math.sin(elapsed / 1000) * 5;
            mascot.style.transform = `translateY(${y}px)`;

            // Breathing animation
            if (body) {
                const scale = 1 + Math.sin(elapsed / 1000) * 0.02;
                body.style.transform = `scale(${scale})`;
            }

            if (isIdle) {
                idleFrame = requestAnimationFrame(animate);
            }
        };

        idleFrame = requestAnimationFrame(animate);
    };

    // Click interaction - jump animation
    mascot.addEventListener('click', () => {
        // Stop idle animation
        if (idleFrame) {
            cancelAnimationFrame(idleFrame);
        }
        isIdle = false;

        // Jump animation using CSS transitions
        mascot.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        mascot.style.transform = 'translateY(-30px) scale(1.1)';

        // Happy eyes
        if (eyes.left && eyes.right) {
            eyes.left.style.transition = 'transform 0.4s ease-out';
            eyes.right.style.transition = 'transform 0.4s ease-out';
            eyes.left.style.transform = 'scale(1.2)';
            eyes.right.style.transform = 'scale(1.2)';
        }

        // Wave arms
        if (arms.left && arms.right) {
            arms.left.style.transition = 'transform 0.8s ease-in-out';
            arms.right.style.transition = 'transform 0.8s ease-in-out';
            
            let waveCount = 0;
            const wave = () => {
                if (waveCount < 3) {
                    arms.left.style.transform = waveCount % 2 === 0 ? 'rotate(-20deg)' : 'rotate(20deg)';
                    arms.right.style.transform = waveCount % 2 === 0 ? 'rotate(20deg)' : 'rotate(-20deg)';
                    waveCount++;
                    setTimeout(wave, 200);
                } else {
                    arms.left.style.transform = 'rotate(-20deg)';
                    arms.right.style.transform = 'rotate(20deg)';
                }
            };
            wave();
        }

        // Reset after animation
        setTimeout(() => {
            mascot.style.transform = 'translateY(0) scale(1)';
            if (eyes.left && eyes.right) {
                eyes.left.style.transform = 'scale(1)';
                eyes.right.style.transform = 'scale(1)';
            }
            
            setTimeout(() => {
                isIdle = true;
                startIdleAnimation();
            }, 1000);
        }, 600);
    });

    // Scroll reaction
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const scrollDelta = currentScrollY - lastScrollY;

        if (body) {
            const rotateX = Math.max(-20, Math.min(20, scrollDelta * 2));
            body.style.transition = 'transform 0.3s ease-out';
            body.style.transform = `rotateX(${rotateX}deg)`;

            setTimeout(() => {
                body.style.transition = 'transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                body.style.transform = 'rotateX(0deg)';
            }, 300);
        }

        lastScrollY = currentScrollY;
    }, { passive: true });

    // Animation loop
    const animate = () => {
        updateMascotPosition();
        trackEyes();
        rotateBody();
        waveArms();
        requestAnimationFrame(animate);
    };

    // Start animations
    updateMascotPosition();
    animate();
    blink();
    startIdleAnimation();

    // Update position on resize
    window.addEventListener('resize', updateMascotPosition);
}

// Initialize Mobile Mascot (Simple small version)
export function initMobileMascot() {
    const mobileMascot = document.getElementById('mobileMascot');
    if (!mobileMascot) return;

    const eyes = {
        left: mobileMascot.querySelector('.mobile-mascot-eye-left'),
        right: mobileMascot.querySelector('.mobile-mascot-eye-right'),
        leftPupil: mobileMascot.querySelector('.mobile-mascot-eye-left .mobile-mascot-pupil'),
        rightPupil: mobileMascot.querySelector('.mobile-mascot-eye-right .mobile-mascot-pupil')
    };

    let mouseX = 0;
    let mouseY = 0;
    let mascotX = 0;
    let mascotY = 0;

    // Get mascot position
    const updateMascotPosition = () => {
        const rect = mobileMascot.getBoundingClientRect();
        mascotX = rect.left + rect.width / 2;
        mascotY = rect.top + rect.height / 2;
    };

    // Track touch/mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    document.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
        }
    }, { passive: true });

    // Eye tracking
    const trackEyes = () => {
        if (!eyes.leftPupil || !eyes.rightPupil) return;

        const angle = Math.atan2(mouseY - mascotY, mouseX - mascotX);
        const distance = Math.min(3, Math.hypot(mouseX - mascotX, mouseY - mascotY) / 20);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        eyes.leftPupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
        eyes.rightPupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };

    // Blink animation
    const blink = () => {
        if (!eyes.left || !eyes.right) return;

        eyes.left.style.transform = 'scaleY(0.1)';
        eyes.right.style.transform = 'scaleY(0.1)';

        setTimeout(() => {
            eyes.left.style.transform = 'scaleY(1)';
            eyes.right.style.transform = 'scaleY(1)';
        }, 150);

        setTimeout(blink, Math.random() * 4000 + 3000);
    };

    // Tap interaction
    mobileMascot.addEventListener('click', () => {
        mobileMascot.style.transform = 'translateY(-15px) scale(1.1)';
        mobileMascot.style.transition = 'transform 0.3s ease-out';

        setTimeout(() => {
            mobileMascot.style.transform = 'translateY(0) scale(1)';
        }, 300);
    });

    // Animation loop
    const animate = () => {
        updateMascotPosition();
        trackEyes();
        requestAnimationFrame(animate);
    };

    // Start animations
    updateMascotPosition();
    animate();
    blink();

    window.addEventListener('resize', updateMascotPosition);
}

// Initialize Hero Mascot (Large version in hero section)
export function initHeroMascot() {
    const heroMascot = document.getElementById('heroMascot');
    if (!heroMascot) return;

    const eyes = {
        left: heroMascot.querySelector('.hero-mascot-eye-left'),
        right: heroMascot.querySelector('.hero-mascot-eye-right'),
        leftPupil: heroMascot.querySelector('.hero-mascot-pupil-left'),
        rightPupil: heroMascot.querySelector('.hero-mascot-pupil-right')
    };

    const body = heroMascot.querySelector('.hero-mascot-body');
    const head = heroMascot.querySelector('.hero-mascot-head');

    let mouseX = 0;
    let mouseY = 0;
    let mascotX = 0;
    let mascotY = 0;

    // Get mascot position
    const updateMascotPosition = () => {
        const rect = heroMascot.getBoundingClientRect();
        mascotX = rect.left + rect.width / 2;
        mascotY = rect.top + rect.height / 2;
    };

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Eye tracking
    const trackEyes = () => {
        if (!eyes.leftPupil || !eyes.rightPupil) return;

        const angle = Math.atan2(mouseY - mascotY, mouseX - mascotX);
        const distance = Math.min(8, Math.hypot(mouseX - mascotX, mouseY - mascotY) / 15);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        eyes.leftPupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
        eyes.rightPupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    };

    // Body rotation based on mouse position
    const rotateBody = () => {
        if (!body) return;

        const deltaX = mouseX - mascotX;
        const deltaY = mouseY - mascotY;

        const rotateY = Math.max(-20, Math.min(20, deltaX / 15));
        const rotateX = Math.max(-15, Math.min(15, -deltaY / 15));

        body.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    };

    // Blink animation
    const blink = () => {
        if (!eyes.left || !eyes.right) return;

        eyes.left.style.transform = 'scaleY(0.1)';
        eyes.right.style.transform = 'scaleY(0.1)';

        setTimeout(() => {
            eyes.left.style.transform = 'scaleY(1)';
            eyes.right.style.transform = 'scaleY(1)';
        }, 150);

        setTimeout(blink, Math.random() * 4000 + 3000);
    };

    // Click interaction
    heroMascot.addEventListener('click', () => {
        // Jump animation
        body.style.animation = 'none';
        heroMascot.style.transform = 'translateY(-40px) scale(1.05)';
        heroMascot.style.transition = 'transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';

        // Happy expression
        if (eyes.left && eyes.right) {
            eyes.left.style.transform = 'scale(1.3)';
            eyes.right.style.transform = 'scale(1.3)';
            eyes.left.style.transition = 'transform 0.3s ease-out';
            eyes.right.style.transition = 'transform 0.3s ease-out';
        }

        // Reset
        setTimeout(() => {
            heroMascot.style.transform = 'translateY(0) scale(1)';
            if (eyes.left && eyes.right) {
                eyes.left.style.transform = 'scale(1)';
                eyes.right.style.transform = 'scale(1)';
            }
            setTimeout(() => {
                body.style.animation = 'heroMascotFloat 4s ease-in-out infinite';
            }, 500);
        }, 500);
    });

    // Animation loop
    const animate = () => {
        updateMascotPosition();
        trackEyes();
        rotateBody();
        requestAnimationFrame(animate);
    };

    // Start animations
    updateMascotPosition();
    animate();
    blink();

    // Update position on resize
    window.addEventListener('resize', updateMascotPosition);
}

// Show greeting message from mascot
export function showMascotGreeting(message = 'Halo! Selamat datang di Politeknik Krakatau! 👋') {
    const speechBubble = document.getElementById('mascotSpeech');
    if (!speechBubble) return;

    const text = speechBubble.querySelector('.mascot-speech-text');
    if (text) text.textContent = message;

    // Show bubble
    animate(speechBubble, {
        opacity: [0, 1],
        translateY: [10, 0],
        scale: [0.8, 1],
        duration: 400,
        easing: 'easeOutElastic(1, .5)'
    });

    // Hide after delay
    setTimeout(() => {
        animate(speechBubble, {
            opacity: 0,
            translateY: -10,
            scale: 0.8,
            duration: 300,
            easing: 'easeInQuad'
        });
    }, 4000);
}
