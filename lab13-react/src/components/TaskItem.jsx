import { memo, useState } from 'react';
import Button from './ui/Button';

const TaskItem = memo(function TaskItem({ task, onToggle, onRemove, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [draftPriority, setDraftPriority] = useState(task.priority);

  const handleSave = (event) => {
    event.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    onEdit(task.id, trimmed, draftPriority);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftTitle(task.title);
    setDraftPriority(task.priority);
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.done ? 'is-done' : ''}`}>
      {isEditing ? (
        <form className="task-edit-form" onSubmit={handleSave}>
          <input
            className="input"
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            aria-label="Edit task title"
          />
          <select
            className="input"
            value={draftPriority}
            onChange={(e) => setDraftPriority(e.target.value)}
            aria-label="Edit task priority"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <Button type="submit" variant="primary">
            Save
          </Button>
          <Button type="button" variant="ghost" onClick={handleCancel}>
            Cancel
          </Button>
        </form>
      ) : (
        <>
          <label className="task-item-main">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => onToggle(task.id, task.done, task.title)}
            />
            <span className="task-title">{task.title}</span>
          </label>
          <div className="task-item-actions">
            <span className={`badge priority-${task.priority}`}>
              {task.priority}
            </span>
            <Button
              variant="ghost"
              onClick={() => {
                setDraftTitle(task.title);
                setDraftPriority(task.priority);
                setIsEditing(true);
              }}
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              onClick={() => onRemove(task.id, task.title)}
            >
              Delete
            </Button>
          </div>
        </>
      )}
    </li>
  );
});

export default TaskItem;
