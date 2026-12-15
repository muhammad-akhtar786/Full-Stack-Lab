import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsInWishlist, wishlistToggled } from '../features/wishlist/wishlistSlice';

export default function BookCard({ book }) {
  const dispatch = useDispatch();
  const inWishlist = useSelector((state) => selectIsInWishlist(state, book.id));

  return (
    <article className="card">
      <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
      <p className="muted">{book.author} &middot; {book.year}</p>
      <p>
        <span className="tag">{book.genre}</span>{' '}
        <span className={`tag ${book.available ? 'ok' : 'bad'}`}>
          {book.available ? 'Available' : 'Borrowed'}
        </span>
      </p>
      <p>Rating: {book.rating} / 5</p>
      <button className="btn small" onClick={() => dispatch(wishlistToggled(book.id))}
        aria-pressed={inWishlist}>
        {inWishlist ? '♥ In wishlist' : '♡ Add to wishlist'}
      </button>
    </article>
  );
}
