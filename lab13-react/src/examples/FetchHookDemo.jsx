import { useFetch } from '../hooks/useFetch';

// useFetch (Lab 12) is a custom hook too: it hides useState + useEffect + fetch.
function FetchHookDemo() {
  const { data: users, loading, error, refetch } = useFetch('https://jsonplaceholder.typicode.com/users?_limit=5');

  if (loading) return <p>Loading...</p>;
  if (error) {
    return (
      <p>
        Error: {error} <button onClick={refetch}>Try again</button>
      </p>
    );
  }

  return (
    <div className="demo">
      <h3>useFetch</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FetchHookDemo;
