import { useCallback, useEffect, useRef, useState } from 'react';
import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import { useKeyPress } from '../hooks/useKeyPress';
import Button from './ui/Button';
import SelectField from './ui/SelectField';
import TextField from './ui/TextField';

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

function TaskForm() {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const inputRef = useRef(null);
  const addClickCountRef = useRef(0);

  const { addTask } = useTasks();
  const { showToast } = useToast();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  useKeyPress('n', focusInput);

  const handleSubmit = (event) => {
    event.preventDefault();
    addClickCountRef.current += 1;
    console.log(`Add clicked: ${addClickCountRef.current}`);

    const trimmed = title.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    addTask(trimmed, priority);
    showToast(`Added "${trimmed}"`);
    setTitle('');
    inputRef.current?.focus();
  };

  return (
    <form className="task-form card" onSubmit={handleSubmit}>
      <div className="task-form-row">
        <TextField
          ref={inputRef}
          label="New task (press 'n' to focus)"
          placeholder="e.g. Review React Hooks notes"
          value={title}
          onChange={setTitle}
        />
        <SelectField
          label="Priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          options={PRIORITY_OPTIONS}
        />
        <div className="task-form-submit">
          <Button type="submit" variant="primary">
            Add task
          </Button>
        </div>
      </div>
    </form>
  );
}

export default TaskForm;
