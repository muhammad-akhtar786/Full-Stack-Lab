import { useLayoutEffect, useRef, useState } from 'react';

// useLayoutEffect runs after React changes the DOM but BEFORE the browser paints.
// Use it to measure the DOM and adjust something without a visible flicker.
function LayoutEffectDemo() {
  const [text, setText] = useState('Hello');
  const [width, setWidth] = useState(0);
  const spanRef = useRef(null);

  useLayoutEffect(() => {
    setWidth(spanRef.current.getBoundingClientRect().width);
  }, [text]);

  return (
    <div className="demo">
      <h3>useLayoutEffect</h3>
      <input value={text} onChange={(event) => setText(event.target.value)} />
      <p>
        <span ref={spanRef} style={{ background: '#fde68a', color: '#111827' }}>
          {text}
        </span>
      </p>
      <p>The yellow text is {Math.round(width)}px wide.</p>
    </div>
  );
}

export default LayoutEffectDemo;
