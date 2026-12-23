import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { ErrorBox, Loading } from '../components/Status';
import { SeverityBadge, StatusBadge } from '../components/Badges';

export default function DashboardPage() {
  const loader = useCallback((signal) => bugsApi.list({}, signal), []);
  const { data: bugs, loading, error, reload } = useFetch(loader);

  if (loading) return <Loading label="Loading dashboard..." />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  const counts = {
    total: bugs.length,
    open: bugs.filter((b) => b.status === 'open').length,
    'in-progress': bugs.filter((b) => b.status === 'in-progress').length,
    resolved: bugs.filter((b) => b.status === 'resolved').length,
  };

  const recentOpen = bugs.filter((b) => b.status !== 'resolved').slice(0, 4);

  return (
    <section>
      <div className="head">
        <div>
          <h1>Bug Tracker Dashboard</h1>
          <p className="muted">Live overview of reported software defects across sprints.</p>
        </div>
        <div className="actions">
          <Link className="btn primary" to="/bugs/new">
            + Report Bug
          </Link>
          <Link className="btn" to="/board">
            Open Sprint Board
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-total">
          <span className="muted">Total Bugs</span>
          <span className="stat-num">{counts.total}</span>
          <Link to="/bugs">View all bugs &rarr;</Link>
        </div>
        <div className="stat-card stat-open">
          <span className="muted">Open</span>
          <span className="stat-num">{counts.open}</span>
          <Link to="/bugs?status=open">Filter open &rarr;</Link>
        </div>
        <div className="stat-card stat-progress">
          <span className="muted">In Progress</span>
          <span className="stat-num">{counts['in-progress']}</span>
          <Link to="/bugs?status=in-progress">Filter in progress &rarr;</Link>
        </div>
        <div className="stat-card stat-resolved">
          <span className="muted">Resolved</span>
          <span className="stat-num">{counts.resolved}</span>
          <Link to="/bugs?status=resolved">Filter resolved &rarr;</Link>
        </div>
      </div>

      <div className="card">
        <div className="head">
          <h2>Active Bugs Requiring Attention</h2>
          <Link to="/bugs">See full list</Link>
        </div>
        {recentOpen.length === 0 ? (
          <p className="muted">All reported bugs are currently resolved.</p>
        ) : (
          <table className="tbl">
            <thead>
              <tr>
                <th>Title</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Assignee</th>
                <th>Sprint</th>
              </tr>
            </thead>
            <tbody>
              {recentOpen.map((b) => (
                <tr key={b.id}>
                  <td>
                    <Link to={`/bugs/${b.id}`}>{b.title}</Link>
                  </td>
                  <td>
                    <SeverityBadge severity={b.severity} />
                  </td>
                  <td>
                    <StatusBadge status={b.status} />
                  </td>
                  <td>{b.assignee}</td>
                  <td>Sprint {b.sprint}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
