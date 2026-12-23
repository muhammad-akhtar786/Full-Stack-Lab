import { Link, useNavigate } from 'react-router-dom';
import { bugsApi } from '../services/api';
import BugForm from '../components/BugForm';

export default function NewBugPage() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
    const created = await bugsApi.create(values);
    navigate(`/bugs/${created.id}`);
  }

  return (
    <section>
      <p>
        <Link to="/bugs">&larr; Back to bugs</Link>
      </p>
      <h1>Report a Bug</h1>
      <BugForm submitLabel="Submit bug" onSubmit={handleSubmit} />
    </section>
  );
}
