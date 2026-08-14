export class ToastManager {
    constructor() {
        this.container = document.createElement('div');
        this.container.className = 'toast-container';
        document.body.appendChild(this.container);
        
        const style = document.createElement('style');
        style.innerHTML = `
            .toast-container {
                position: fixed;
                bottom: var(--spacing-6);
                right: var(--spacing-6);
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: var(--spacing-2);
            }
            :root[dir="rtl"] .toast-container {
                right: auto;
                left: var(--spacing-6);
            }
            .toast {
                background: var(--surface-color);
                color: var(--text-primary);
                padding: var(--spacing-3) var(--spacing-4);
                border-radius: var(--radius-sm);
                box-shadow: var(--shadow-lg);
                border: 1px solid var(--border-color);
                display: flex;
                align-items: center;
                gap: var(--spacing-3);
                transform: translateY(100%);
                opacity: 0;
                transition: all var(--transition-normal);
            }
            .toast.show {
                transform: translateY(0);
                opacity: 1;
            }
        `;
        document.head.appendChild(style);
    }
    
    show(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `<span>${message}</span>`;
        this.container.appendChild(toast);
        
        // Trigger reflow
        toast.offsetHeight;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 250);
        }, 3000);
    }
}

export const toasts = new ToastManager();
