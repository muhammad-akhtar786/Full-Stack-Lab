import { NavLink, Outlet, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser, logout } from '../features/auth/authSlice';
import { selectWishlistIds } from '../features/wishlist/wishlistSlice';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Layout() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const wishlistCount = useSelector((s) => selectWishlistIds(s).length);

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">📚 BookShelf</Link>
        <nav aria-label="Main">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/books" end className={linkClass}>Books</NavLink>
          <NavLink to="/books/new" className={linkClass}>Add book</NavLink>
          <NavLink to="/wishlist" className={linkClass}>
            Wishlist <span className="badge">{wishlistCount}</span>
          </NavLink>
          <NavLink to="/examples" className={linkClass}>Examples</NavLink>
        </nav>
        <div className="user">
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button className="btn small" onClick={() => dispatch(logout())}>Logout</button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>Login</NavLink>
          )}
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">CS-301L Lab 14 &middot; Redux, Forms and React Router</footer>
    </>
  );
}
