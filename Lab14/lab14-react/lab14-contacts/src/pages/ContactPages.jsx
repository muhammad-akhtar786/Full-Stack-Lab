import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ContactForm from '../components/ContactForm.jsx';
import {
  contactAdded, contactRemoved, contactUpdated, favoriteToggled, selectContactById,
} from '../features/contacts/contactsSlice.js';

export function NotFoundPage({ contact = false }) {
  return (
    <section className="panel empty">
      <h1>{contact ? 'Contact not found' : '404 · Page not found'}</h1>
      <p>{contact ? 'This contact may have been removed.' : 'The address you entered does not match a page.'}</p>
      <Link className="button" to="/contacts">Browse contacts</Link>
    </section>
  );
}

export function ContactDetailsPage() {
  const { id } = useParams();
  const contact = useSelector((state) => selectContactById(state, id));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  if (!contact) return <NotFoundPage contact />;

  function remove() {
    if (window.confirm(`Delete ${contact.name}?`)) {
      dispatch(contactRemoved(id));
      navigate('/contacts', { replace: true });
    }
  }

  return (
    <section className="detail-width">
      <Link className="back" to="/contacts">← All contacts</Link>
      <h1>{contact.name}</h1>
      <div className="panel details">
        <span className="tag" data-group={contact.group}>{contact.group}</span>
        <dl>
          <dt>Email</dt><dd>{contact.email}</dd>
          <dt>Phone</dt><dd>{contact.phone}</dd>
          <dt>City</dt><dd>{contact.city}</dd>
          <dt>Favourite</dt><dd>{contact.favorite ? 'Yes' : 'No'}</dd>
          <dt>Notes</dt><dd className="notes">{contact.notes || 'No notes'}</dd>
        </dl>
        <div className="actions">
          <button className="button" aria-pressed={contact.favorite} onClick={() => dispatch(favoriteToggled(id))}>
            {contact.favorite ? '★ In favourites' : '☆ Add to favourites'}
          </button>
          <Link className="button primary" to={`/contacts/${id}/edit`}>Edit contact</Link>
          <button className="button danger" onClick={remove}>Delete contact</button>
        </div>
      </div>
    </section>
  );
}

export function ManageContactPage() {
  const { id } = useParams();
  const contact = useSelector((state) => selectContactById(state, id));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  if (id && !contact) return <NotFoundPage contact />;

  function save(values) {
    if (contact) {
      dispatch(contactUpdated({ id, changes: values }));
      navigate(`/contacts/${id}`);
    } else {
      const action = contactAdded(values);
      dispatch(action);
      navigate(`/contacts/${action.payload.id}`);
    }
  }

  return (
    <section className="detail-width">
      <Link className="back" to="/contacts">← All contacts</Link>
      <h1>{contact ? 'Edit contact' : 'Add a contact'}</h1>
      <ContactForm key={id ?? 'new'} contact={contact} onSave={save} />
    </section>
  );
}
