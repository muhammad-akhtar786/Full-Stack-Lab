import { useState } from 'react';

// Returns the value from the previous render (undefined on the first render).
// Older tutorials use useRef for this, but reading ref.current while rendering is discouraged
// by the React lint rules. Storing the previous value in state is the recommended way.
export function usePrevious(value) {
  const [history, setHistory] = useState({ current: value, previous: undefined });

  // Calling a setter during rendering is allowed ONLY for the component's own state and only
  // inside a condition like this one. React re-runs the component immediately.
  if (value !== history.current) {
    setHistory({ current: value, previous: history.current });
  }

  return history.previous;
}
