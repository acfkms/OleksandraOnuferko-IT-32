'use client';
import { useState } from 'react';
import { Book } from './page';
export default function InteractiveList({ books }: { books: Book[] }) {
const [search, setSearch] = useState('');
const [onlyFantasy, setOnlyFantasy] = useState(false);
const visibleBooks = books.filter((book) => {
const matchesSearch = book.title
.toLowerCase()
.includes(search.toLowerCase());
const matchesFantasy = onlyFantasy
  ? book.genre === 'Fantasy'
  : true;
return matchesSearch && matchesFantasy;
});
return (
<div style={{ marginTop: '24px' }}>
<div style={{ marginBottom: '12px' }}>
<label htmlFor="search">Search by title: </label>
<input
id="search"
type="text"
value={search}
onChange={(e) => setSearch(e.target.value)}
placeholder="Type a book title..."
style={{ padding: '6px', width: '220px' }}
/>
</div>
  <div style={{ marginBottom: '16px' }}>
    <label>
      <input
        type="checkbox"
        checked={onlyFantasy}
        onChange={(e) => setOnlyFantasy(e.target.checked)}
      />{' '}
      Only fantasy
    </label>
  </div>
  <ul style={{ listStyle: 'none', padding: 0 }}>
    {visibleBooks.map((book) => (
      <li
        key={book.id}
        style={{
          border: '1px solid #ddd',
          borderRadius: '6px',
          padding: '10px 14px',
          marginBottom: '8px',
          backgroundColor: '#fff',
        }}
      >
        <strong>{book.title}</strong>
        <p style={{ margin: '4px 0 0', color: '#555', fontSize: '14px' }}>
          {book.author} — {book.genre}
        </p>
      </li>
    ))}
  </ul>
  {visibleBooks.length === 0 && (
    <p style={{ color: '#c0392b' }}>No books match your filters.</p>
  )}
</div>
);
}