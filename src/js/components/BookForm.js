import { t } from '../utils/i18n.js';
import { showModal } from './Modals.js';
import { BookManager } from '../services/BookManager.js';
import { toasts } from './Toasts.js';

export function openBookForm(book = null, onSave = null) {
    const isEdit = !!book;
    
    const content = `
        <form id="book-form" class="flex" style="flex-direction: column; gap: var(--spacing-6);">
            <!-- Basic Info Section -->
            <div style="border-bottom: 1px solid var(--border-color); padding-bottom: var(--spacing-6);">
                <div class="grid grid-cols-2 gap-4">
                    <div style="grid-column: 1 / -1;">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('title')} *</label>
                        <input type="text" class="input" id="book-title" placeholder="e.g. Dune, 1984..." required value="${book?.title || ''}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('author')}</label>
                        <input type="text" class="input" id="book-author" placeholder="e.g. Frank Herbert" value="${book?.author || ''}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('category')}</label>
                        <input type="text" class="input" id="book-category" placeholder="e.g. Sci-Fi, Productivity" value="${book?.category || ''}">
                    </div>
                </div>
            </div>
            
            <!-- Details Section -->
            <div style="border-bottom: 1px solid var(--border-color); padding-bottom: var(--spacing-6);">
                <div class="grid grid-cols-2 gap-4">
                    <div style="grid-column: 1 / -1;">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('coverImage')}</label>
                        <input type="url" class="input" id="book-cover" placeholder="https://example.com/cover.jpg" value="${book?.cover || ''}">
                    </div>
                    <div style="grid-column: 1 / -1;">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('description')}</label>
                        <textarea class="input" id="book-description" placeholder="Short synopsis...">${book?.description || ''}</textarea>
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('publicationYear')}</label>
                        <input type="number" class="input" id="book-year" placeholder="2024" value="${book?.year || ''}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('languageBook')}</label>
                        <input type="text" class="input" id="book-language" placeholder="English, Arabic..." value="${book?.language || ''}">
                    </div>
                </div>
            </div>
            
            <!-- Progress Section -->
            <div>
                <div class="grid grid-cols-2 gap-4">
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('status')}</label>
                        <select class="input" id="book-status">
                            <option value="wantToRead" ${book?.status === 'wantToRead' ? 'selected' : ''}>${t('wantToRead')}</option>
                            <option value="reading" ${book?.status === 'reading' ? 'selected' : ''}>${t('currentlyReading')}</option>
                            <option value="completed" ${book?.status === 'completed' ? 'selected' : ''}>${t('completed')}</option>
                        </select>
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('ratingLabel')}</label>
                        <input type="number" class="input" id="book-rating" min="0" max="5" step="0.5" placeholder="0-5" value="${book?.rating || ''}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('pages')} *</label>
                        <input type="number" class="input" id="book-pages" min="1" placeholder="300" required value="${book?.pages || ''}">
                    </div>
                    <div class="col-span-mobile-full">
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('pagesRead')}</label>
                        <input type="number" class="input" id="book-pages-read" min="0" placeholder="0" value="${book?.pagesRead || '0'}">
                    </div>
                </div>
            </div>
        </form>
    `;
    
    let modalRef;
    
    const handleSave = (close) => {
        const title = document.getElementById('book-title').value.trim();
        const author = document.getElementById('book-author').value.trim();
        const category = document.getElementById('book-category').value.trim();
        const cover = document.getElementById('book-cover').value.trim();
        const description = document.getElementById('book-description').value.trim();
        const year = document.getElementById('book-year').value.trim();
        const language = document.getElementById('book-language').value.trim();
        const rating = document.getElementById('book-rating').value.trim();
        const pages = parseInt(document.getElementById('book-pages').value, 10);
        const pagesRead = parseInt(document.getElementById('book-pages-read').value, 10) || 0;
        const status = document.getElementById('book-status').value;
        
        if(!title || !pages) {
            toasts.show(t('requiredFields'), 'warning');
            return;
        }
        
        if(pagesRead > pages) {
            toasts.show(t('pagesReadValidation'), 'warning');
            return;
        }
        
        const data = { 
            title, author, category, cover, description, year, language, 
            rating: rating ? parseFloat(rating) : null,
            pages, pagesRead, status 
        };
        
        if(isEdit) {
            BookManager.update(book.id, data);
            toasts.show(t('bookUpdated'), 'success');
        } else {
            BookManager.add(data);
            toasts.show(t('bookAdded'), 'success');
        }
        
        if(onSave) onSave();
        close();
    };

    modalRef = showModal(isEdit ? t('editBook') : t('addBook'), content, [
        { label: t('cancel'), onClick: (close) => close() },
        { label: t('save'), primary: true, onClick: handleSave }
    ]);
}
