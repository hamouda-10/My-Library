import { t } from '../utils/i18n.js';
import { icons } from '../utils/icons.js';
import { BookManager } from '../services/BookManager.js';
import { getSessions, saveSessions } from '../services/storage.js';
import { showModal } from '../components/Modals.js';
import { toasts } from '../components/Toasts.js';

export class TimerView {
    constructor(reRenderApp) {
        this.reRenderApp = reRenderApp;
        this.books = BookManager.getAll().filter(b => b.status === 'reading');
        this.selectedBookId = this.books.length > 0 ? this.books[0].id : null;
        this.startTime = null;
        this.elapsedSeconds = 0;
        this.timerInterval = null;
        this.isRunning = false;
    }

    render() {
        const div = document.createElement('div');
        div.className = 'timer-view flex';
        div.style.flexDirection = 'column';
        div.style.alignItems = 'center';
        div.style.justifyContent = 'center';
        div.style.minHeight = '60vh';

        if (this.books.length === 0) {
            div.innerHTML = `
                <div style="text-align: center; max-width: 400px;">
                    <div style="color: var(--text-muted); margin-bottom: var(--spacing-4); transform: scale(2);">${icons.book}</div>
                    <h3 style="margin-bottom: var(--spacing-2);">${t('noReadingBooks')}</h3>
                </div>
            `;
            return div;
        }

        const bookOptions = this.books.map(b => 
            `<option value="${b.id}" ${b.id === this.selectedBookId ? 'selected' : ''}>${b.title}</option>`
        ).join('');

        div.innerHTML = `
            <div class="card flex" style="flex-direction: column; align-items: center; padding: var(--spacing-8); width: 100%; max-width: 400px;">
                <select id="timer-book-select" class="input" style="margin-bottom: var(--spacing-8); text-align: center; font-size: 1.1rem; font-weight: 800; text-transform: uppercase;">
                    ${bookOptions}
                </select>

                <div id="timer-display" style="font-size: 5rem; font-weight: 900; letter-spacing: -0.05em; line-height: 1; margin-bottom: var(--spacing-8); color: var(--accent-color); font-variant-numeric: tabular-nums;">
                    00:00
                </div>

                <div class="flex gap-4">
                    <button class="btn btn-outline" id="btn-timer-play" style="width: 60px; height: 60px; border-radius: var(--radius-full); padding: 0;">
                        ${icons.play}
                    </button>
                    <button class="btn btn-outline" id="btn-timer-stop" style="width: 60px; height: 60px; border-radius: var(--radius-full); padding: 0; color: var(--danger-color); opacity: 0.5; pointer-events: none;">
                        ${icons.square}
                    </button>
                </div>
            </div>
        `;

        this.display = div.querySelector('#timer-display');
        this.btnPlay = div.querySelector('#btn-timer-play');
        this.btnStop = div.querySelector('#btn-timer-stop');
        this.selectBox = div.querySelector('#timer-book-select');

        this.selectBox.addEventListener('change', (e) => {
            this.selectedBookId = e.target.value;
        });

        this.btnPlay.addEventListener('click', () => this.toggleTimer());
        this.btnStop.addEventListener('click', () => this.stopTimer());

        return div;
    }

    updateDisplay() {
        const m = Math.floor(this.elapsedSeconds / 60).toString().padStart(2, '0');
        const s = (this.elapsedSeconds % 60).toString().padStart(2, '0');
        this.display.textContent = `${m}:${s}`;
    }

    toggleTimer() {
        if (this.isRunning) {
            // Pause
            clearInterval(this.timerInterval);
            this.isRunning = false;
            this.btnPlay.innerHTML = icons.play;
            this.display.style.opacity = '0.5';
        } else {
            // Play
            this.isRunning = true;
            this.btnPlay.innerHTML = icons.pause;
            this.display.style.opacity = '1';
            this.btnStop.style.opacity = '1';
            this.btnStop.style.pointerEvents = 'auto';
            
            this.timerInterval = setInterval(() => {
                this.elapsedSeconds++;
                this.updateDisplay();
            }, 1000);
        }
    }

    stopTimer() {
        if(!this.isRunning && this.elapsedSeconds === 0) return;
        
        clearInterval(this.timerInterval);
        this.isRunning = false;
        
        const minutesRead = Math.ceil(this.elapsedSeconds / 60);
        const book = BookManager.getById(this.selectedBookId);
        
        const content = `
            <div style="text-align: center;">
                <p style="margin-bottom: var(--spacing-4); font-size: 1.2rem; font-weight: 800; text-transform: uppercase;">
                    <span style="color: var(--accent-color); font-size: 2rem;">${minutesRead}</span> ${t('minutes')}
                </p>
                <label class="text-sm text-muted" style="margin-bottom: var(--spacing-2); display: block;">${t('howManyPages')}</label>
                <input type="number" id="session-pages-input" class="input" style="text-align: center; font-size: 1.5rem;" value="${book.pagesRead}" min="${book.pagesRead}" max="${book.pages}">
            </div>
        `;

        showModal(t('sessionEnded'), content, [
            { label: t('cancel'), onClick: (close) => { this.resetTimer(); close(); } },
            { 
                label: t('save'), primary: true, onClick: (close) => {
                    const newPages = parseInt(document.getElementById('session-pages-input').value, 10);
                    if (newPages >= book.pagesRead && newPages <= book.pages) {
                        // Save session
                        const sessions = getSessions();
                        sessions.push({
                            id: Date.now().toString(),
                            bookId: book.id,
                            date: new Date().toISOString(),
                            durationMinutes: minutesRead,
                            pagesDelta: newPages - book.pagesRead
                        });
                        saveSessions(sessions);
                        
                        // Update book
                        BookManager.update(book.id, { pagesRead: newPages });
                        
                        toasts.show(t('sessionSaved'), 'success');
                        this.resetTimer();
                        close();
                    } else {
                        toasts.show(t('pagesReadValidation'), 'danger');
                    }
                } 
            }
        ]);
    }

    resetTimer() {
        this.elapsedSeconds = 0;
        this.updateDisplay();
        this.btnPlay.innerHTML = icons.play;
        this.btnStop.style.opacity = '0.5';
        this.btnStop.style.pointerEvents = 'none';
        this.display.style.opacity = '1';
    }
}
