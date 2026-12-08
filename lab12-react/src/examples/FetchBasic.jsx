import { useEffect, useState } from 'react';
import { API_URL } from '../config';

// The basic pattern: three pieces of state (data, loading, error) + useEffect + fetch
function FetchBasic() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(`${API_URL}/users`);
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false); // runs after success AND after failure
      }
    }

    loadUsers();
  }, []); // [] = run once, after the first render

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} ({user.address.city})
        </li>
      ))}
    </ul>
  );
}

export default FetchBasic;
