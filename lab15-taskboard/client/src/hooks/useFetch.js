import { useCallback, useEffect, useState } from 'react';

/**
 * Runs an async loader and tracks { data, loading, error }.
 * `loader` receives an AbortSignal so a stale request can be cancelled.
 * Pass a stable (useCallback) loader.
 */
export function useFetch(loader) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    loader(controller.signal)
      .then((data) => active && setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        if (active) setState({ data: null, loading: false, error });
      });
    return () => {
      active = false;
      controller.abort(); // cleanup: ignore/cancel outdated responses
    };
  }, [loader, version]);

  const reload = useCallback(() => {
    setState((s) => ({ ...s, loading: true, error: null }));
    setVersion((v) => v + 1);
  }, []);

  return { ...state, reload };
}
