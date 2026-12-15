import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BookDetailsPage from './pages/BookDetailsPage';
import AddBookPage from './pages/AddBookPage';
import EditBookPage from './pages/EditBookPage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import ExamplesPage from './pages/ExamplesPage';
import CounterDemo from './examples/CounterDemo';
import FormDemos from './examples/FormDemos';
import { RouterDemoIndex, RouterDemoTopic } from './examples/RouterDemo';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="books" element={<BooksPage />} />
        {/* protected group: needs a logged-in user. "books/new" outranks "books/:id" */}
        <Route element={<ProtectedRoute />}>
          <Route path="books/new" element={<AddBookPage />} />
          <Route path="books/:id/edit" element={<EditBookPage />} />
        </Route>
        <Route path="books/:id" element={<BookDetailsPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="examples" element={<ExamplesPage />}>
          <Route index element={<p>Pick an example above.</p>} />
          <Route path="counter" element={<CounterDemo />} />
          <Route path="forms" element={<FormDemos />} />
          <Route path="router" element={<RouterDemoIndex />} />
          <Route path="router/:topic" element={<RouterDemoTopic />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
