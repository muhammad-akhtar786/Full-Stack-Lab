import { useEffect, useRef } from 'react';

// Calls handler(event) when the user clicks or taps outside the element that "ref" points to.
export function useOnClickOutside(ref, handler) {
  // Keep the newest handler in a ref, so the listener below does not need to be re-added on every render
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) return; // click inside: ignore
      handlerRef.current(event);
    };
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref]);
}
