import { t } from '../utils/i18n.js';
import { icons } from '../utils/icons.js';
import { BookManager } from '../services/BookManager.js';
import { openBookForm } from '../components/BookForm.js';
import { confirmDialog, showModal } from '../components/Modals.js';
import { toasts } from '../components/Toasts.js';
import { searchBooks, resolveCover } from '../services/books.js';

function rememberDeletion(title) {
    let deleted = [];
    try { deleted = JSON.parse(localStorage.getItem('library_deleted') || '[]'); } catch { deleted = []; }
    const key = String(title).trim().toLowerCase();
    if (!deleted.some(x => String(x).trim().toLowerCase() === key)) deleted.push(title);
    localStorage.setItem('library_deleted', JSON.stringify(deleted));
}

function coverBox(cover) {
    return `<div class="cover-box${cover ? '' : ' empty'}">
        ${cover ? `<img src="${cover}" alt="" loading="lazy" onerror="this.parentNode.classList.add('empty');this.remove();">` : ''}
        <span class="no-cover">لا يوجد غلاف</span>
    </div>`;
}

export class LibraryView {
    constructor(reRenderApp) {
        this.books = BookManager.getAll();
        this.reRenderApp = reRenderApp;
        this.timer = null;
        this.requestId = 0;
    }

    render() {
        const div = document.createElement('div');
        div.className = 'library';

        div.innerHTML = `
            <div style="margin-bottom: var(--spacing-6);">
                <div style="position: relative; width: 100%;">
                    <span style="position: absolute; top: 50%; transform: translateY(-50%); right: var(--spacing-3); color: var(--text-muted);">
                        ${icons.search}
                    </span>
                    <input type="text" id="library-search" class="input" placeholder="${t('searchPlaceholder')}" style="padding-inline-start: var(--spacing-10);">
                </div>
                <p class="text-sm text-muted" id="search-hint" style="margin-top: var(--spacing-2);">
                    ابحث عن أي كتاب بالعربي أو الإنجليزي لإضافته من Open Library، أو صفِّ كتبك بالأسفل.
                </p>
            </div>

            <section id="remote-section" style="display: none; margin-bottom: var(--spacing-8);">
                <h3 style="margin-bottom: var(--spacing-4); font-size: 1.125rem;" id="remote-title"></h3>
                <div id="remote-grid" class="grid grid-cols-4 gap-6"></div>
            </section>

            <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--spacing-3); margin-bottom: var(--spacing-4); flex-wrap: wrap;">
                <h3 style="font-size: 1.125rem;">كتبي</h3>
                <button class="btn btn-danger" id="btn-clear-all">${icons.trash} <span>حذف الكل</span></button>
            </div>
            <div id="library-grid" class="grid grid-cols-4 gap-6"></div>
        `;

        this.grid = div.querySelector('#library-grid');
        this.searchInput = div.querySelector('#library-search');
        this.remoteSection = div.querySelector('#remote-section');
        this.remoteGrid = div.querySelector('#remote-grid');
        this.remoteTitle = div.querySelector('#remote-title');

        this.searchInput.addEventListener('input', (e) => {
            const q = e.target.value.trim();
            this.renderGrid(q);
            clearTimeout(this.timer);
            if (q.length < 2) {
                this.remoteSection.style.display = 'none';
                return;
            }
            this.remoteSection.style.display = 'block';
            this.remoteTitle.textContent = `نتائج البحث عن «${q}»`;
            this.remoteGrid.innerHTML = `<p class="text-muted" style="grid-column: 1 / -1;">جارٍ البحث…</p>`;
            this.timer = setTimeout(() => this.runSearch(q), 450);
        });

        div.querySelector('#btn-clear-all').addEventListener('click', () => {
            const count = BookManager.getAll().length;
            if (count === 0) {
                toasts.show('مكتبتك فارغة بالفعل', 'info');
                return;
            }
            const modal = showModal(
                'حذف كل الكتب',
                `<p>سيتم حذف <strong>${count}</strong> ${count === 1 ? 'كتاب' : 'كتابًا'} من مكتبتك نهائيًا، وتصفير إحصائياتك.</p><p style="margin-top: var(--spacing-3); color: var(--text-muted); font-size: .875rem;">لا يمكن التراجع عن هذه الخطوة.</p>`,
                [
                    { label: 'إلغاء' },
                    { label: 'حذف الكل', onClick: (close) => { close(); this.clearAllBooks(); } }
                ]
            );
            modal.container.querySelector('#modal-btn-1')?.classList.add('btn-danger');
        });

        this.renderGrid();
        return div;
    }

    async runSearch(query) {
        const id = ++this.requestId;
        try {
            const results = await searchBooks(query);
            if (id !== this.requestId) return;
            this.renderRemote(results);
        } catch (err) {
            if (id !== this.requestId) return;
            this.remoteGrid.innerHTML = `<p class="text-muted" style="grid-column: 1 / -1;">تعذر الوصول إلى Open Library الآن. تأكد من الاتصال وأعد المحاولة.</p>`;
        }
    }

