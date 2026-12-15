import { configureStore } from '@reduxjs/toolkit';
import authReducer, { initialAuthState } from '../features/auth/authSlice.js';
import contactsReducer from '../features/contacts/contactsSlice.js';

const storageKey = 'lab14-contacts-state';

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return undefined;
    return {
      contacts: Array.isArray(saved.contacts) ? saved.contacts : undefined,
      auth: { ...initialAuthState, user: saved.user ?? null },
    };
  } catch {
    return undefined;
  }
}

export function makeStore(preloadedState) {
  return configureStore({
    reducer: { contacts: contactsReducer, auth: authReducer },
    preloadedState,
    devTools: { name: 'Lab 14 Contact Manager' },
  });
}

export const store = makeStore(loadState());

store.subscribe(() => {
  try {
    const { contacts, auth: { user } } = store.getState();
    localStorage.setItem(storageKey, JSON.stringify({ contacts, user }));
  } catch {
    // The app can still work for the current session when storage is unavailable.
  }
});
