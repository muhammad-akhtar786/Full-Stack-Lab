import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import Button from './ui/Button';

function TaskStats() {
  const { tasks, clearCompleted } = useTasks();
  const { showToast } = useToast();

  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const remaining = total - done;

  const handleClear = () => {
    clearCompleted();
    showToast('Cleared completed tasks');
  };

  return (
    <section className="task-stats card" aria-label="Task statistics">
      <div className="stats-row">
        <span>
          <strong>Total:</strong> {total}
        </span>
        <span>
          <strong>Done:</strong> {done}
        </span>
        <span>
          <strong>Remaining:</strong> {remaining}
        </span>
      </div>
      {done > 0 && (
        <Button variant="ghost" onClick={handleClear}>
          Clear completed ({done})
        </Button>
      )}
    </section>
  );
}

export default TaskStats;
