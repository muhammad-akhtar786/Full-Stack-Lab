import { useState } from 'react';

// Lifting state up: two siblings need the same data, so the PARENT owns the state.
function TemperatureInput({ value, onChange }) {
  return (
    <label>
      Celsius:{' '}
      <input type="number" value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function Verdict({ celsius }) {
  return <p>{celsius >= 100 ? 'The water would boil.' : 'The water would not boil.'}</p>;
}

function LiftingDemo() {
  const [celsius, setCelsius] = useState(25); // shared state lives in the closest common parent

  return (
    <div>
      <TemperatureInput value={celsius} onChange={setCelsius} />
      <Verdict celsius={celsius} />
    </div>
  );
}

export default LiftingDemo;
