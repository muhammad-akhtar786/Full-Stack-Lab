import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';

export default function PostComments({ postId }) {
  const {
    data: comments,
    loading,
    error,
    refetch,
  } = useFetch(`${API_URL}/posts/${postId}/comments`);

  if (loading) return <Spinner label="Loading comments..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div style={{ marginTop: '0.75rem' }}>
      <h5 style={{ margin: '0 0 0.5rem', fontSize: '0.9rem', color: '#334155' }}>
        Comments ({(comments ?? []).length})
      </h5>
      <ul
        style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem',
        }}
      >
        {(comments ?? []).map((comment) => (
          <li
            key={comment.id}
            style={{
              padding: '0.5rem 0.75rem',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              fontSize: '0.85rem',
            }}
          >
            <div style={{ fontWeight: 600, color: '#0f172a' }}>{comment.name}</div>
            <div style={{ color: '#64748b' }}>{comment.email}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
