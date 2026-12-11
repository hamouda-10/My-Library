import { t } from '../utils/i18n.js';
import { getSetting, updateSetting } from '../services/storage.js';
import { confirmDialog, showModal } from '../components/Modals.js';
import { BookManager } from '../services/BookManager.js';
import { toasts } from '../components/Toasts.js';
import { loadDemoData } from '../utils/demoData.js';

export class SettingsView {
    constructor(reInitApp) {
        this.reInitApp = reInitApp;
    }
    
    render() {
        const div = document.createElement('div');
        div.className = 'settings flex';
        div.style.flexDirection = 'column';
        div.style.gap = 'var(--spacing-6)';
        
        const lang = getSetting('language');
        const theme = getSetting('theme');
        
        div.innerHTML = `
            <div class="card" style="max-width: 600px;">
                <h3 style="margin-bottom: var(--spacing-4);">${t('settings')}</h3>
                
                <div class="flex" style="flex-direction: column; gap: var(--spacing-4);">
                    <div>
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-1); display: block;">${t('language')}</label>
                        <select class="input" id="setting-lang">
                            <option value="ar" ${lang === 'ar' ? 'selected' : ''}>العربية</option>
                            <option value="en" ${lang === 'en' ? 'selected' : ''}>English</option>
                        </select>
                    </div>
                    
                    <div>
                        <label class="text-sm text-muted" style="margin-bottom: var(--spacing-1); display: block;">${t('system')}</label>
                        <select class="input" id="setting-theme">
                            <option value="dark" ${theme === 'dark' ? 'selected' : ''}>${t('dark')}</option>
                        </select>
                    </div>
                    
                    <div style="margin-top: var(--spacing-4); padding-top: var(--spacing-4); border-top: 1px solid var(--border-color); display: flex; flex-direction: column; gap: var(--spacing-3);">
                        <button class="btn btn-outline" id="btn-load-demo">
                            ${t('loadDemoData')}
                        </button>
                        <button class="btn btn-danger" id="btn-clear-library">
                            حذف كل الكتب
                        </button>
                        <button class="btn btn-outline" style="color: var(--danger-color);" id="btn-reset-data">
                            ${t('resetData')}
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        div.querySelector('#setting-lang').addEventListener('change', (e) => {
            updateSetting('language', e.target.value);
            this.reInitApp();
        });
        
        div.querySelector('#setting-theme').addEventListener('change', (e) => {
            updateSetting('theme', e.target.value);
            this.reInitApp();
        });
        
        div.querySelector('#btn-load-demo').addEventListener('click', () => {
            confirmDialog(t('loadDemoData'), t('confirmDemoOverwrite'), () => {
                loadDemoData();
                toasts.show(t('demoDataLoaded'), 'success');
                setTimeout(() => location.reload(), 500);
            });
        });
        
        div.querySelector('#btn-clear-library').addEventListener('click', () => {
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
                    { label: 'حذف الكل', onClick: (close) => { close(); BookManager.clearAll(); toasts.show('تم حذف كل الكتب', 'success'); setTimeout(() => location.reload(), 400); } }
                ]
            );
            modal.container.querySelector('#modal-btn-1')?.classList.add('btn-danger');
        });

        div.querySelector('#btn-reset-data').addEventListener('click', () => {
            confirmDialog(t('resetData'), t('confirmDelete'), () => {
                localStorage.clear();
                toasts.show(t('resetData'), 'success');
                setTimeout(() => location.reload(), 500);
            });
        });
        
        return div;
    }
}
