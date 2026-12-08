import { useEffect, useState } from 'react';

// Returns a copy of "value" that updates only after the user has stopped changing it for "delay" ms.
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // a new change cancels the previous timer
  }, [value, delay]);

  return debounced;
}
