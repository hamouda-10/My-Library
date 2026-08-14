import ar from '../locales/ar.js';
import en from '../locales/en.js';
import { getSetting } from '../services/storage.js';

const translations = { ar, en };

export function t(key) {
    const lang = getSetting('language') || 'ar';
    return translations[lang][key] || key;
}

export function updateDocumentLanguage() {
    const lang = getSetting('language') || 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}
