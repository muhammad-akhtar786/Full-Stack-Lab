import { createSlice, createSelector } from '@reduxjs/toolkit';
import { selectAllBooks, bookRemoved } from '../books/booksSlice';

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: [], // array of book ids
  reducers: {
    wishlistToggled(state, action) {
      const id = action.payload;
      const index = state.indexOf(id);
      if (index === -1) state.push(id);
      else state.splice(index, 1);
    },
    wishlistCleared: () => [],
  },
  extraReducers: (builder) => {
    // React to an action defined in ANOTHER slice
    builder.addCase(bookRemoved, (state, action) => state.filter((id) => id !== action.payload));
  },
});

export const { wishlistToggled, wishlistCleared } = wishlistSlice.actions;
export default wishlistSlice.reducer;

export const selectWishlistIds = (state) => state.wishlist;
export const selectIsInWishlist = (state, id) => state.wishlist.includes(id);
export const selectWishlistBooks = createSelector(
  [selectAllBooks, selectWishlistIds],
  (books, ids) => books.filter((b) => ids.includes(b.id)),
);
