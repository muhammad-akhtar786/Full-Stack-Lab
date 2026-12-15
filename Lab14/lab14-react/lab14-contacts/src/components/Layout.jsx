import { Link, NavLink, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectUser } from '../features/auth/authSlice.js';
import { selectStats } from '../features/contacts/contactsSlice.js';

export default function Layout() {
  const user = useSelector(selectUser);
  const { favorites } = useSelector(selectStats);
  const dispatch = useDispatch();

  return (
    <>
      <header className="header">
        <div className="shell topbar">
          <Link className="brand" to="/">Contact Manager</Link>
          <nav aria-label="Main navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/contacts" end>Contacts</NavLink>
            <NavLink to="/contacts/new">Add contact</NavLink>
            {user ? (
              <>
                <span className="account">{user.name}</span>
                <button className="button compact" onClick={() => dispatch(logout())}>Logout</button>
              </>
            ) : <NavLink to="/login">Login</NavLink>}
          </nav>
          <Link className="badge" to="/contacts?favorites=1" aria-label={`Favourites: ${favorites}`}>
            <span aria-hidden="true">★</span> {favorites}
          </Link>
        </div>
      </header>
      <main className="shell content"><Outlet /></main>
    </>
  );
}
