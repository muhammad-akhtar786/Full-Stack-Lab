import { memo, useCallback, useState } from 'react';

// memo: skip rendering when the props are the same as in the previous render
const Child = memo(function Child({ name, onClick }) {
  console.log(`${name} rendered`);
  return <button onClick={onClick}>{name}</button>;
});

function CallbackDemo() {
  const [count, setCount] = useState(0);
  const [clicks, setClicks] = useState(0);

  // A new function is created on EVERY render, so memo sees "different props" and renders the child again
  const handleInline = () => setClicks((c) => c + 1);

  // useCallback returns the SAME function until the dependencies change, so memo can skip the child
  const handleStable = useCallback(() => setClicks((c) => c + 1), []);

  return (
    <div className="demo">
      <h3>useCallback and memo</h3>
      <button onClick={() => setCount(count + 1)}>Re-render the parent ({count})</button>
      <p>
        <Child name="Child with a new function each time" onClick={handleInline} />{' '}
        <Child name="Child with useCallback" onClick={handleStable} />
      </p>
      <p>Clicks on the children: {clicks}</p>
      <p className="muted">
        Open the Console and click the first button. Only the first child logs "rendered" again. (In development,
        StrictMode may print each line twice.)
      </p>
    </div>
  );
}

export default CallbackDemo;
