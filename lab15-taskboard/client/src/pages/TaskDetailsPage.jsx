import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { tasksApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import { ErrorBox, Loading } from '../components/Status';

export default function TaskDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [actionError, setActionError] = useState(null);
  const loader = useCallback((signal) => tasksApi.get(id, signal), [id]);
  const { data: task, loading, error } = useFetch(loader);

  if (loading) return <Loading />;
  if (error?.status === 404) return <section><h1>Task not found</h1><p>{error.message}</p><Link to="/tasks">Back to tasks</Link></section>;
  if (error) return <ErrorBox error={error} />;

  async function handleDelete() {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await tasksApi.remove(task.id);
      navigate('/tasks');
    } catch (err) {
      setActionError(err);
    }
  }

  return (
    <article>
      <p><Link to="/tasks">&larr; All tasks</Link></p>
      <h1>{task.title}</h1>
      <dl className="details">
        <dt>Status</dt><dd>{task.status}</dd>
        <dt>Priority</dt><dd>{task.priority}</dd>
        <dt>Sprint</dt><dd>{task.sprint}</dd>
        <dt>Story points</dt><dd>{task.points}</dd>
        <dt>Created</dt><dd>{new Date(task.createdAt).toLocaleString()}</dd>
      </dl>
      <p>{task.description || <em className="muted">No description</em>}</p>
      {actionError ? <ErrorBox error={actionError} /> : null}
      <div className="actions">
        <Link className="btn" to={`/tasks/${task.id}/edit`}>Edit</Link>
        <button className="btn danger" onClick={handleDelete}>Delete</button>
      </div>
    </article>
  );
}
