import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import Card from './ui/Card';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';
import UserCard from './UserCard';

const HARDCODED_USER = {
  id: 'hardcoded-1',
  name: 'Guest User (No Address)',
  email: 'guest@example.com',
};

export default function UsersSection() {
  const { data: users, loading, error, refetch } = useFetch(`${API_URL}/users`);

  return (
    <Card title="Users">
      {loading && <Spinner label="Loading users..." />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '1rem',
          }}
        >
          <UserCard user={HARDCODED_USER} />
          {(users ?? []).map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </Card>
  );
}
