import { t } from '../utils/i18n.js';

export function showModal(title, content, actions = []) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    const style = document.createElement('style');
    if(!document.getElementById('modal-styles')) {
        style.id = 'modal-styles';
        style.innerHTML = `
            .modal-overlay {
                position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
                background: rgba(0,0,0,0.85); z-index: 1000;
                backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
                display: flex; align-items: center; justify-content: center;
                opacity: 0; transition: opacity var(--transition-fast);
            }
            .modal-overlay.show { opacity: 1; }
            .modal-content {
                background: var(--surface-color); border: 1px solid var(--border-color);
                border-radius: var(--radius-lg); padding: var(--spacing-8);
                width: 90%; max-width: 750px; max-height: 90vh; overflow-y: auto;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                transform: scale(0.95); transition: transform var(--transition-fast);
            }
            .modal-overlay.show .modal-content { transform: scale(1); }
            .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-4); }
            .modal-body { margin-bottom: var(--spacing-6); }
            .modal-actions { display: flex; justify-content: flex-end; gap: var(--spacing-3); }
        `;
        document.head.appendChild(style);
    }
    
    let actionsHtml = actions.map((a, i) => 
        `<button class="btn ${a.primary ? 'btn-primary' : 'btn-outline'}" id="modal-btn-${i}">${a.label}</button>`
    ).join('');
    
    overlay.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="btn-icon" id="modal-close">&times;</button>
            </div>
            <div class="modal-body">${content}</div>
            <div class="modal-actions">${actionsHtml}</div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    overlay.offsetHeight; // reflow
    overlay.classList.add('show');
    
    const closeModal = () => {
        overlay.classList.remove('show');
        setTimeout(() => overlay.remove(), 150);
    };
    
    overlay.querySelector('#modal-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if(e.target === overlay) closeModal(); });
    
    actions.forEach((a, i) => {
        overlay.querySelector(`#modal-btn-${i}`).addEventListener('click', () => {
            if(a.onClick) a.onClick(closeModal);
            else closeModal();
        });
    });
    
    return { container: overlay, close: closeModal };
}

export function confirmDialog(title, message, onConfirm) {
    showModal(title, `<p>${message}</p>`, [
        { label: t('cancel'), onClick: (close) => close() },
        { label: t('confirm'), primary: true, onClick: (close) => { onConfirm(); close(); } }
    ]);
}
