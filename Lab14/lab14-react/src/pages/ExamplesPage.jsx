import { NavLink, Outlet } from 'react-router-dom';

const cls = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function ExamplesPage() {
  return (
    <section>
      <h1>Examples</h1>
      <nav className="subnav" aria-label="Examples">
        <NavLink to="counter" className={cls}>Redux counter</NavLink>
        <NavLink to="forms" className={cls}>Forms</NavLink>
        <NavLink to="router" className={cls}>Router</NavLink>
      </nav>
      <Outlet />
    </section>
  );
}
