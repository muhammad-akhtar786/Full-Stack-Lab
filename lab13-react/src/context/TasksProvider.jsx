import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { TasksContext } from './tasksContext';
import { TASKS_STORAGE_KEY, tasksReducer } from './tasksReducer';

function loadInitialTasks() {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, undefined, loadInitialTasks);

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage errors when quota is full or storage is blocked
    }
  }, [tasks]);

  const addTask = useCallback((title, priority = 'medium') => {
    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.trim(),
      priority,
      done: false,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'add', payload: newTask });
    return newTask;
  }, []);

  const toggleTask = useCallback((id) => {
    dispatch({ type: 'toggle', payload: id });
  }, []);

  const removeTask = useCallback((id) => {
    dispatch({ type: 'remove', payload: id });
  }, []);

  const editTask = useCallback((id, title, priority) => {
    dispatch({ type: 'edit', payload: { id, title: title.trim(), priority } });
  }, []);

  const clearCompleted = useCallback(() => {
    dispatch({ type: 'clearCompleted' });
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      addTask,
      toggleTask,
      removeTask,
      editTask,
      clearCompleted,
    }),
    [tasks, addTask, toggleTask, removeTask, editTask, clearCompleted],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export default TasksProvider;
