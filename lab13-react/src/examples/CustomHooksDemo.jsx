import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { usePrevious } from '../hooks/usePrevious';
import { useToggle } from '../hooks/useToggle';
import { useWindowSize } from '../hooks/useWindowSize';
import { useState } from 'react';

// One component that uses five custom hooks. Each hook hides its own state and effects.
function CustomHooksDemo() {
  const [visible, toggleVisible] = useToggle(false);
  const [name, setName] = useLocalStorage('demo-name', ''); // survives a page reload
  const [text, setText] = useState('');
  const debouncedText = useDebounce(text, 500);
  const [number, setNumber] = useState(0);
  const previousNumber = usePrevious(number);
  const { width, height } = useWindowSize();

  return (
    <div className="demo">
      <h3>Custom hooks</h3>

      <p>
        <button onClick={toggleVisible}>{visible ? 'Hide' : 'Show'} secret</button> {visible && <strong>42</strong>}
      </p>

      <p>
        useLocalStorage: <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />{' '}
        (reload the page: it is still here)
      </p>

      <p>
        useDebounce: <input value={text} onChange={(event) => setText(event.target.value)} placeholder="Type fast" />
        <br />
        Now: {text || '-'} | After 500 ms without typing: {debouncedText || '-'}
      </p>

      <p>
        usePrevious: <button onClick={() => setNumber(number + 1)}>+1</button> Now: {number}, before: {previousNumber ?? '-'}
      </p>

      <p>
        useWindowSize: {width} x {height}
      </p>
    </div>
  );
}

export default CustomHooksDemo;
