import { useEffect, useState } from 'react';

// From Lab 12: a custom hook that wraps fetch + useEffect. Returns { data, loading, error, refetch }.
export function useFetch(url) {
  const [result, setResult] = useState({ key: null, data: null, error: null });
  const [reloadCount, setReloadCount] = useState(0);
  const key = `${url}#${reloadCount}`;

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        return response.json();
      })
      .then((data) => setResult({ key, data, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setResult({ key, data: null, error: error.message });
      });

    return () => controller.abort();
  }, [url, key]);

  const loading = result.key !== key;
  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    refetch: () => setReloadCount((count) => count + 1),
  };
}
