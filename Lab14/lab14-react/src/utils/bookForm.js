export const GENRES = ['Programming', 'Fiction', 'History', 'Science', 'Self-help', 'Psychology', 'Other'];
export const FORMATS = ['Paperback', 'Hardcover', 'eBook'];

export const emptyBook = {
  title: '', author: '', genre: '', year: '', pages: '', rating: '',
  format: '', description: '', available: true,
};

export function validateBook(v) {
  const e = {};
  const title = v.title.trim();
  const author = v.author.trim();
  const thisYear = new Date().getFullYear();

  if (!title) e.title = 'Title is required';
  else if (title.length < 2) e.title = 'Title must be at least 2 characters';
  else if (title.length > 100) e.title = 'Title must be at most 100 characters';

  if (!author) e.author = 'Author is required';
  else if (author.length < 2) e.author = 'Author must be at least 2 characters';
  else if (author.length > 60) e.author = 'Author must be at most 60 characters';

  if (!v.genre) e.genre = 'Please choose a genre';

  if (v.year === '') e.year = 'Year is required';
  else if (!Number.isInteger(Number(v.year))) e.year = 'Year must be a whole number';
  else if (Number(v.year) < 1000 || Number(v.year) > thisYear) e.year = `Year must be between 1000 and ${thisYear}`;

  if (v.pages === '') e.pages = 'Pages is required';
  else if (!Number.isInteger(Number(v.pages)) || Number(v.pages) < 1 || Number(v.pages) > 5000)
    e.pages = 'Pages must be a whole number from 1 to 5000';

  if (v.rating === '') e.rating = 'Rating is required';
  else if (Number.isNaN(Number(v.rating)) || Number(v.rating) < 0 || Number(v.rating) > 5)
    e.rating = 'Rating must be between 0 and 5';

  if (!v.format) e.format = 'Please select a format';
  if (v.description.length > 300) e.description = 'Description must be at most 300 characters';
  return e;
}

// Form inputs always give strings; the store wants proper types
export function formValuesToBook(v) {
  return {
    title: v.title.trim(),
    author: v.author.trim(),
    genre: v.genre,
    year: Number(v.year),
    pages: Number(v.pages),
    rating: Number(v.rating),
    format: v.format,
    description: v.description.trim(),
    available: v.available,
  };
}

export function bookToFormValues(b) {
  return {
    title: b.title, author: b.author, genre: b.genre, year: String(b.year),
    pages: String(b.pages), rating: String(b.rating), format: b.format,
    description: b.description ?? '', available: b.available,
  };
}
