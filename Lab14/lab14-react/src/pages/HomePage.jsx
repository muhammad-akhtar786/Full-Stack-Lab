import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectStats } from '../features/books/booksSlice';

export default function HomePage() {
  const stats = useSelector(selectStats);
  return (
    <section>
      <h1>Welcome to BookShelf</h1>
      <p className="muted">A small library app built with Redux Toolkit, controlled forms and React Router.</p>
      <div className="stats">
        <div className="stat"><strong>{stats.total}</strong><span>Total books</span></div>
        <div className="stat"><strong>{stats.available}</strong><span>Available</span></div>
        <div className="stat"><strong>{stats.borrowed}</strong><span>Borrowed</span></div>
        <div className="stat"><strong>{stats.avgRating}</strong><span>Avg rating</span></div>
      </div>
      <p><Link className="btn primary" to="/books">Browse books</Link></p>
    </section>
  );
}
