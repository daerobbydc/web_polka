/**
 * Notifications Module
 * Handles toast notifications and modals
 */

export class Toast {
    static container = null;
    static init() {
        if (!Toast.container) {
            Toast.container = document.createElement('div');
            Toast.container.className = 'toast-container';
            document.body.appendChild(Toast.container);
        }
    }
    static show(message, type = 'info', duration = 3000) {
        Toast.init();
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            ${getIcon(type)}
            <span class="flex-1">${message}</span>
            <button class="toast-close ml-2 p-1 hover:bg-gray-100 rounded">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        `;
        Toast.container.appendChild(toast);
        toast.querySelector('.toast-close').addEventListener('click', () => Toast.hide(toast));
        if (duration > 0) setTimeout(() => Toast.hide(toast), duration);
        return toast;
    }
    static hide(toast) {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
    }
    static success(msg, d) { return Toast.show(msg, 'success', d); }
    static error(msg, d) { return Toast.show(msg, 'error', d); }
    static warning(msg, d) { return Toast.show(msg, 'warning', d); }
    static info(msg, d) { return Toast.show(msg, 'info', d); }
}

export class Modal {
    static activeModal = null;
    static create(options = {}) {
        const { title = '', content = '', footer = '', closable = true } = options;
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `
            <div class="modal max-w-lg">
                ${title ? `
                    <div class="modal-header">
                        <h3 class="text-lg font-semibold">${title}</h3>
                        ${closable ? `<button class="modal-close p-1 hover:bg-gray-100 rounded">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                        </button>` : ''}
                    </div>
                ` : ''}
                <div class="modal-body">${content}</div>
                ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
            </div>
        `;
        document.body.appendChild(overlay);
        if (closable) {
            overlay.addEventListener('click', (e) => { if (e.target === overlay) Modal.close(overlay); });
            overlay.querySelector('.modal-close')?.addEventListener('click', () => Modal.close(overlay));
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && Modal.activeModal === overlay) Modal.close(overlay);
            });
        }
        requestAnimationFrame(() => {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        Modal.activeModal = overlay;
        return overlay;
    }
    static close(modal) {
        if (!modal) modal = Modal.activeModal;
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            modal.remove();
            if (Modal.activeModal === modal) Modal.activeModal = null;
        }, 300);
    }
    static confirm(options = {}) {
        const { title = 'Konfirmasi', message = 'Apakah Anda yakin?', confirmText = 'Ya', cancelText = 'Batal', onConfirm, onCancel } = options;
        return new Promise((resolve) => {
            const modal = Modal.create({
                title, content: message,
                footer: `<button class="btn btn-ghost modal-cancel">${cancelText}</button><button class="btn btn-primary modal-confirm">${confirmText}</button>`
            });
            modal.querySelector('.modal-cancel').addEventListener('click', () => { Modal.close(modal); onCancel?.(); resolve(false); });
            modal.querySelector('.modal-confirm').addEventListener('click', () => { Modal.close(modal); onConfirm?.(); resolve(true); });
        });
    }
}

function getIcon(type) {
    const icons = {
        success: `<svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
        error: `<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
        warning: `<svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
        info: `<svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
    };
    return icons[type] || icons.info;
}
