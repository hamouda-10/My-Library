import { t } from '../utils/i18n.js';
import { icons } from '../utils/icons.js';
import { getBooks, getGoals, saveGoals } from '../services/storage.js';
import { showModal } from '../components/Modals.js';

export class DashboardView {
    constructor() {
        this.books = getBooks();
    }

    render() {
        const div = document.createElement('div');
        div.className = 'dashboard';
        
        const total = this.books.length;
        const completed = this.books.filter(b => b.status === 'completed').length;
        const reading = this.books.filter(b => b.status === 'reading').length;
        const totalPages = this.books.reduce((acc, b) => acc + (b.pages || 0), 0);
        const pagesRead = this.books.reduce((acc, b) => acc + (b.pagesRead || 0), 0);
        
        const goals = getGoals();
        const goalProgress = Math.min((completed / (goals.yearly || 1)) * 100, 100);

        div.innerHTML = `
            <h1 style="margin-bottom: var(--spacing-6);">${t('welcome')}</h1>
            
            <div class="grid grid-cols-4 gap-6" style="margin-bottom: var(--spacing-8);">
                <!-- Goal Widget -->
                <div class="card" style="grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: var(--spacing-4); align-items: center; justify-content: space-between; background: linear-gradient(45deg, var(--surface-color), rgba(191, 255, 0, 0.05)); border: 1px solid var(--accent-color);">
                    <div style="flex: 1; min-width: 250px;">
                        <h3 style="margin-bottom: var(--spacing-2); display: flex; align-items: center; gap: var(--spacing-2);">${icons.target} ${t('yearlyGoal')}</h3>
                        <p class="text-muted" style="margin-bottom: var(--spacing-4);">${completed} / ${goals.yearly} ${t('booksGoal')}</p>
                        <div style="width: 100%; max-width: 300px; height: 8px; background: var(--surface-hover); border-radius: var(--radius-full); overflow: hidden;">
                            <div style="height: 100%; width: ${goalProgress}%; background: var(--accent-color); transition: width 1s ease-in-out;"></div>
                        </div>
                    </div>
                    <button class="btn btn-outline" id="btn-edit-goal" style="white-space: nowrap;">${t('editGoal')}</button>
                </div>

                <div class="card">
                    <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-2);">
                        <h4 class="text-muted">${t('totalBooks')}</h4>
                        ${icons.library}
                    </div>
                    <h2>${total}</h2>
                </div>
                <div class="card">
                    <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-2);">
                        <h4 class="text-muted">${t('completed')}</h4>
                        ${icons.check}
                    </div>
                    <h2>${completed}</h2>
                </div>
                <div class="card">
                    <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-2);">
                        <h4 class="text-muted">${t('currentlyReading')}</h4>
                        ${icons.bookOpen}
                    </div>
                    <h2>${reading}</h2>
                </div>
                <div class="card">
                    <div class="flex items-center justify-between" style="margin-bottom: var(--spacing-2);">
                        <h4 class="text-muted">${t('pagesRead')}</h4>
                        ${icons.book}
                    </div>
                    <h2>${pagesRead} <span class="text-sm text-muted">/ ${totalPages}</span></h2>
                </div>
            </div>
            
            <h3>${t('currentlyReading')}</h3>
            <div id="dashboard-reading-list" class="grid grid-cols-3 gap-6" style="margin-top: var(--spacing-4);">
                <!-- Reading books will go here -->
            </div>
        `;
        
        const readingList = div.querySelector('#dashboard-reading-list');
        const readingBooks = this.books.filter(b => b.status === 'reading');
        
        if (readingBooks.length === 0) {
            readingList.innerHTML = `<p class="text-muted" style="grid-column: 1 / -1;">${t('noBooks')} ${t('startBuilding')}</p>`;
        } else {
            readingBooks.forEach(b => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <h4>${b.title}</h4>
                    <p class="text-sm text-muted" style="margin-bottom: var(--spacing-4);">${b.author}</p>
                    <div style="background: var(--surface-hover); height: 8px; border-radius: var(--radius-full); overflow: hidden; margin-bottom: var(--spacing-2);">
                        <div style="background: var(--accent-color); height: 100%; width: ${(b.pagesRead / b.pages) * 100}%;"></div>
                    </div>
                    <p class="text-xs text-muted text-right">${Math.round((b.pagesRead / b.pages) * 100)}%</p>
                `;
                readingList.appendChild(card);
            });
        }
        
        div.querySelector('#btn-edit-goal').addEventListener('click', () => {
            const goals = getGoals();
            const content = `
                <div style="margin-bottom: var(--spacing-4);">
                    <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('setYearlyGoal')}</label>
                    <input type="number" class="input" id="input-yearly-goal" value="${goals.yearly}" min="1" max="1000">
                </div>
            `;
            showModal(t('editGoal'), content, [
                { label: t('cancel'), onClick: (close) => close() },
                { 
                    label: t('save'), 
                    primary: true, 
                    onClick: (close) => {
                        const newGoal = parseInt(document.getElementById('input-yearly-goal').value) || 20;
                        saveGoals({ yearly: newGoal });
                        const parent = div.parentNode;
                        if(parent) {
                            div.replaceWith(this.render());
                        }
                        close();
                    } 
                }
            ]);
        });
        
        return div;
    }
}
