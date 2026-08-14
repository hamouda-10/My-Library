import { t } from '../utils/i18n.js';
import { icons } from '../utils/icons.js';
import { BookManager } from '../services/BookManager.js';
import { openBookForm } from '../components/BookForm.js';
import { confirmDialog } from '../components/Modals.js';
import { toasts } from '../components/Toasts.js';

export class LibraryView {
    constructor(reRenderApp) {
        this.books = BookManager.getAll();
        this.reRenderApp = reRenderApp;
    }

    render() {
        const div = document.createElement('div');
        div.className = 'library';
        
        div.innerHTML = `
            <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-6);">
                <div style="position: relative; width: 100%; max-width: 300px;">
                    <span style="position: absolute; top: 50%; transform: translateY(-50%); right: var(--spacing-3); color: var(--text-muted);">
                        ${icons.search}
                    </span>
                    <input type="text" id="library-search" class="input" placeholder="${t('searchPlaceholder')}" style="padding-inline-start: var(--spacing-10);">
                </div>
            </div>
            
            <div id="library-grid" class="grid grid-cols-4 gap-6"></div>
        `;
        
        this.grid = div.querySelector('#library-grid');
        this.searchInput = div.querySelector('#library-search');
        
        this.searchInput.addEventListener('input', (e) => this.renderGrid(e.target.value));
        
        this.renderGrid();
        return div;
    }
    
    renderGrid(query = '') {
        this.grid.innerHTML = '';
        this.books = BookManager.getAll();
        
        let filtered = this.books;
        if(query) {
            const q = query.toLowerCase();
            filtered = this.books.filter(b => b.title.toLowerCase().includes(q) || (b.author && b.author.toLowerCase().includes(q)));
        }
        
        if (filtered.length === 0) {
            this.grid.innerHTML = `<p class="text-muted" style="grid-column: 1 / -1; text-align: center; padding: var(--spacing-10);">${t('noBooks')}</p>`;
            return;
        }
        
        filtered.forEach(b => {
            const card = document.createElement('div');
            card.className = 'card flex';
            card.style.flexDirection = 'column';
            card.style.position = 'relative';
            
            const progress = b.pages > 0 ? (b.pagesRead / b.pages) * 100 : 0;
            
            card.innerHTML = `
                <div style="flex: 1;">
                    <h3 style="margin-bottom: var(--spacing-1); font-size: 1.125rem;">${b.title}</h3>
                    <p class="text-sm text-muted" style="margin-bottom: var(--spacing-4);">${b.author || '-'}</p>
                    
                    <div style="margin-bottom: var(--spacing-2); display: flex; justify-content: space-between; font-size: 0.75rem;">
                        <span class="text-muted">${b.pagesRead} / ${b.pages}</span>
                        <span class="text-muted">${Math.round(progress)}%</span>
                    </div>
                    <div style="background: var(--surface-hover); height: 6px; border-radius: var(--radius-full); overflow: hidden; margin-bottom: var(--spacing-4);">
                        <div style="background: var(--accent-color); height: 100%; width: ${progress}%;"></div>
                    </div>
                </div>
                
                <div class="flex gap-2" style="margin-top: auto; border-top: 1px solid var(--border-color); padding-top: var(--spacing-3);">
                    <button class="btn btn-outline" style="flex: 1; padding: var(--spacing-1);" id="edit-btn-${b.id}">
                        ${icons.edit}
                    </button>
                    <button class="btn btn-outline" style="flex: 1; padding: var(--spacing-1); color: var(--danger-color);" id="del-btn-${b.id}">
                        ${icons.trash}
                    </button>
                </div>
            `;
            
            card.querySelector(`#edit-btn-${b.id}`).addEventListener('click', () => {
                openBookForm(b, () => {
                    this.renderGrid(this.searchInput.value);
                    if(this.reRenderApp) this.reRenderApp();
                });
            });
            
            card.querySelector(`#del-btn-${b.id}`).addEventListener('click', () => {
                confirmDialog(t('deleteBook'), t('confirmDelete'), () => {
                    BookManager.remove(b.id);
                    toasts.show(t('bookDeleted'), 'success');
                    this.renderGrid(this.searchInput.value);
                    if(this.reRenderApp) this.reRenderApp();
                });
            });
            
            this.grid.appendChild(card);
        });
    }
}
