import { useEffect, useMemo, useReducer } from 'react';
import { CartContext } from './cartContext';
import { cartReducer, cartTotals } from './cartReducer';

const STORAGE_KEY = 'cart';

// Runs once: the initial state is read from the browser storage
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart);

  // Save the cart every time it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  // dispatch never changes, so these action functions are created only once
  const actions = useMemo(
    () => ({
      addItem: (course) => dispatch({ type: 'add', course }),
      increment: (id) => dispatch({ type: 'increment', id }),
      decrement: (id) => dispatch({ type: 'decrement', id }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [],
  );

  const value = useMemo(() => ({ items, ...cartTotals(items), ...actions }), [items, actions]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
