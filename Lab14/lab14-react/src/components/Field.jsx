import { useId } from 'react';

// Wraps one labelled input/select/textarea with accessible error text
export default function Field({ label, error, hint, children }) {
  const id = useId();
  const errId = `${id}-error`;
  const control = children({
    id,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': error ? errId : undefined,
  });
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {control}
      {hint ? <small className="hint">{hint}</small> : null}
      {error ? <p id={errId} className="error" role="alert">{error}</p> : null}
    </div>
  );
}
