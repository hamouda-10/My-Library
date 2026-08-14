const defaultSettings = {
    language: 'ar',
    theme: 'dark'
};

const getJSON = (key, defaultVal) => {
    try {
        const val = localStorage.getItem(key);
        return val ? JSON.parse(val) : defaultVal;
    } catch {
        return defaultVal;
    }
};

const setJSON = (key, val) => localStorage.setItem(key, JSON.stringify(val));

export const getBooks = () => getJSON('library_books', []);
export const saveBooks = (books) => setJSON('library_books', books);

export const getSessions = () => getJSON('library_sessions', []);
export const saveSessions = (sessions) => setJSON('library_sessions', sessions);

export const getQuotes = () => getJSON('library_quotes', []);
export const saveQuotes = (quotes) => setJSON('library_quotes', quotes);

export const getGoals = () => getJSON('library_goals', { yearly: 20 });
export const saveGoals = (goals) => setJSON('library_goals', goals);

export const getSettings = () => getJSON('library_settings', defaultSettings);
export const saveSettings = (settings) => setJSON('library_settings', settings);

export const getSetting = (key) => {
    return getSettings()[key] ?? defaultSettings[key];
};

export const updateSetting = (key, val) => {
    const s = getSettings();
    s[key] = val;
    saveSettings(s);
};
