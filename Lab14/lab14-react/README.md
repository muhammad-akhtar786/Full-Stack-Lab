# CS-301L Lab 14 - BookShelf (Redux Toolkit + Forms + React Router)

A small library app that demonstrates:

- **Redux Toolkit**: `configureStore`, `createSlice`, `createSelector`, `createAsyncThunk`, `Provider`, `useSelector`, `useDispatch`
- **Forms**: controlled components, validation on blur/submit, a reusable `useForm` hook, accessible errors
- **React Router**: nested routes, `NavLink`, `Outlet`, URL params, search params, protected routes, redirect-back after login, 404

The graded [Contact Manager](lab14-contacts/README.md) is a separate Vite project inside this folder. See [Screenshots](screenshots/README.md) for the browser walkthrough.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build
```

Demo login: `admin@lab.com` / `Admin@123`

Install Redux DevTools in your browser to watch every action and state change.

## Structure

```
src/
  main.jsx                 Provider -> BrowserRouter -> App
  App.jsx                  route table
  store/                   store.js (makeStore), persist.js (localStorage)
  features/
    books/booksSlice.js    CRUD reducers + selectors
    wishlist/wishlistSlice.js
    auth/authSlice.js      createAsyncThunk login
  hooks/useForm.js         reusable controlled-form hook
  utils/bookForm.js        validation + value conversion
  components/              Layout, ProtectedRoute, Field, RadioGroup, BookForm, BookCard
  pages/                   Home, Books, BookDetails, AddBook, EditBook, Wishlist, Login, NotFound, Examples
  examples/                CounterDemo, FormDemos, RouterDemo
```

## Route table

| Path | Page | Access |
|------|------|--------|
| `/` | Home (stats) | public |
| `/books` | Books list + filters in URL (`?q=&genre=&available=1&sort=`) | public |
| `/books/:id` | Details | public |
| `/books/new` | Add book | login required |
| `/books/:id/edit` | Edit book | login required |
| `/wishlist` | Wishlist | public |
| `/login` | Login | public |
| `/examples/*` | Counter, forms, router demos | public |
| `*` | 404 | public |

## Ideas to extend

1. Add a `reviews` slice and show reviews on the details page.
2. Replace the fake login with a real call to your Lab 09/10 NestJS API.
3. Move the books list to `createAsyncThunk` + `fetch`.
4. Try React Hook Form + Zod instead of `useForm`.
