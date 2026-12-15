import { createSlice, createSelector, nanoid } from '@reduxjs/toolkit';
import { seedBooks } from '../../data/seedBooks';

const booksSlice = createSlice({
  name: 'books',
  initialState: seedBooks,
  reducers: {
    bookAdded: {
      // "prepare" runs BEFORE the reducer: the right place for random ids / dates
      prepare(book) {
        return { payload: { ...book, id: nanoid() } };
      },
      reducer(state, action) {
        state.push(action.payload); // Immer lets us "mutate" safely
      },
    },
    bookUpdated(state, action) {
      const { id, changes } = action.payload;
      const book = state.find((b) => b.id === id);
      if (book) Object.assign(book, changes);
    },
    bookRemoved(state, action) {
      return state.filter((b) => b.id !== action.payload);
    },
    availabilityToggled(state, action) {
      const book = state.find((b) => b.id === action.payload);
      if (book) book.available = !book.available;
    },
  },
});

export const { bookAdded, bookUpdated, bookRemoved, availabilityToggled } = booksSlice.actions;
export default booksSlice.reducer;

// ---- Selectors ----
export const selectAllBooks = (state) => state.books;
export const selectBookById = (state, id) => state.books.find((b) => b.id === id);

export const selectGenres = createSelector([selectAllBooks], (books) =>
  [...new Set(books.map((b) => b.genre))].sort(),
);

export const selectStats = createSelector([selectAllBooks], (books) => {
  const total = books.length;
  const available = books.filter((b) => b.available).length;
  const avgRating = total ? books.reduce((sum, b) => sum + Number(b.rating), 0) / total : 0;
  return { total, available, borrowed: total - available, avgRating: avgRating.toFixed(1) };
});
