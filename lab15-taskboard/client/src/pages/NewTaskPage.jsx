import { useNavigate } from 'react-router-dom';
import { tasksApi } from '../services/api';
import TaskForm from '../components/TaskForm';

export default function NewTaskPage() {
  const navigate = useNavigate();
  async function handleSubmit(values) {
    const created = await tasksApi.create(values); // POST
    navigate(`/tasks/${created.id}`);
  }
  return <section><h1>New task</h1><TaskForm submitLabel="Create task" onSubmit={handleSubmit} /></section>;
}
