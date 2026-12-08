import { useEffect } from 'react';
import BackToTop from './components/BackToTop';
import LargeCatalogDemo from './components/LargeCatalogDemo';
import PlannerHeader from './components/PlannerHeader';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import TasksProvider from './context/TasksProvider';
import { useTasks } from './context/tasksContext';
import ThemeProvider from './context/ThemeProvider';
import ToastProvider from './context/ToastProvider';

function PlannerContent() {
  const { tasks } = useTasks();
  const unfinishedCount = tasks.filter((t) => !t.done).length;

  useEffect(() => {
    document.title =
      unfinishedCount > 0 ? `Planner (${unfinishedCount})` : 'Planner';
  }, [unfinishedCount]);

  return (
    <div className="app-shell">
      <PlannerHeader />
      <main className="container">
        <TaskForm />
        <TaskStats />
        <TaskList />
        <LargeCatalogDemo />
      </main>
      <BackToTop />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <TasksProvider>
          <PlannerContent />
        </TasksProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
