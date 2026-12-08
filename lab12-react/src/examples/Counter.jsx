import { useState } from 'react';

// useState returns [currentValue, setterFunction]
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount((current) => current - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>

      {/* Both calls see the SAME old value of count, so the result is only +1 */}
      <button
        onClick={() => {
          setCount(count + 1);
          setCount(count + 1);
        }}
      >
        Wrong +2
      </button>

      {/* The functional form uses the latest value each time, so the result is +2 */}
      <button
        onClick={() => {
          setCount((current) => current + 1);
          setCount((current) => current + 1);
        }}
      >
        Right +2
      </button>
    </div>
  );
}

export default Counter;
