const SEARCH_URL = 'https://openlibrary.org/search.json';
const COVERS = 'https://covers.openlibrary.org/b';

function idCover(id, size = 'L') {
    return id ? `${COVERS}/id/${id}-${size}.jpg?default=false` : '';
}

function olidCover(olid, size = 'L') {
    return olid ? `${COVERS}/olid/${olid}-${size}.jpg?default=false` : '';
}

// Resolve true only when the browser actually decoded a real jacket,
// not Open Library's 1x1 blank placeholder.
export function probeCover(url) {
    return new Promise(resolve => {
        if (!url) return resolve(false);
        const img = new Image();
        let settled = false;
        const done = ok => {
            if (settled) return;
            settled = true;
            img.onload = img.onerror = null;
            resolve(ok);
        };
        img.onload = () => done(img.naturalWidth >= 100 && img.naturalHeight >= 100);
        img.onerror = () => done(false);
        img.src = url;
        setTimeout(() => done(false), 9000);
    });
}

async function firstWorkingCover(candidates) {
    for (const url of candidates) {
        if (!url) continue;
        if (await probeCover(url)) return url;
    }
    return '';
}

export async function searchBooks(query, limit = 12) {
    const url = `${SEARCH_URL}?q=${encodeURIComponent(query)}&limit=${limit}` +
        '&fields=key,title,author_name,first_publish_year,cover_i,cover_edition_key,number_of_pages_median';
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('search failed: ' + res.status);
    const data = await res.json();
    return (data.docs || []).map(d => ({
        key: d.key,
        title: d.title || '',
        author: (d.author_name || []).slice(0, 3).join('، '),
        year: d.first_publish_year || '',
        pages: d.number_of_pages_median || '',
        cover_i: d.cover_i || '',
        cover_edition_key: d.cover_edition_key || '',
        cover: d.cover_i
            ? idCover(d.cover_i, 'M')
            : olidCover(d.cover_edition_key, 'M')
    }));
}

async function editionCovers(workKey) {
    if (!workKey) return [];
    try {
        const res = await fetch(`https://openlibrary.org${workKey}/editions.json?limit=40`);
        if (!res.ok) return [];
        const data = await res.json();
        const urls = [];
        for (const e of data.entries || []) {
            for (const id of e.covers || []) {
                if (id > 0) urls.push(idCover(id, 'L'));
            }
            if (e.cover_i) urls.push(idCover(e.cover_i, 'L'));
            if (e.key && String(e.key).startsWith('/books/')) urls.push(olidCover(String(e.key).split('/').pop(), 'L'));
        }
        return [...new Set(urls)];
    } catch {
        return [];
    }
}

async function siblingCovers(title, author) {
    if (!title) return [];
    try {
        const q = author ? `${title} ${author}` : title;
        const res = await fetch(`${SEARCH_URL}?q=${encodeURIComponent(q)}&limit=6&fields=cover_i,cover_edition_key,title`);
        if (!res.ok) return [];
        const data = await res.json();
        const urls = [];
        for (const d of data.docs || []) {
            if (d.cover_i) urls.push(idCover(d.cover_i, 'L'));
            if (d.cover_edition_key) urls.push(olidCover(d.cover_edition_key, 'L'));
        }
        return [...new Set(urls)];
    } catch {
        return [];
    }
}

// Returns a URL that really renders a jacket, or '' when the title has none anywhere.
export async function resolveCover(book) {
    const direct = [
        idCover(book.cover_i, 'L'),
        olidCover(book.cover_edition_key, 'L'),
        book.cover,
        idCover(book.cover_i, 'M')
    ].filter(Boolean);

    const found = await firstWorkingCover([...new Set(direct)]);
    if (found) return found;

    const editions = await editionCovers(book.key);
    const fromEditions = await firstWorkingCover(editions.slice(0, 8));
    if (fromEditions) return fromEditions;

    const siblings = await siblingCovers(book.title, book.author);
    const fromSiblings = await firstWorkingCover(siblings.slice(0, 6));
    if (fromSiblings) return fromSiblings;

    return '';
}
