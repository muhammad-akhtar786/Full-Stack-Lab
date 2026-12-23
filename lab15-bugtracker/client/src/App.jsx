import { NavLink, Outlet, Route, Routes } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import BugsPage from './pages/BugsPage';
import NewBugPage from './pages/NewBugPage';
import BugDetailsPage from './pages/BugDetailsPage';
import EditBugPage from './pages/EditBugPage';
import BoardPage from './pages/BoardPage';
import NotFoundPage from './pages/NotFoundPage';

const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

function Layout() {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <strong className="brand">BugTracker</strong>
          <nav aria-label="Main navigation">
            <NavLink to="/" end className={navClass}>
              Dashboard
            </NavLink>
            <NavLink to="/bugs" end className={navClass}>
              Bugs
            </NavLink>
            <NavLink to="/board" className={navClass}>
              Sprint Board
            </NavLink>
            <NavLink to="/bugs/new" className={navClass}>
              + Report Bug
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="bugs" element={<BugsPage />} />
        <Route path="bugs/new" element={<NewBugPage />} />
        <Route path="bugs/:id" element={<BugDetailsPage />} />
        <Route path="bugs/:id/edit" element={<EditBugPage />} />
        <Route path="board" element={<BoardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
