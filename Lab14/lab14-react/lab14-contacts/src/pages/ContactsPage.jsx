import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { groups } from '../data/contacts.js';
import { favoriteToggled, selectAllContacts } from '../features/contacts/contactsSlice.js';

export default function ContactsPage() {
  const contacts = useSelector(selectAllContacts);
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const group = params.get('group') ?? '';
  const favorites = params.get('favorites') === '1';
  const search = query.trim().toLowerCase();

  const matches = contacts.filter((contact) =>
    (contact.name.toLowerCase().includes(search) || contact.email.toLowerCase().includes(search))
    && (!group || contact.group === group)
    && (!favorites || contact.favorite),
  );

  function setFilter(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  return (
    <>
      <div className="page-heading">
        <h1>Contacts</h1>
        <Link className="button primary" to="/contacts/new">Add contact</Link>
      </div>
      <div className="panel filters" role="group" aria-label="Contact filters">
        <label>Search
          <input type="search" placeholder="Name or email" value={query}
            onChange={(event) => setFilter('q', event.target.value)} />
        </label>
        <label>Group
          <select value={group} onChange={(event) => setFilter('group', event.target.value)}>
            <option value="">All groups</option>
            {groups.map((group) => <option key={group}>{group}</option>)}
          </select>
        </label>
        <label className="choice">
          <input type="checkbox" checked={favorites}
            onChange={(event) => setFilter('favorites', event.target.checked ? '1' : '')} />
          Favourites only
        </label>
        <button className="button" type="button" onClick={() => setParams({})}>Clear</button>
      </div>
      <p className="muted" role="status">{matches.length} {matches.length === 1 ? 'contact' : 'contacts'} found</p>
      {!matches.length && <p className="panel empty">No contacts match these filters.</p>}
      <div className="directory">
        {matches.map((contact) => (
          <article className="panel person" key={contact.id}>
            <span className="avatar" aria-hidden="true">{contact.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('')}</span>
            <div className="person-summary">
              <h2><Link to={`/contacts/${contact.id}`}>{contact.name}</Link></h2>
              <p className="muted">{contact.email}</p>
              <p>{contact.city}</p>
            </div>
            <span className="tag" data-group={contact.group}>{contact.group}</span>
            <button className="button star" aria-label={`Favourite ${contact.name}`} aria-pressed={contact.favorite}
              onClick={() => dispatch(favoriteToggled(contact.id))}>
              <span aria-hidden="true">{contact.favorite ? '★' : '☆'}</span>
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
