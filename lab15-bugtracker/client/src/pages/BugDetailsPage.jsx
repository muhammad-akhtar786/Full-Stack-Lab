import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { ErrorBox, Loading } from '../components/Status';
import { SeverityBadge, StatusBadge } from '../components/Badges';

export default function BugDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [actionError, setActionError] = useState(null);

  const loader = useCallback((signal) => bugsApi.get(id, signal), [id]);
  const { data: bug, loading, error, reload } = useFetch(loader);

  if (loading) return <Loading label="Loading bug details..." />;
  if (error?.status === 404) {
    return (
      <section className="card">
        <h1>Bug not found</h1>
        <p className="muted">{error.message}</p>
        <Link className="btn" to="/bugs">
          Back to bugs
        </Link>
      </section>
    );
  }
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  async function handleDelete() {
    if (!window.confirm(`Delete bug "${bug.title}"?`)) return;
    setActionError(null);
    try {
      await bugsApi.remove(bug.id);
      navigate('/bugs');
    } catch (err) {
      setActionError(err);
    }
  }

  return (
    <article className="card">
      <p>
        <Link to="/bugs">&larr; All bugs</Link>
      </p>
      <h1>
        #{bug.id} {bug.title}
      </h1>

      <dl className="details">
        <dt>Severity</dt>
        <dd>
          <SeverityBadge severity={bug.severity} />
        </dd>
        <dt>Status</dt>
        <dd>
          <StatusBadge status={bug.status} />
        </dd>
        <dt>Assignee</dt>
        <dd>{bug.assignee}</dd>
        <dt>Sprint</dt>
        <dd>Sprint {bug.sprint}</dd>
        <dt>Reported at</dt>
        <dd>{new Date(bug.createdAt).toLocaleString()}</dd>
      </dl>

      <h3>Description</h3>
      <p>{bug.description || <em className="muted">No description provided.</em>}</p>

      {actionError ? <ErrorBox error={actionError} /> : null}

      <div className="actions">
        <Link className="btn primary" to={`/bugs/${bug.id}/edit`}>
          Edit bug
        </Link>
        <button className="btn danger" type="button" onClick={handleDelete}>
          Delete bug
        </button>
      </div>
    </article>
  );
}
