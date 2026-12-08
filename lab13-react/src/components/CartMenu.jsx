import { useEffect, useRef } from 'react';
import { useCart } from '../context/cartContext';
import { useToast } from '../context/toastContext';
import { useOnClickOutside } from '../hooks/useOnClickOutside';
import { useToggle } from '../hooks/useToggle';
import { formatPrice } from '../utils/format';
import Button from './ui/Button';

function CartMenu() {
  const { items, count, total, increment, decrement, removeItem, clear } = useCart();
  const { showToast } = useToast();
  const [open, toggle, setOpen] = useToggle(false);

  const wrapperRef = useRef(null); // points to the DOM element that contains the button AND the panel
  useOnClickOutside(wrapperRef, () => setOpen(false));

  // Close with the Escape key (only while the panel is open)
  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, setOpen]);

  const handleCheckout = () => {
    showToast(`Order placed: ${count} course(s), ${formatPrice(total)} (demo)`);
    clear();
    setOpen(false);
  };

  return (
    <div className="cart-menu" ref={wrapperRef}>
      <Button onClick={toggle} aria-expanded={open} aria-controls="cart-panel">
        Cart <span className="badge">{count}</span>
      </Button>

      {open && (
        <div id="cart-panel" className="cart-panel" role="dialog" aria-label="Shopping cart">
          {items.length === 0 ? (
            <p className="muted">Your cart is empty.</p>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((item) => (
                  <li key={item.id} className="cart-item">
                    <div>
                      <strong>{item.title}</strong>
                      <div className="muted">{formatPrice(item.price)} each</div>
                    </div>
                    <div className="cart-qty">
                      <Button variant="secondary" size="sm" aria-label={`Decrease ${item.title}`} onClick={() => decrement(item.id)}>
                        -
                      </Button>
                      <span aria-label={`Quantity of ${item.title}`}>{item.qty}</span>
                      <Button variant="secondary" size="sm" aria-label={`Increase ${item.title}`} onClick={() => increment(item.id)}>
                        +
                      </Button>
                      <Button variant="ghost" size="sm" aria-label={`Remove ${item.title}`} onClick={() => removeItem(item.id)}>
                        Remove
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="cart-total">
                Total: <strong>{formatPrice(total)}</strong>
              </p>
              <div className="cart-actions">
                <Button variant="secondary" size="sm" onClick={clear}>
                  Clear cart
                </Button>
                <Button size="sm" onClick={handleCheckout}>
                  Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default CartMenu;
