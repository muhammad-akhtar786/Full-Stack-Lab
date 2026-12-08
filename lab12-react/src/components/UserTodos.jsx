import { useState } from 'react';
import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import Button from './ui/Button';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';
import styles from './UserTodos.module.css';

const FILTERS = ['all', 'pending', 'done'];

function UserTodos({ userId }) {
  const { data: todos, loading, error, refetch } = useFetch(`${API_URL}/users/${userId}/todos`);
  const [filter, setFilter] = useState('all');
  // Object state: { [todoId]: true/false } holds the changes made by the user on this screen
  const [overrides, setOverrides] = useState({});

  if (loading) return <Spinner label="Loading todos..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  // The local change wins over the value from the API
  const isDone = (todo) => overrides[todo.id] ?? todo.completed;

  const toggle = (todo) => {
    setOverrides((current) => ({ ...current, [todo.id]: !isDone(todo) })); // copy, then change
  };

  // Derived values (no extra state needed)
  const doneCount = todos.filter(isDone).length;
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'done') return isDone(todo);
    if (filter === 'pending') return !isDone(todo);
    return true;
  });

  return (
    <div>
      <div className={styles.filters}>
        {FILTERS.map((name) => (
          <Button
            key={name}
            size="sm"
            variant={filter === name ? 'primary' : 'secondary'}
            onClick={() => setFilter(name)}
          >
            {name}
          </Button>
        ))}
        <span className={styles.summary}>
          {doneCount} of {todos.length} done
        </span>
      </div>

      <ul className={styles.list}>
        {visibleTodos.map((todo) => (
          <li key={todo.id} className={styles.item}>
            <label className={styles.label}>
              <input type="checkbox" checked={isDone(todo)} onChange={() => toggle(todo)} />
              <span className={isDone(todo) ? styles.done : ''}>{todo.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserTodos;
