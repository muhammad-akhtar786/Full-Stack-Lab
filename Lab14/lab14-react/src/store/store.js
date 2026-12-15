import { configureStore } from '@reduxjs/toolkit';
import booksReducer from '../features/books/booksSlice';
import wishlistReducer from '../features/wishlist/wishlistSlice';
import authReducer from '../features/auth/authSlice';
import { loadState, saveState } from './persist';

// A factory makes the store easy to create fresh in tests
export function makeStore(preloadedState) {
  return configureStore({
    reducer: { books: booksReducer, wishlist: wishlistReducer, auth: authReducer },
    preloadedState,
  });
}

export const store = makeStore(loadState());

store.subscribe(() => saveState(store.getState()));
