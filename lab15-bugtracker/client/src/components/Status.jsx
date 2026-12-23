export function Loading({ label = 'Loading...' }) {
  return (
    <p className="muted status-msg" role="status">
      {label}
    </p>
  );
}

export function ErrorBox({ error, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <strong>Error:</strong> {error.message}
      {onRetry ? (
        <button className="btn small retry-btn" type="button" onClick={onRetry}>
          Retry
        </button>
      ) : null}
    </div>
  );
}
