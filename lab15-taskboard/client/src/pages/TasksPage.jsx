import { useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { tasksApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { ErrorBox, Loading } from '../components/Status';

export default function TasksPage() {
  const [params, setParams] = useSearchParams();
  const status = params.get('status') ?? '';
  const priority = params.get('priority') ?? '';
  const q = params.get('q') ?? '';

  // the query string of the PAGE becomes the query string of the API call
  const loader = useCallback((signal) => tasksApi.list({ status, priority, q }, signal), [status, priority, q]);
  const { data: tasks, loading, error, reload } = useFetch(loader);

  function update(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value); else next.delete(name);
    setParams(next, { replace: true });
  }

  return (
    <section>
      <div className="head"><h1>Tasks</h1><Link className="btn primary" to="/tasks/new">+ New task</Link></div>
      <div className="filters">
        <label>Search <input type="search" value={q} onChange={(e) => update('q', e.target.value)} /></label>
        <label>Status
          <select value={status} onChange={(e) => update('status', e.target.value)}>
            <option value="">All</option><option value="todo">To do</option>
            <option value="in-progress">In progress</option><option value="done">Done</option>
          </select>
        </label>
        <label>Priority
          <select value={priority} onChange={(e) => update('priority', e.target.value)}>
            <option value="">All</option><option value="low">Low</option>
            <option value="medium">Medium</option><option value="high">High</option>
          </select>
        </label>
      </div>
      {loading ? <Loading /> : error ? <ErrorBox error={error} onRetry={reload} /> : tasks.length === 0 ? (
        <p>No tasks match.</p>
      ) : (
        <table className="tbl">
          <thead><tr><th>Title</th><th>Sprint</th><th>Priority</th><th>Status</th><th>Pts</th></tr></thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.id}>
                <td><Link to={`/tasks/${t.id}`}>{t.title}</Link></td>
                <td>{t.sprint}</td>
                <td><span className={`pill ${t.priority}`}>{t.priority}</span></td>
                <td>{t.status}</td>
                <td>{t.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
