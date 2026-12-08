import { useCart } from '../context/cartContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import CartMenu from './CartMenu';
import ThemeToggle from './ThemeToggle';

function Header() {
  const { count } = useCart();

  // The browser tab shows the number of courses in the cart
  useDocumentTitle(count > 0 ? `CourseHub (${count})` : 'CourseHub');

  return (
    <header className="header">
      <h1>CourseHub</h1>
      <div className="header-actions">
        <ThemeToggle />
        <CartMenu />
      </div>
    </header>
  );
}

export default Header;
