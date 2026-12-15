import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectWishlistBooks, wishlistCleared } from '../features/wishlist/wishlistSlice';
import BookCard from '../components/BookCard';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const books = useSelector(selectWishlistBooks);
  return (
    <section>
      <h1>Wishlist</h1>
      {books.length === 0 ? (
        <p>Your wishlist is empty. <Link to="/books">Browse books</Link></p>
      ) : (
        <>
          <button className="btn small" onClick={() => dispatch(wishlistCleared())}>Clear wishlist</button>
          <div className="grid">{books.map((b) => <BookCard key={b.id} book={b} />)}</div>
        </>
      )}
    </section>
  );
}
