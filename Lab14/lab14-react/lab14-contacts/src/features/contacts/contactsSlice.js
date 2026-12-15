import { createSelector, createSlice, nanoid } from '@reduxjs/toolkit';
import { groups, seedContacts } from '../../data/contacts.js';

const contacts = createSlice({
  name: 'contacts',
  initialState: seedContacts,
  reducers: {
    contactAdded: {
      prepare(contact) {
        return { payload: { ...contact, id: nanoid() } };
      },
      reducer(state, { payload }) {
        state.push(payload);
      },
    },
    contactUpdated(state, { payload: { id, changes } }) {
      const contact = state.find((item) => item.id === id);
      if (contact) Object.assign(contact, changes, { id });
    },
    contactRemoved(state, { payload: id }) {
      return state.filter((contact) => contact.id !== id);
    },
    favoriteToggled(state, { payload: id }) {
      const contact = state.find((item) => item.id === id);
      if (contact) contact.favorite = !contact.favorite;
    },
  },
});

export const { contactAdded, contactUpdated, contactRemoved, favoriteToggled } = contacts.actions;
export default contacts.reducer;

export const selectAllContacts = (state) => state.contacts;
export const selectContactById = (state, id) => state.contacts.find((contact) => contact.id === id);

export const selectCities = createSelector([selectAllContacts], (contacts) => {
  return [...new Set(contacts.map((contact) => contact.city))].sort();
});

export const selectStats = createSelector([selectAllContacts], (contacts) => {
  const byGroup = Object.fromEntries(groups.map((group) => [group, 0]));
  let favorites = 0;

  for (const contact of contacts) {
    byGroup[contact.group] += 1;
    if (contact.favorite) favorites += 1;
  }

  return { total: contacts.length, favorites, byGroup };
});
