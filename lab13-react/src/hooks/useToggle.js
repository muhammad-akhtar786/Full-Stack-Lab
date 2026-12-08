import { useCallback, useState } from 'react';

// A boolean state with a toggle function. Returns [value, toggle, setValue].
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue((current) => !current), []);
  return [value, toggle, setValue];
}
