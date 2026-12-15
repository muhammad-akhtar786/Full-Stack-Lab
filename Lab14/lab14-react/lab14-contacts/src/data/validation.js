import { cities, groups } from './contacts.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const notesLimit = 200;

export function validateContact(values) {
  const errors = {};
  const name = values.name.trim();
  if (name.length < 2 || name.length > 50) errors.name = 'Enter a name between 2 and 50 characters.';
  if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!/^03[0-9]{2}-[0-9]{7}$/.test(values.phone.trim())) errors.phone = 'Use the format 0300-1234567.';
  if (!cities.includes(values.city)) errors.city = 'Select a city.';
  if (!groups.includes(values.group)) errors.group = 'Select a group.';
  if (values.notes.length > notesLimit) errors.notes = 'Notes must be 200 characters or fewer.';
  return errors;
}

export function validateLogin(values) {
  const errors = {};
  if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!values.password) errors.password = 'Enter your password.';
  return errors;
}
