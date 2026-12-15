import assert from 'node:assert/strict';
import reducer, { contactAdded, contactUpdated, contactRemoved, favoriteToggled } from '../src/features/contacts/contactsSlice.js';

const initial = reducer(undefined, { type: 'check/init' });
const add = contactAdded({
  name: 'Ali Raza', email: 'ali@example.com', phone: '0301-7654321',
  city: 'Lahore', group: 'Work', favorite: false, notes: '',
});

function verify(state, action, expected) {
  const snapshot = structuredClone(state);
  const first = reducer(state, action);
  const second = reducer(state, action);
  assert.deepEqual(first, second, action.type + ' is deterministic');
  assert.deepEqual(state, snapshot, action.type + ' preserves the input state');
  assert.deepEqual(first, expected);
  console.log('PASS', action.type);
  return first;
}

const added = verify(initial, add, [...initial, add.payload]);
const id = add.payload.id;
const update = contactUpdated({ id, changes: { city: 'Islamabad' } });
const updated = verify(added, update, [...initial, { ...add.payload, city: 'Islamabad' }]);
const toggled = verify(updated, favoriteToggled(id), [...initial, { ...add.payload, city: 'Islamabad', favorite: true }]);
verify(toggled, contactRemoved(id), initial);
