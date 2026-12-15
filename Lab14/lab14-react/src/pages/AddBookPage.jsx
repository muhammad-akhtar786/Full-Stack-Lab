import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import BookForm from '../components/BookForm';
import { bookAdded } from '../features/books/booksSlice';
import { emptyBook, formValuesToBook } from '../utils/bookForm';

export default function AddBookPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(values) {
    const action = dispatch(bookAdded(formValuesToBook(values)));
    navigate(`/books/${action.payload.id}`);
  }

  return (
    <section>
      <h1>Add a book</h1>
      <BookForm initialValues={emptyBook} submitLabel="Add book" onSubmit={handleSubmit} />
    </section>
  );
}
