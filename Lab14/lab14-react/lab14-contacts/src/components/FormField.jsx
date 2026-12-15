import { useId } from 'react';

export default function FormField({ label, error, hint, children }) {
  const id = useId();
  const errorId = id + '-error';
  const hintId = id + '-hint';
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ');

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy || undefined })}
      {hint && <small className="muted" id={hintId}>{hint}</small>}
      {error && <small className="error" id={errorId} role="alert">{error}</small>}
    </div>
  );
}
