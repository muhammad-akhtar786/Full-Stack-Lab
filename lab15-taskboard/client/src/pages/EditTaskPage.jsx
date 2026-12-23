import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { tasksApi } from '../services/api';
import { useFetch } from '../hooks/useFetch';
import TaskForm from '../components/TaskForm';
import { ErrorBox, Loading } from '../components/Status';

export default function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const loader = useCallback((signal) => tasksApi.get(id, signal), [id]);
  const { data: task, loading, error } = useFetch(loader);

  if (loading) return <Loading />;
  if (error) return <ErrorBox error={error} />;

  async function handleSubmit(values) {
    await tasksApi.update(id, values); // PUT
    navigate(`/tasks/${id}`);
  }
  return <section><h1>Edit task</h1><TaskForm initial={task} submitLabel="Save changes" onSubmit={handleSubmit} /></section>;
}
