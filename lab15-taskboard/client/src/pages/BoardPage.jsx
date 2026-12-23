import { useCallback, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { tasksApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { ErrorBox, Loading } from '../components/Status';

const COLUMNS = [
  { key: 'todo', title: 'To do' },
  { key: 'in-progress', title: 'In progress' },
  { key: 'done', title: 'Done' },
];

// A tiny Scrum / Kanban sprint board driven by the REST API
export default function BoardPage() {
  const [params, setParams] = useSearchParams();
  const sprint = params.get('sprint') ?? '1';
  // key={sprint}: switching sprint starts a fresh board (no stale tickets)
  return <SprintBoard key={sprint} sprint={sprint} onSprintChange={(n) => setParams({ sprint: n })} />;
}

function SprintBoard({ sprint, onSprintChange }) {
  const loader = useCallback((signal) => tasksApi.list({ sprint }, signal), [sprint]);
  const { data: tasks, loading, error, reload } = useFetch(loader);
  const [moveError, setMoveError] = useState(null);

  async function move(task, status) {
    setMoveError(null);
    try {
      await tasksApi.patch(task.id, { status }); // PATCH only the changed field
      reload();
    } catch (err) {
      setMoveError(err);
    }
  }

  const total = tasks?.reduce((s, t) => s + t.points, 0) ?? 0;
  const done = tasks?.filter((t) => t.status === 'done').reduce((s, t) => s + t.points, 0) ?? 0;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <section>
      <div className="head">
        <h1>Sprint board</h1>
        <label>Sprint
          <select value={sprint} onChange={(e) => onSprintChange(e.target.value)}>
            {[1, 2, 3].map((n) => <option key={n} value={n}>Sprint {n}</option>)}
          </select>
        </label>
      </div>
      {loading && !tasks ? <Loading /> : error ? <ErrorBox error={error} onRetry={reload} /> : (
        <>
          <p aria-live="polite">Progress: <strong>{done}/{total}</strong> story points done ({percent}%)</p>
          <progress max="100" value={percent} aria-label="Sprint progress" />
          {moveError ? <ErrorBox error={moveError} /> : null}
          <div className="board">
            {COLUMNS.map((col, i) => {
              const items = tasks.filter((t) => t.status === col.key);
              return (
                <section key={col.key} className="column" aria-label={col.title}>
                  <h2>{col.title} <span className="badge">{items.length}</span></h2>
                  {items.map((t) => (
                    <article key={t.id} className="ticket">
                      <Link to={`/tasks/${t.id}`}>{t.title}</Link>
                      <div className="meta"><span className={`pill ${t.priority}`}>{t.priority}</span> {t.points} pts</div>
                      <div className="actions tight">
                        {i > 0 ? <button className="btn small" onClick={() => move(t, COLUMNS[i - 1].key)}>&larr; {COLUMNS[i - 1].title}</button> : null}
                        {i < COLUMNS.length - 1 ? <button className="btn small" onClick={() => move(t, COLUMNS[i + 1].key)}>{COLUMNS[i + 1].title} &rarr;</button> : null}
                      </div>
                    </article>
                  ))}
                  {items.length === 0 ? <p className="muted">Nothing here</p> : null}
                </section>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
