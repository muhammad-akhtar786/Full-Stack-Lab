// A reducer is a PURE function: (currentState, action) => newState. It never changes currentState.
export function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const existing = items.find((item) => item.id === action.course.id);
      if (existing) {
        return items.map((item) => (item.id === existing.id ? { ...item, qty: item.qty + 1 } : item));
      }
      const { id, title, price } = action.course;
      return [...items, { id, title, price, qty: 1 }];
    }
    case 'increment':
      return items.map((item) => (item.id === action.id ? { ...item, qty: item.qty + 1 } : item));
    case 'decrement':
      // qty 1 -> remove the item; otherwise subtract one
      return items.flatMap((item) => {
        if (item.id !== action.id) return [item];
        return item.qty > 1 ? [{ ...item, qty: item.qty - 1 }] : [];
      });
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'clear':
      return [];
    default:
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

// Values that can be calculated from the items are NOT stored: we calculate them
export function cartTotals(items) {
  return {
    count: items.reduce((sum, item) => sum + item.qty, 0),
    total: items.reduce((sum, item) => sum + item.price * item.qty, 0),
  };
}
