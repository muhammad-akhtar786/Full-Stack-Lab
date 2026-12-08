import { useCallback } from 'react';
import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import TaskItem from './TaskItem';

function TaskList() {
  const { tasks, toggleTask, removeTask, editTask } = useTasks();
  const { showToast } = useToast();

  const handleToggle = useCallback(
    (id, wasDone, title) => {
      toggleTask(id);
      showToast(wasDone ? `Reopened "${title}"` : `Completed "${title}"`);
    },
    [toggleTask, showToast],
  );

  const handleRemove = useCallback(
    (id, title) => {
      removeTask(id);
      showToast(`Deleted "${title}"`);
    },
    [removeTask, showToast],
  );

  const handleEdit = useCallback(
    (id, title, priority) => {
      editTask(id, title, priority);
      showToast(`Updated "${title}"`);
    },
    [editTask, showToast],
  );

  if (tasks.length === 0) {
    return (
      <section className="card empty-state">
        <p>No study tasks yet. Add one above to get started.</p>
      </section>
    );
  }

  return (
    <section className="card" aria-label="Task list">
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onRemove={handleRemove}
            onEdit={handleEdit}
          />
        ))}
      </ul>
    </section>
  );
}

export default TaskList;
