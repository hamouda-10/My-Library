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
