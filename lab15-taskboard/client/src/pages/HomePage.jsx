import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section>
      <h1>TaskBoard</h1>
      <p className="muted">React frontend + Express REST API + Agile sprint board + GitHub Actions CI.</p>
      <p>
        <Link className="btn primary" to="/board">Open sprint board</Link>{' '}
        <Link className="btn" to="/tasks">All tasks</Link>
      </p>
    </section>
  );
}
