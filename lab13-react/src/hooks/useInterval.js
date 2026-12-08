import { useEffect, useRef } from 'react';

// setInterval that works with React. Pass delay = null to pause it.
export function useInterval(callback, delay) {
  const savedCallback = useRef(callback);

  // Always remember the latest callback (so it never uses old state)
  useEffect(() => {
    savedCallback.current = callback;
  });

  useEffect(() => {
    if (delay === null) return;
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}
