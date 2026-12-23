import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { ErrorBox, Loading } from '../components/Status';
import { SeverityBadge, StatusBadge } from '../components/Badges';

export default function BugsPage() {
  const [params, setParams] = useSearchParams();
  const status = params.get('status') ?? '';
  const severity = params.get('severity') ?? '';
  const q = params.get('q') ?? '';

  const loader = useCallback(
    (signal) => bugsApi.list({ status, severity, q }, signal),
    [status, severity, q],
  );
  const { data: bugs, loading, error, reload } = useFetch(loader);

  function updateFilter(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  return (
    <section>
      <div className="head">
        <h1>Bugs</h1>
        <Link className="btn primary" to="/bugs/new">
          + Report Bug
        </Link>
      </div>

      <div className="filters">
        <label>
          Search title
          <input
            type="search"
            placeholder="Search by title..."
            value={q}
            onChange={(e) => updateFilter('q', e.target.value)}
          />
        </label>

        <label>
          Status
          <select value={status} onChange={(e) => updateFilter('status', e.target.value)}>
            <option value="">All statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </label>

        <label>
          Severity
          <select value={severity} onChange={(e) => updateFilter('severity', e.target.value)}>
            <option value="">All severities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </label>
      </div>

      {loading ? (
        <Loading label="Loading bugs..." />
      ) : error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : bugs.length === 0 ? (
        <div className="card">
          <p className="muted">No bugs match the selected filters.</p>
        </div>
      ) : (
        <table className="tbl">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Assignee</th>
              <th>Sprint</th>
            </tr>
          </thead>
          <tbody>
            {bugs.map((bug) => (
              <tr key={bug.id}>
                <td>#{bug.id}</td>
                <td>
                  <Link to={`/bugs/${bug.id}`}>{bug.title}</Link>
                </td>
                <td>
                  <SeverityBadge severity={bug.severity} />
                </td>
                <td>
                  <StatusBadge status={bug.status} />
                </td>
                <td>{bug.assignee}</td>
                <td>Sprint {bug.sprint}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
