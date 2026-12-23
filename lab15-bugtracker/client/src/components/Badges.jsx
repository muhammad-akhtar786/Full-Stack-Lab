export function SeverityBadge({ severity }) {
  return <span className={`pill sev-${severity}`}>{severity}</span>;
}

export function StatusBadge({ status }) {
  const labels = {
    open: 'Open',
    'in-progress': 'In progress',
    resolved: 'Resolved',
  };
  return <span className={`pill st-${status}`}>{labels[status] ?? status}</span>;
}
