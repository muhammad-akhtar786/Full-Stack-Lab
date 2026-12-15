import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCities, selectStats } from '../features/contacts/contactsSlice.js';

export default function HomePage() {
  const { total, favorites, byGroup } = useSelector(selectStats);
  const cities = useSelector(selectCities);

  return (
    <>
      <section className="hero">
        <h1>Your contacts</h1>
        <p>Find people by name, email or group and keep your favourites close.</p>
        <div className="actions">
          <Link className="button primary" to="/contacts">Browse contacts</Link>
          <Link className="button" to="/contacts/new">Add contact</Link>
        </div>
      </section>
      <dl className="stats">
        {Object.entries({ 'Total contacts': total, Favourites: favorites, ...byGroup }).map(([label, value]) => (
          <div className="panel stat" key={label}>
            <dt>{label}</dt><dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section className="panel cities">
        <h2>Cities in your directory</h2>
        <p>{cities.join(' · ') || 'No contacts yet.'}</p>
      </section>
    </>
  );
}
