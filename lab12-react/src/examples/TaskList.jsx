import { useState } from 'react';

// State can hold an ARRAY. Add, remove and update by creating NEW arrays.
function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Read Lab 12 manual', done: true },
    { id: 2, text: 'Build the User Directory', done: false },
  ]);
  const [text, setText] = useState('');

  const addTask = (event) => {
    event.preventDefault();
    if (text.trim() === '') return;
    // ADD: spread the old items into a new array and append the new one
    setTasks((current) => [...current, { id: Date.now(), text: text.trim(), done: false }]);
    setText('');
  };

  // UPDATE: map returns a new array; only the matching item is replaced by a changed copy
  const toggleTask = (id) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  // REMOVE: filter returns a new array without the item
  const removeTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  // Derived value: calculated while rendering, not stored in state
  const remaining = tasks.filter((task) => !task.done).length;

  return (
    <div>
      <form onSubmit={addTask}>
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="New task" />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
              <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} /> {task.text}
            </label>{' '}
            <button onClick={() => removeTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <p>{remaining} task(s) remaining</p>
    </div>
  );
}

export default TaskList;
