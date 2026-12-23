// Standard UI for the three states of any request
export function Loading({ label = 'Loading...' }) {
  return <p className="muted" role="status">{label}</p>;
}

export function ErrorBox({ error, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <strong>Something went wrong.</strong> {error.message}
      {onRetry ? <> <button className="btn small" onClick={onRetry}>Retry</button></> : null}
    </div>
  );
}
