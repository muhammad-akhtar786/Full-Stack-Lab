import { useEffect, useState } from 'react';

// Three effects: one that runs when a value changes, one with a timer, one with an event listener.
function EffectDemo() {
  const [count, setCount] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);

  // 1. Dependency [count]: runs after the first render and after every change of count
  useEffect(() => {
    document.title = `Clicked ${count} times`;
  }, [count]);

  // 2. A timer. The cleanup function stops it. It runs when "running" changes or the component is removed.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  // 3. An event listener on the window. Dependency [] = add once, remove when the component is removed.
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="demo">
      <h3>useEffect</h3>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times (see the tab title)</button>
      <p>
        Timer: {seconds}s{' '}
        <button onClick={() => setRunning((r) => !r)}>{running ? 'Stop' : 'Start'}</button>
        <button onClick={() => setSeconds(0)}>Reset</button>
      </p>
      <p>Window width: {width}px (resize the browser)</p>
    </div>
  );
}

export default EffectDemo;
