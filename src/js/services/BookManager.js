import { getBooks, saveBooks } from './storage.js';

export class BookManager {
    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    static getAll() {
        return getBooks();
    }
    
    static getById(id) {
        return getBooks().find(b => b.id === id);
    }
    
    static add(bookData) {
        const books = getBooks();
        const newBook = {
            id: this.generateId(),
            addedDate: new Date().toISOString(),
            ...bookData
        };
        books.push(newBook);
        saveBooks(books);
        return newBook;
    }
    
    static clearAll() {
        const books = getBooks();
        let deleted = [];
        try { deleted = JSON.parse(localStorage.getItem('library_deleted') || '[]'); } catch { deleted = []; }
        const keys = new Set(deleted.map(x => String(x).trim().toLowerCase()));
        books.forEach(b => {
            const key = String(b.title || '').trim().toLowerCase();
            if (key && !keys.has(key)) { deleted.push(b.title); keys.add(key); }
        });
        localStorage.setItem('library_deleted', JSON.stringify(deleted));
        localStorage.setItem('library_cleared', '1');
        saveBooks([]);
    }

    static update(id, updates) {
        const books = getBooks();
        const index = books.findIndex(b => b.id === id);
        if(index !== -1) {
            books[index] = { ...books[index], ...updates };
            // auto calc status
            if(books[index].pagesRead >= books[index].pages && books[index].pages > 0) {
                books[index].status = 'completed';
                if(!books[index].finishDate) books[index].finishDate = new Date().toISOString();
            }
            saveBooks(books);
            return books[index];
        }
        return null;
    }
    
    static remove(id) {
        const books = getBooks();
        const filtered = books.filter(b => b.id !== id);
        saveBooks(filtered);
    }
}
