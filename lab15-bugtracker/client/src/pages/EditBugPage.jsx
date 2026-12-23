import { useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { bugsApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import BugForm from '../components/BugForm';
import { ErrorBox, Loading } from '../components/Status';

export default function EditBugPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const loader = useCallback((signal) => bugsApi.get(id, signal), [id]);
  const { data: bug, loading, error, reload } = useFetch(loader);

  if (loading) return <Loading label="Loading bug..." />;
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

  async function handleSubmit(values) {
    await bugsApi.update(id, values);
    navigate(`/bugs/${id}`);
  }

  return (
    <section>
      <p>
        <Link to={`/bugs/${id}`}>&larr; Back to details</Link>
      </p>
      <h1>Edit Bug #{id}</h1>
      <BugForm initial={bug} submitLabel="Save changes" onSubmit={handleSubmit} />
    </section>
  );
}
