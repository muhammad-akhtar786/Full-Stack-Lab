const KEY = 'bookshelf-state';

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    const saved = JSON.parse(raw);
    return {
      books: saved.books,
      wishlist: saved.wishlist,
      auth: { user: saved.user ?? null, status: 'idle', error: null },
    };
  } catch {
    return undefined; // corrupted or unavailable storage -> start fresh
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ books: state.books, wishlist: state.wishlist, user: state.auth.user }),
    );
  } catch {
    /* storage full or blocked: ignore */
  }
}
