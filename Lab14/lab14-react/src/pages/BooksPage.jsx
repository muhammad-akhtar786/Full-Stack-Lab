import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAllBooks, selectGenres } from '../features/books/booksSlice';
import BookCard from '../components/BookCard';

export default function BooksPage() {
  const books = useSelector(selectAllBooks);
  const genres = useSelector(selectGenres);
  // Filters live in the URL, so they can be bookmarked and shared
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const genre = params.get('genre') ?? '';
  const onlyAvailable = params.get('available') === '1';
  const sort = params.get('sort') ?? 'title';

  function update(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    return books
      .filter((b) => !term || b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term))
      .filter((b) => !genre || b.genre === genre)
      .filter((b) => !onlyAvailable || b.available)
      .sort((a, b) =>
        sort === 'rating' ? b.rating - a.rating : sort === 'year' ? b.year - a.year : a.title.localeCompare(b.title),
      );
  }, [books, q, genre, onlyAvailable, sort]);

  return (
    <section>
      <h1>Books</h1>
      <div className="filters">
        <label>Search
          <input type="search" value={q} onChange={(e) => update('q', e.target.value)}
            placeholder="Title or author" />
        </label>
        <label>Genre
          <select value={genre} onChange={(e) => update('genre', e.target.value)}>
            <option value="">All genres</option>
            {genres.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </label>
        <label>Sort by
          <select value={sort} onChange={(e) => update('sort', e.target.value === 'title' ? '' : e.target.value)}>
            <option value="title">Title</option>
            <option value="rating">Rating</option>
            <option value="year">Newest</option>
          </select>
        </label>
        <label className="inline">
          <input type="checkbox" checked={onlyAvailable}
            onChange={(e) => update('available', e.target.checked ? '1' : '')} />
          Available only
        </label>
        <button className="btn small" onClick={() => setParams({})}>Clear</button>
      </div>
      <p className="muted" aria-live="polite">{visible.length} book(s) found</p>
      {visible.length === 0 ? <p>No books match your filters.</p> : (
        <div className="grid">{visible.map((b) => <BookCard key={b.id} book={b} />)}</div>
      )}
    </section>
  );
}
