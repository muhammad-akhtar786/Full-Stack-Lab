import { useCallback, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { ErrorBox, Loading } from '../components/Status';
import { SeverityBadge } from '../components/Badges';

const COLUMNS = [
  { key: 'open', title: 'Open' },
  { key: 'in-progress', title: 'In Progress' },
  { key: 'resolved', title: 'Resolved' },
];

export default function BoardPage() {
  const [params, setParams] = useSearchParams();
  const sprint = params.get('sprint') ?? '1';

  return (
    <SprintBoard
      key={sprint}
      sprint={sprint}
      onSprintChange={(nextSprint) => setParams({ sprint: nextSprint })}
    />
  );
}

function SprintBoard({ sprint, onSprintChange }) {
  const loader = useCallback((signal) => bugsApi.list({ sprint }, signal), [sprint]);
  const { data: bugs, loading, error, reload } = useFetch(loader);
  const [moveError, setMoveError] = useState(null);

  async function moveBug(bug, status) {
    setMoveError(null);
    try {
      await bugsApi.patch(bug.id, { status });
      reload();
    } catch (err) {
      setMoveError(err);
    }
  }

  const total = bugs?.length ?? 0;
  const resolved = bugs?.filter((b) => b.status === 'resolved').length ?? 0;
  const percent = total ? Math.round((resolved / total) * 100) : 0;

  return (
    <section>
      <div className="head">
        <h1>Sprint Board</h1>
        <label>
          Sprint{' '}
          <select value={sprint} onChange={(e) => onSprintChange(e.target.value)}>
            {[1, 2, 3].map((n) => (
              <option key={n} value={n}>
                Sprint {n}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading && !bugs ? (
        <Loading label="Loading sprint board..." />
      ) : error ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : (
        <>
          <p aria-live="polite">
            Resolution progress: <strong>{resolved}/{total}</strong> bugs resolved ({percent}%)
          </p>
          <progress max="100" value={percent} aria-label="Sprint resolution progress" />
          {moveError ? <ErrorBox error={moveError} /> : null}

          {total === 0 ? (
            <div className="card" style={{ marginTop: '1rem' }}>
              <p className="muted">No bugs assigned to Sprint {sprint}.</p>
            </div>
          ) : (
            <div className="board">
              {COLUMNS.map((col, idx) => {
                const items = bugs.filter((b) => b.status === col.key);
                return (
                  <section key={col.key} className="column" aria-label={col.title}>
                    <h2>
                      {col.title} <span className="badge">{items.length}</span>
                    </h2>
                    {items.map((bug) => (
                      <article key={bug.id} className="ticket">
                        <Link className="ticket-title" to={`/bugs/${bug.id}`}>
                          #{bug.id} {bug.title}
                        </Link>
                        <div className="meta">
                          <SeverityBadge severity={bug.severity} />
                          <span>{bug.assignee}</span>
                        </div>
                        <div className="actions tight">
                          {idx > 0 ? (
                            <button
                              className="btn small"
                              type="button"
                              onClick={() => moveBug(bug, COLUMNS[idx - 1].key)}
                            >
                              &larr; {COLUMNS[idx - 1].title}
                            </button>
                          ) : null}
                          {idx < COLUMNS.length - 1 ? (
                            <button
                              className="btn small"
                              type="button"
                              onClick={() => moveBug(bug, COLUMNS[idx + 1].key)}
                            >
                              {COLUMNS[idx + 1].title} &rarr;
                            </button>
                          ) : null}
                        </div>
                      </article>
                    ))}
                    {items.length === 0 ? <p className="muted">No bugs here</p> : null}
                  </section>
                );
              })}
            </div>
          )}
        </>
      )}
    </section>
  );
}
