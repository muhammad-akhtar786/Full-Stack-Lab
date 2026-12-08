import { useReducer } from 'react';

// All the ways the state can change are listed in ONE place
function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + state.step };
    case 'decrement':
      return { ...state, count: state.count - state.step };
    case 'setStep':
      return { ...state, step: action.step };
    case 'reset':
      return { count: 0, step: 1 };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

function ReducerDemo() {
  const [state, dispatch] = useReducer(reducer, { count: 0, step: 1 });

  return (
    <div className="demo">
      <h3>useReducer</h3>
      <p>
        Count: <strong>{state.count}</strong> (step {state.step})
      </p>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      <p>
        Step:{' '}
        <input
          type="number"
          min="1"
          value={state.step}
          onChange={(event) => dispatch({ type: 'setStep', step: Number(event.target.value) || 1 })}
        />
      </p>
    </div>
  );
}

export default ReducerDemo;
