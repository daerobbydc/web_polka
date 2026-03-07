/**
 * Tooltips Module
 * Handles tooltip positioning and interactions
 */

export function initTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(trigger => {
        if (trigger.classList.contains('tooltip')) return;

        let tooltip = null;
        let showTimeout, hideTimeout;

        const show = () => {
            clearTimeout(hideTimeout);
            showTimeout = setTimeout(() => {
                tooltip = createTooltip(trigger);
                positionTooltip(trigger, tooltip);
                requestAnimationFrame(() => {
                    tooltip.style.opacity = '1';
                    tooltip.style.transform = 'translateY(0)';
                });
            }, 200);
        };

        const hide = () => {
            clearTimeout(showTimeout);
            if (tooltip) {
                tooltip.style.opacity = '0';
                tooltip.style.transform = 'translateY(4px)';
                hideTimeout = setTimeout(() => { tooltip?.remove(); tooltip = null; }, 200);
            }
        };

        trigger.addEventListener('mouseenter', show);
        trigger.addEventListener('mouseleave', hide);
        trigger.addEventListener('focus', show);
        trigger.addEventListener('blur', hide);
    });
}

function createTooltip(trigger) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip-popup';
    tooltip.textContent = trigger.dataset.tooltip;
    tooltip.style.cssText = `
        position: absolute; z-index: 9999; padding: 0.5rem 0.75rem;
        background: #1e293b; color: white; font-size: 0.875rem;
        border-radius: 0.5rem; white-space: nowrap; pointer-events: none;
        opacity: 0; transform: translateY(4px); transition: all 0.2s ease;
    `;
    document.body.appendChild(tooltip);
    return tooltip;
}

function positionTooltip(trigger, tooltip) {
    const rect = trigger.getBoundingClientRect();
    const tRect = tooltip.getBoundingClientRect();
    let top = rect.top - tRect.height - 8;
    let left = rect.left + (rect.width - tRect.width) / 2;

    if (left < 8) left = 8;
    if (left + tRect.width > window.innerWidth - 8) left = window.innerWidth - tRect.width - 8;
    if (top < 8) top = rect.bottom + 8;

    tooltip.style.top = `${top + window.scrollY}px`;
    tooltip.style.left = `${left}px`;
}
