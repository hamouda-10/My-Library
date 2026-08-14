import { t } from '../utils/i18n.js';
import { icons } from '../utils/icons.js';
import { BookManager } from '../services/BookManager.js';
import { getQuotes, saveQuotes } from '../services/storage.js';
import { showModal } from '../components/Modals.js';
import { toasts } from '../components/Toasts.js';

export class QuotesView {
    constructor() {
        this.quotes = getQuotes();
        this.books = BookManager.getAll();
    }

    render() {
        const div = document.createElement('div');
        div.className = 'quotes-view';
        div.style.padding = 'var(--spacing-6)';
        div.style.height = '100%';
        div.style.display = 'flex';
        div.style.flexDirection = 'column';
        div.style.gap = 'var(--spacing-6)';
        div.style.overflowY = 'auto';

        const header = document.createElement('div');
        header.className = 'flex items-center justify-between';
        header.innerHTML = `
            <h2>${t('quotesAndNotes')}</h2>
            <button class="btn btn-primary" id="btn-add-quote">${icons.quote} ${t('addQuote')}</button>
        `;
        div.appendChild(header);

        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-3 gap-6';
        
        if (this.quotes.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; margin-top: 50px; color: var(--text-muted);">
                <div style="transform: scale(2); margin-bottom: var(--spacing-4);">${icons.quote}</div>
                <p>${t('noQuotes')}</p>
            </div>`;
        } else {
            grid.innerHTML = this.quotes.map(q => {
                const book = this.books.find(b => b.id === q.bookId);
                return `
                    <div class="card flex" style="flex-direction: column; gap: var(--spacing-4); justify-content: space-between; border-inline-start: 4px solid var(--accent-color);">
                        <p style="font-style: italic; font-size: 1.1rem; line-height: 1.6;">"${q.text}"</p>
                        <div class="flex items-center justify-between" style="border-top: 1px solid var(--border-color); padding-top: var(--spacing-2);">
                            <span class="text-sm font-bold uppercase tracking-widest text-muted">${book ? book.title : '-'}</span>
                            <button class="btn btn-outline btn-delete-quote" data-id="${q.id}" style="padding: 4px; border: none; color: var(--danger-color);">${icons.trash}</button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        div.appendChild(grid);

        div.querySelector('#btn-add-quote').addEventListener('click', () => this.showAddQuoteModal(div));

        div.addEventListener('click', (e) => {
            const deleteBtn = e.target.closest('.btn-delete-quote');
            if (deleteBtn) {
                this.deleteQuote(deleteBtn.dataset.id, div);
            }
        });

        return div;
    }

    showAddQuoteModal(containerDiv) {
        if (this.books.length === 0) {
            toasts.show(t('noBooks'), 'danger');
            return;
        }

        const bookOptions = this.books.map(b => `<option value="${b.id}">${b.title}</option>`).join('');
        const content = `
            <div class="flex" style="flex-direction: column; gap: var(--spacing-4);">
                <div>
                    <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('title')}</label>
                    <select class="input" id="quote-book-select">${bookOptions}</select>
                </div>
                <div>
                    <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('quoteText')}</label>
                    <textarea class="input" id="quote-text-input" placeholder="..." required></textarea>
                </div>
            </div>
        `;

        showModal(t('addQuote'), content, [
            { label: t('cancel'), onClick: (close) => close() },
            { 
                label: t('saveQuote'), 
                primary: true, 
                onClick: (close) => {
                    const bookId = document.getElementById('quote-book-select').value;
                    const text = document.getElementById('quote-text-input').value.trim();
                    if (text) {
                        this.quotes.push({ id: Date.now().toString(), bookId, text });
                        saveQuotes(this.quotes);
                        
                        const parent = containerDiv.parentNode;
                        if(parent) {
                            containerDiv.replaceWith(this.render());
                        }
                        close();
                    }
                } 
            }
        ]);
    }

    deleteQuote(id, containerDiv) {
        this.quotes = this.quotes.filter(q => q.id !== id);
        saveQuotes(this.quotes);
        const parent = containerDiv.parentNode;
        if(parent) {
            containerDiv.replaceWith(this.render());
        }
    }
}