    renderRemote(results) {
        this.remoteGrid.innerHTML = '';
        if (!results.length) {
            this.remoteGrid.innerHTML = `<p class="text-muted" style="grid-column: 1 / -1;">لا توجد نتائج مطابقة. جرّب كلمات أخرى.</p>`;
            return;
        }

        results.forEach(r => {
            const card = document.createElement('div');
            card.className = 'card book-card';
            card.innerHTML = `
                ${coverBox(r.cover)}
                <div class="book-meta">
                    <h4 class="book-title">${r.title}</h4>
                    <p class="book-author">${r.author || 'مؤلف غير معروف'}</p>
                    <p class="book-facts">${[r.year, r.pages ? r.pages + ' صفحة' : ''].filter(Boolean).join(' · ')}</p>
                </div>
                <div class="book-actions">
                    <button class="btn btn-primary">${icons.plus} إضافة إلى مكتبتي</button>
                </div>
            `;
            const btn = card.querySelector('button');
            btn.addEventListener('click', async () => {
                const exists = BookManager.getAll().some(b => b.title.trim().toLowerCase() === r.title.trim().toLowerCase());
                if (exists) {
                    toasts.show('الكتاب موجود في مكتبتك بالفعل', 'info');
                    return;
                }
                const label = btn.innerHTML;
                btn.disabled = true;
                btn.textContent = 'جارٍ التحقق من الغلاف…';
                const cover = await resolveCover(r);
                if (!cover) {
                    btn.disabled = false;
                    btn.innerHTML = label;
                    card.querySelector('.no-cover-note')?.remove();
                    const note = document.createElement('p');
                    note.className = 'no-cover-note';
                    note.style.cssText = 'color: var(--gold-300, #F7D060); font-size: .8rem; margin-top: 6px; line-height: 1.5;';
                    note.textContent = 'هذا الكتاب لا يوجد له غلاف متاح في أي طبعة. لم تتم إضافته حتى لا يظهر بدون صورة. جرّب طبعة أخرى أو عنوانًا مشابهًا.';
                    card.appendChild(note);
                    toasts.show('لا يوجد غلاف متاح لهذا الكتاب - لم تتم الإضافة', 'error');
                    return;
                }
                BookManager.add({
                    title: r.title,
                    author: r.author,
                    pages: r.pages || 0,
                    pagesRead: 0,
                    cover,
                    year: r.year,
                    status: 'wantToRead',
                    category: '',
                    description: ''
                });
                card.querySelector('.no-cover-note')?.remove();
                btn.textContent = 'تمت الإضافة ✓';
                btn.disabled = true;
                toasts.show('أُضيف الكتاب إلى مكتبتك', 'success');
                this.renderGrid(this.searchInput.value.trim());
                if (this.reRenderApp) this.reRenderApp();
            });
            this.remoteGrid.appendChild(card);
        });
    }

    clearAllBooks() {
        BookManager.clearAll();
        toasts.show('تم حذف كل الكتب', 'success');
        this.searchInput.value = '';
        this.remoteSection.style.display = 'none';
        this.renderGrid();
        if (this.reRenderApp) this.reRenderApp();
    }

    renderGrid(query = '') {
        this.grid.innerHTML = '';
        this.books = BookManager.getAll();

        let filtered = this.books;
        if (query) {
            const q = query.toLowerCase();
            filtered = this.books.filter(b => b.title.toLowerCase().includes(q) || (b.author && b.author.toLowerCase().includes(q)));
        }

        if (filtered.length === 0) {
            this.grid.innerHTML = `<p class="text-muted" style="grid-column: 1 / -1; text-align: center; padding: var(--spacing-10);">${t('noBooks')}</p>`;
            return;
        }

        filtered.forEach(b => {
            const card = document.createElement('div');
            card.className = 'card book-card';

            const progress = b.pages > 0 ? Math.min(100, (b.pagesRead / b.pages) * 100) : 0;

            card.innerHTML = `
                ${coverBox(b.cover)}
                <div class="book-meta">
                    <h3 class="book-title">${b.title}</h3>
                    <p class="book-author">${b.author || '-'}</p>
                    <div class="book-progress-row">
                        <span>${b.pagesRead} / ${b.pages}</span>
                        <span>${Math.round(progress)}%</span>
                    </div>
                    <div class="book-progress"><div style="width: ${progress}%;"></div></div>
                </div>
                <div class="book-actions">
                    <button class="btn btn-outline" id="edit-btn-${b.id}">${icons.edit} <span>تعديل</span></button>
                    <button class="btn btn-danger" id="del-btn-${b.id}">${icons.trash} <span>حذف</span></button>
                </div>
            `;

            card.querySelector(`#edit-btn-${b.id}`).addEventListener('click', () => {
                openBookForm(b, () => {
                    this.renderGrid(this.searchInput.value);
                    if (this.reRenderApp) this.reRenderApp();
                });
            });

            card.querySelector(`#del-btn-${b.id}`).addEventListener('click', () => {
                confirmDialog(t('deleteBook'), `سيُحذف «${b.title}» من مكتبتك. هل تريد المتابعة؟`, () => {
                    rememberDeletion(b.title);
                    BookManager.remove(b.id);
                    toasts.show(t('bookDeleted'), 'success');
                    this.renderGrid(this.searchInput.value);
                    if (this.reRenderApp) this.reRenderApp();
                });
            });

            this.grid.appendChild(card);
        });
    }
}
