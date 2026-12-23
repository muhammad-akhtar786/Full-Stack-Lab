import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="card">
      <h1>404 - Page Not Found</h1>
      <p className="muted">The URL you requested does not match any BugTracker view.</p>
      <div className="actions">
        <Link className="btn primary" to="/">
          Go to Dashboard
        </Link>
        <Link className="btn" to="/bugs">
          View Bugs
        </Link>
      </div>
    </section>
  );
}
