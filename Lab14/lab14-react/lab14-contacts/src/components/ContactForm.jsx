import { useId } from 'react';
import { Link } from 'react-router-dom';
import { cities, groups } from '../data/contacts.js';
import { notesLimit, validateContact } from '../data/validation.js';
import { useForm } from '../hooks/useForm.js';
import FormField from './FormField.jsx';

const emptyContact = { name: '', email: '', phone: '', city: '', group: '', favorite: false, notes: '' };

export default function ContactForm({ contact, onSave }) {
  const { values, errors, touched, handleChange, handleBlur, handleSubmit, reset } =
    useForm(contact ?? emptyContact, validateContact);
  const groupErrorId = useId();
  const errorFor = (name) => touched[name] ? errors[name] : undefined;
  const groupError = errorFor('group');

  function inputProps(name) {
    return { name, value: values[name], onChange: handleChange, onBlur: handleBlur };
  }

  function save(values) {
    const { name, email, phone, city, group, favorite, notes } = values;
    onSave({ name: name.trim(), email: email.trim(), phone: phone.trim(), city, group, favorite: Boolean(favorite), notes: notes.trim() });
  }

  return (
    <form className="panel form" noValidate onSubmit={handleSubmit(save)} onReset={(event) => {
      event.preventDefault();
      reset();
    }}>
      <div className="form-row">
        <FormField label="Name" error={errorFor('name')}>
          {(props) => <input {...props} {...inputProps('name')} autoComplete="name" required />}
        </FormField>
        <FormField label="Email" error={errorFor('email')}>
          {(props) => <input {...props} {...inputProps('email')} type="email" autoComplete="email" required />}
        </FormField>
        <FormField label="Phone" error={errorFor('phone')} hint="Format 0300-1234567">
          {(props) => <input {...props} {...inputProps('phone')} type="text" inputMode="tel" autoComplete="tel" required />}
        </FormField>
        <FormField label="City" error={errorFor('city')}>
          {(props) => (
            <select {...props} {...inputProps('city')} required>
              <option value="">Select a city</option>
              {cities.map((city) => <option key={city}>{city}</option>)}
            </select>
          )}
        </FormField>
      </div>
      <fieldset>
        <legend>Group</legend>
        <div className="choices">
          {groups.map((group) => (
            <label key={group} className="choice">
              <input type="radio" name="group" value={group} checked={values.group === group}
                onChange={handleChange} onBlur={(event) => {
                  if (!event.currentTarget.closest('fieldset').contains(event.relatedTarget)) handleBlur(event);
                }} required aria-invalid={groupError ? true : undefined}
                aria-describedby={groupError ? groupErrorId : undefined} />
              {group}
            </label>
          ))}
        </div>
        {groupError && <small className="error" id={groupErrorId} role="alert">{groupError}</small>}
      </fieldset>
      <label className="choice">
        <input type="checkbox" name="favorite" checked={values.favorite} onChange={handleChange} />
        Favourite
      </label>
      <FormField label="Notes" error={errorFor('notes')} hint={`${values.notes.length}/${notesLimit}`}>
        {(props) => <textarea {...props} {...inputProps('notes')} maxLength={notesLimit} rows={3} />}
      </FormField>
      <div className="actions">
        <button className="button primary" type="submit">{contact ? 'Save changes' : 'Add contact'}</button>
        <button className="button" type="reset">Reset</button>
        <Link className="button quiet" to={contact ? `/contacts/${contact.id}` : '/contacts'}>Cancel</Link>
      </div>
    </form>
  );
}
