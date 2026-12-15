import { Link } from 'react-router-dom';

export default function NotFoundPage({ message = 'The page you are looking for does not exist.' }) {
  return (
    <section>
      <h1>404 - Not found</h1>
      <p>{message}</p>
      <Link className="btn" to="/">Go home</Link>
    </section>
  );
}
