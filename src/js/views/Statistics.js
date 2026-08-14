import { t } from '../utils/i18n.js';
import { icons } from '../utils/icons.js';
import { BookManager } from '../services/BookManager.js';
import { getSessions } from '../services/storage.js';

export class StatisticsView {
    constructor() {
        this.books = BookManager.getAll();
        this.sessions = getSessions();
    }

    render() {
        const div = document.createElement('div');
        div.className = 'statistics flex';
        div.style.flexDirection = 'column';
        div.style.gap = 'var(--spacing-6)';

        const totalBooks = this.books.length;
        const totalPages = this.books.reduce((acc, b) => acc + (b.pagesRead || 0), 0);
        const totalMinutes = this.sessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
        
        // Category distribution
        const categories = {};
        this.books.forEach(b => {
            const cat = b.category || 'Other';
            categories[cat] = (categories[cat] || 0) + 1;
        });
        
        const sortedCategories = Object.entries(categories).sort((a, b) => b[1] - a[1]);
        const maxCatCount = sortedCategories.length > 0 ? sortedCategories[0][1] : 1;

        div.innerHTML = `
            <div class="grid grid-cols-3 gap-6">
                <div class="card flex" style="flex-direction: column; align-items: center; text-align: center;">
                    <div style="color: var(--accent-color); margin-bottom: var(--spacing-2);">${icons.book}</div>
                    <h2 style="font-size: 3rem; margin-bottom: var(--spacing-1);">${totalBooks}</h2>
                    <span class="text-muted">${t('totalBooks')}</span>
                </div>
                <div class="card flex" style="flex-direction: column; align-items: center; text-align: center;">
                    <div style="color: var(--accent-color); margin-bottom: var(--spacing-2);">${icons.bookOpen}</div>
                    <h2 style="font-size: 3rem; margin-bottom: var(--spacing-1);">${totalPages}</h2>
                    <span class="text-muted">${t('pagesRead')}</span>
                </div>
                <div class="card flex" style="flex-direction: column; align-items: center; text-align: center;">
                    <div style="color: var(--accent-color); margin-bottom: var(--spacing-2);">${icons.clock}</div>
                    <h2 style="font-size: 3rem; margin-bottom: var(--spacing-1);">${totalMinutes}</h2>
                    <span class="text-muted">${t('totalReadingTime')} (${t('minutes')})</span>
                </div>
            </div>

            <div class="card" style="margin-top: var(--spacing-4);">
                <h3 style="margin-bottom: var(--spacing-6); display: flex; align-items: center; gap: var(--spacing-2);">
                    ${icons.chart} ${t('booksByCategory')}
                </h3>
                <div class="flex" style="flex-direction: column; gap: var(--spacing-4);">
                    ${sortedCategories.length === 0 ? `<p class="text-muted">${t('noBooks')}</p>` : ''}
                    ${sortedCategories.map(([cat, count]) => `
                        <div class="flex items-center gap-4">
                            <span class="text-sm font-bold uppercase tracking-widest" style="width: 120px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${cat}</span>
                            <div style="flex: 1; height: 12px; background: var(--surface-hover); position: relative;">
                                <div style="position: absolute; top: 0; inline-size: ${(count / maxCatCount) * 100}%; inset-inline-start: 0; height: 100%; background: var(--accent-color);"></div>
                            </div>
                            <span class="text-sm font-bold" style="width: 30px; text-align: end;">${count}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        return div;
    }
}
