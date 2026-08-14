import { saveBooks } from '../services/storage.js';
import { BookManager } from '../services/BookManager.js';

export function loadDemoData() {
    const demoBooks = [
        {
            id: BookManager.generateId(),
            title: "JavaScript: The Good Parts",
            author: "Douglas Crockford",
            pages: 172,
            pagesRead: 172,
            status: "completed",
            addedDate: new Date().toISOString()
        },
        {
            id: BookManager.generateId(),
            title: "Clean Code",
            author: "Robert C. Martin",
            pages: 464,
            pagesRead: 120,
            status: "reading",
            addedDate: new Date().toISOString()
        },
        {
            id: BookManager.generateId(),
            title: "Atomic Habits",
            author: "James Clear",
            pages: 320,
            pagesRead: 0,
            status: "wantToRead",
            addedDate: new Date().toISOString()
        }
    ];
    
    saveBooks(demoBooks);
}
