import { useState } from 'react';
import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import Button from './ui/Button';
import ErrorMessage from './ui/ErrorMessage';
import SearchBar from './ui/SearchBar';
import Spinner from './ui/Spinner';
import UserCard from './UserCard';
import styles from './UserList.module.css';

function UserList({ favorites, onToggleFavorite, onSelect }) {
  // 1. Data from the API
  const { data: users, loading, error, refetch } = useFetch(`${API_URL}/users`);

  // 2. Local UI state
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // 3. Loading and error screens (all hooks were called BEFORE these returns)
  if (loading) return <Spinner label="Loading users..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  // 4. Derived data: calculated on every render, NOT stored in state
  const text = query.trim().toLowerCase();
  const visibleUsers = users.filter((user) => {
    const matchesText = user.name.toLowerCase().includes(text) || user.email.toLowerCase().includes(text);
    const matchesFavorite = !onlyFavorites || favorites.includes(user.id);
    return matchesText && matchesFavorite;
  });

  return (
    <div>
      <div className={styles.controls}>
        <SearchBar value={query} onChange={setQuery} label="Search users" placeholder="Name or email" />
        <Button
          variant={onlyFavorites ? 'primary' : 'secondary'}
          aria-pressed={onlyFavorites}
          onClick={() => setOnlyFavorites((current) => !current)}
        >
          {onlyFavorites ? 'Showing favorites only' : 'Show favorites only'}
        </Button>
      </div>

      <p className={styles.count}>
        Showing {visibleUsers.length} of {users.length} users
      </p>

      {visibleUsers.length === 0 ? (
        <p>No users match your search.</p>
      ) : (
        <div className={styles.grid}>
          {visibleUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isFavorite={favorites.includes(user.id)}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserList;
