import { useEffect, useState } from 'react';

function readValue(key, initialValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? initialValue : JSON.parse(saved);
  } catch {
    return initialValue; // storage blocked or the saved text is not valid JSON
  }
}

// Works like useState, but the value is also saved in the browser (localStorage).
export function useLocalStorage(key, initialValue) {
  // A function passed to useState runs only once, on the first render
  const [value, setValue] = useState(() => readValue(key, initialValue));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage is full or blocked: ignore, the app still works
    }
  }, [key, value]);

  return [value, setValue];
}
