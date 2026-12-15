import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { availabilityToggled, bookRemoved, selectBookById } from '../features/books/booksSlice';
import { selectUser } from '../features/auth/authSlice';
import NotFoundPage from './NotFoundPage';

export default function BookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const book = useSelector((s) => selectBookById(s, id));
  const user = useSelector(selectUser);

  if (!book) return <NotFoundPage message={`No book with id "${id}".`} />;

  function handleDelete() {
    if (window.confirm(`Delete "${book.title}"?`)) {
      dispatch(bookRemoved(book.id));
      navigate('/books');
    }
  }

  return (
    <article>
      <p><Link to="/books">&larr; Back to books</Link></p>
      <h1>{book.title}</h1>
      <p className="muted">by {book.author}</p>
      <dl className="details">
        <dt>Genre</dt><dd>{book.genre}</dd>
        <dt>Year</dt><dd>{book.year}</dd>
        <dt>Pages</dt><dd>{book.pages}</dd>
        <dt>Format</dt><dd>{book.format}</dd>
        <dt>Rating</dt><dd>{book.rating} / 5</dd>
        <dt>Status</dt><dd>{book.available ? 'Available' : 'Borrowed'}</dd>
      </dl>
      <p>{book.description}</p>
      <div className="actions">
        <button className="btn" onClick={() => dispatch(availabilityToggled(book.id))}>
          Mark as {book.available ? 'borrowed' : 'available'}
        </button>
        <Link className="btn" to={`/books/${book.id}/edit`}>Edit</Link>
        {user ? <button className="btn danger" onClick={handleDelete}>Delete</button> : null}
      </div>
    </article>
  );
}
