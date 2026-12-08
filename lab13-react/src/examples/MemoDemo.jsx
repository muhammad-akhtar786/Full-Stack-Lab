import { useMemo, useState } from 'react';

// A deliberately slow calculation (about 50 to 150 ms on a normal computer)
function slowSum(limit) {
  console.log('slowSum is running...');
  let total = 0;
  for (let i = 0; i < limit * 1_000_000; i++) {
    total += i % 7;
  }
  return total;
}

function MemoDemo() {
  const [limit, setLimit] = useState(30);
  const [dark, setDark] = useState(false); // unrelated state: changing it re-renders the component

  // Without useMemo: slowSum runs on EVERY render (even when only "dark" changed)
  // const result = slowSum(limit);

  // With useMemo: slowSum runs only when "limit" changes
  const result = useMemo(() => slowSum(limit), [limit]);

  return (
    <div className="demo" style={{ background: dark ? '#1f2937' : undefined, color: dark ? '#f9fafb' : undefined }}>
      <h3>useMemo</h3>
      <p>
        Limit: <input type="number" value={limit} onChange={(event) => setLimit(Number(event.target.value))} />
      </p>
      <p>Result: {result.toLocaleString()}</p>
      <button onClick={() => setDark((d) => !d)}>Toggle background (unrelated state)</button>
      <p className="muted">Open the Console. "slowSum is running..." appears only when the limit changes.</p>
    </div>
  );
}

export default MemoDemo;
