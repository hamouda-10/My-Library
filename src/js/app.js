import { updateDocumentLanguage, t } from './utils/i18n.js';
import { getSetting } from './services/storage.js';
import { icons } from './utils/icons.js';
import { DashboardView } from './views/Dashboard.js';
import { LibraryView } from './views/Library.js';
import { SettingsView } from './views/Settings.js';
import { TimerView } from './views/Timer.js';
import { StatisticsView } from './views/Statistics.js';
import { QuotesView } from './views/Quotes.js';
import { openBookForm } from './components/BookForm.js';
import { starterShelf } from './data/starterShelf.js';
import { BookManager } from './services/BookManager.js';

let currentView = 'dashboard';

export function initApp() {
    applyTheme();
    updateDocumentLanguage();
    seedStarterShelf();
    renderApp();
}

const SEED_VERSION = 2;

// Versioned seed: new visitors get the shelf, existing visitors get the new books
// merged in, and books the user deleted never come back.
function seedStarterShelf() {
    // A shelf the user emptied on purpose stays empty.
    if (localStorage.getItem('library_cleared') === '1') return;
    const storedVersion = parseInt(localStorage.getItem('library_seed_version') || '0', 10);
    if (storedVersion >= SEED_VERSION) return;

    let deleted = [];
    try { deleted = JSON.parse(localStorage.getItem('library_deleted') || '[]'); } catch { deleted = []; }
    const deletedKeys = new Set(deleted.map(x => String(x).trim().toLowerCase()));

    const have = new Set(BookManager.getAll().map(b => String(b.title || '').trim().toLowerCase()));
    starterShelf.forEach(book => {
        const key = String(book.title).trim().toLowerCase();
        if (have.has(key) || deletedKeys.has(key)) return;
        BookManager.add({ ...book, pagesRead: 0, description: '' });
    });

    localStorage.setItem('library_seed_version', String(SEED_VERSION));
}

function renderApp() {
    const app = document.getElementById('app');
    
    app.innerHTML = `
        <nav class="sidebar">
            <div class="sidebar-brand" style="font-weight: 900; font-size: 2rem; display: flex; align-items: center; gap: var(--spacing-3); text-transform: uppercase; letter-spacing: -0.05em;">
                ${icons.bookOpen} ${t('appName')}
            </div>
            <div class="nav-links">
                <button class="btn ${currentView === 'dashboard' ? 'btn-primary' : 'btn-outline'}" data-view="dashboard">
                    ${t('dashboard')}
                </button>
                <button class="btn ${currentView === 'library' ? 'btn-primary' : 'btn-outline'}" data-view="library">
                    ${t('library')}
                </button>
                <button class="btn ${currentView === 'timer' ? 'btn-primary' : 'btn-outline'}" data-view="timer">
                    ${t('readingSession')}
                </button>
                <button class="btn ${currentView === 'quotes' ? 'btn-primary' : 'btn-outline'}" data-view="quotes">
                    ${t('quotesAndNotes')}
                </button>
                <button class="btn ${currentView === 'statistics' ? 'btn-primary' : 'btn-outline'}" data-view="statistics">
                    ${t('statistics')}
                </button>
                <button class="btn ${currentView === 'settings' ? 'btn-primary' : 'btn-outline'}" data-view="settings">
                    ${t('settings')}
                </button>
            </div>
        </nav>
        <main class="main-content">
            <header class="top-bar">
                <h2 id="page-title">${t(currentView)}</h2>
                <button class="btn btn-primary" id="btn-add-book">
                    ${icons.plus} ${t('addBook')}
                </button>
            </header>
            <div id="view-container" class="page-content"></div>
        </main>
    `;

    document.querySelectorAll('[data-view]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentView = e.currentTarget.getAttribute('data-view');
            renderApp();
        });
    });
    
    document.getElementById('btn-add-book').addEventListener('click', () => {
        openBookForm(null, () => renderApp());
    });
    
    const container = document.getElementById('view-container');
    if (currentView === 'dashboard') {
        container.appendChild(new DashboardView().render());
    } else if (currentView === 'quotes') {
        container.appendChild(new QuotesView().render());
    } else if (currentView === 'library') {
        container.appendChild(new LibraryView(() => renderApp()).render());
    } else if (currentView === 'timer') {
        container.appendChild(new TimerView(() => renderApp()).render());
    } else if (currentView === 'statistics') {
        container.appendChild(new StatisticsView().render());
    } else if (currentView === 'settings') {
        container.appendChild(new SettingsView(() => initApp()).render());
    }
}

function applyTheme() {
    // Dark is the only theme.
    document.body.className = 'theme-dark';
}
