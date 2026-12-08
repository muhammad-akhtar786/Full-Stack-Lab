import { useState } from 'react';

// A boolean state is the simplest way to show and hide something
function ToggleDemo() {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setVisible((current) => !current)}>
        {visible ? 'Hide' : 'Show'} details
      </button>
      {visible && <p>These are the details. Each ToggleDemo keeps its own state.</p>}
    </div>
  );
}

export default ToggleDemo;
