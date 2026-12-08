import { useRef, useState } from 'react';

// useRef has two main uses: (1) a handle to a DOM element, (2) a box for a value that must
// survive between renders WITHOUT causing a re-render when it changes.
function RefDemo() {
  const inputRef = useRef(null); // (1) DOM element
  const clicksRef = useRef(0); // (2) a number in a box
  const timerRef = useRef(null); // (2) a timer id
  const [clicksShown, setClicksShown] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const focusInput = () => {
    inputRef.current.focus(); // call a DOM method directly
  };

  const handleClick = () => {
    clicksRef.current += 1; // changing a ref does NOT re-render
    console.log('ref value:', clicksRef.current);
  };

  const showClicks = () => setClicksShown(clicksRef.current); // now we choose to display it

  const startStopwatch = () => {
    if (timerRef.current !== null) return; // already running
    timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
  };

  const stopStopwatch = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  return (
    <div className="demo">
      <h3>useRef</h3>
      <p>
        <input ref={inputRef} placeholder="Type here" /> <button onClick={focusInput}>Focus the input</button>
      </p>
      <p>
        <button onClick={handleClick}>Count silently (see the Console)</button>{' '}
        <button onClick={showClicks}>Show the count</button> Shown: {clicksShown}
      </p>
      <p>
        Stopwatch: {seconds}s <button onClick={startStopwatch}>Start</button>
        <button onClick={stopStopwatch}>Stop</button>
      </p>
    </div>
  );
}

export default RefDemo;
