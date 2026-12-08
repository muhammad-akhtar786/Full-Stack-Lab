import { useState } from 'react';
import Button from './ui/Button';
import ButtonGroup from './ui/ButtonGroup';
import Card from './ui/Card';
import SearchInput from './ui/SearchInput';
import styles from './TaskManager.module.css';

const FILTERS = ['All', 'Active', 'Done'];

export default function TaskManager() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Read Lab 12 manual', done: true },
    { id: 2, text: 'Build TaskManager component', done: false },
    { id: 3, text: 'Take screenshots for Task 1', done: false },
  ]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('All');

  const remainingCount = tasks.filter((t) => !t.done).length;
  const completedCount = tasks.filter((t) => t.done).length;

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.done;
    if (filter === 'Done') return task.done;
    return true;
  });

  function handleAdd(event) {
    event.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now() + Math.random(),
      text: trimmed,
      done: false,
    };
    setTasks((current) => [...current, newTask]);
    setText('');
  }

  function handleToggle(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function handleDelete(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function handleClearCompleted() {
    setTasks((current) => current.filter((task) => !task.done));
  }

  const footerContent = (
    <div className={styles.counters}>
      <span>{remainingCount} tasks remaining</span>
      <span>{completedCount} completed</span>
    </div>
  );

  return (
    <div className={styles.container}>
      <Card title="Task Manager" footer={footerContent}>
        <form className={styles.form} onSubmit={handleAdd}>
          <SearchInput
            value={text}
            onChange={setText}
            placeholder="Add a new task..."
          />
          <Button type="submit" variant="primary" size="md">
            Add
          </Button>
        </form>

        <div className={styles.controls}>
          <ButtonGroup size="sm">
            {FILTERS.map((f) => (
              <Button
                key={f}
                type="button"
                variant={filter === f ? 'primary' : 'secondary'}
                onClick={() => setFilter(f)}
              >
                {f}
              </Button>
            ))}
          </ButtonGroup>

          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
          >
            Clear completed
          </Button>
        </div>

        {visibleTasks.length === 0 ? (
          <p className={styles.empty}>No tasks to show</p>
        ) : (
          <ul className={styles.list}>
            {visibleTasks.map((task) => (
              <li key={task.id} className={styles.item}>
                <label className={styles.label}>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => handleToggle(task.id)}
                  />
                  <span className={task.done ? styles.doneText : ''}>
                    {task.text}
                  </span>
                </label>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(task.id)}
                >
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
