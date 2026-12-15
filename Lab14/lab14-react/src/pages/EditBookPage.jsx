import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import BookForm from '../components/BookForm';
import { bookUpdated, selectBookById } from '../features/books/booksSlice';
import { bookToFormValues, formValuesToBook } from '../utils/bookForm';
import NotFoundPage from './NotFoundPage';

export default function EditBookPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const book = useSelector((s) => selectBookById(s, id));

  if (!book) return <NotFoundPage message={`No book with id "${id}".`} />;

  function handleSubmit(values) {
    dispatch(bookUpdated({ id, changes: formValuesToBook(values) }));
    navigate(`/books/${id}`);
  }

  return (
    <section>
      <h1>Edit: {book.title}</h1>
      <BookForm initialValues={bookToFormValues(book)} submitLabel="Save changes" onSubmit={handleSubmit} />
    </section>
  );
}
