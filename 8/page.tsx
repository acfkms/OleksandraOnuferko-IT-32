import InteractiveList from './InteractiveList';
export type Book = {
id: number;
title: string;
author: string;
genre: string;
};
const books: Book[] = [
{ id: 1, title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy' },
{ id: 2, title: '1984', author: 'George Orwell', genre: 'Dystopia' },
{ id: 3, title: 'Dune', author: 'Frank Herbert', genre: 'Fantasy' },
{ id: 4, title: 'Kobzar', author: 'Taras Shevchenko', genre: 'Poetry' },
{ id: 5, title: 'Harry Potter', author: 'J.K. Rowling', genre: 'Fantasy' },
{ id: 6, title: 'The Little Prince', author: 'Antoine de Saint-Exupéry', genre: 'Fable' },
];
export default function PracticePage() {
return (
<div style={{ maxWidth: '700px', margin: '0 auto', padding: '24px' }}>
<h1>Electronic Library</h1>
<p>Total books: {books.length}</p>
  <InteractiveList books={books} />
</div>
);
}