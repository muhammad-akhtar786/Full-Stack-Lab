import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ToastContext } from './toastContext';

const DURATION = 3000; // milliseconds

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1); // a counter that must survive renders but must NOT cause a render
  const timers = useRef(new Set()); // all running timers, so we can cancel them on unmount

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message) => {
      const id = nextId.current++;
      setToasts((current) => [...current, { id, message }]);

      const timer = setTimeout(() => {
        timers.current.delete(timer);
        dismiss(id);
      }, DURATION);
      timers.current.add(timer);
    },
    [dismiss],
  );

  // Cleanup: when the provider is removed, stop all timers
  useEffect(() => {
    const running = timers.current;
    return () => running.forEach(clearTimeout);
  }, []);

  // showToast never changes, so components that only SHOW toasts do not re-render when toasts change
  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-list" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast" role="status">
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
