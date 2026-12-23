import { NavLink, Outlet, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TasksPage from './pages/TasksPage';
import TaskDetailsPage from './pages/TaskDetailsPage';
import NewTaskPage from './pages/NewTaskPage';
import EditTaskPage from './pages/EditTaskPage';
import BoardPage from './pages/BoardPage';
import NotFoundPage from './pages/NotFoundPage';

const cls = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

function Layout() {
  return (
    <>
      <header className="topbar">
        <strong className="brand">TaskBoard</strong>
        <nav aria-label="Main">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/board" className={cls}>Board</NavLink>
          <NavLink to="/tasks" end className={cls}>Tasks</NavLink>
          <NavLink to="/tasks/new" className={cls}>New task</NavLink>
        </nav>
      </header>
      <main className="container"><Outlet /></main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="board" element={<BoardPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="tasks/new" element={<NewTaskPage />} />
        <Route path="tasks/:id" element={<TaskDetailsPage />} />
        <Route path="tasks/:id/edit" element={<EditTaskPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
