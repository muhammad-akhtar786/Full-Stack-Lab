import { Provider, useDispatch, useSelector } from 'react-redux';
import { configureStore, createSlice } from '@reduxjs/toolkit';

// A tiny, self-contained Redux example (its own store, separate from BookShelf)
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    incremented(state) { state.value += 1; },
    decremented(state) { state.value -= 1; },
    incrementedBy(state, action) { state.value += action.payload; },
    reset(state) { state.value = 0; },
  },
});
const { incremented, decremented, incrementedBy, reset } = counterSlice.actions;
const counterStore = configureStore({ reducer: { counter: counterSlice.reducer } });

function Counter() {
  const value = useSelector((s) => s.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <p className="big" data-testid="count">{value}</p>
      <div className="actions">
        <button className="btn" onClick={() => dispatch(decremented())}>-1</button>
        <button className="btn" onClick={() => dispatch(incremented())}>+1</button>
        <button className="btn" onClick={() => dispatch(incrementedBy(5))}>+5</button>
        <button className="btn" onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </div>
  );
}

export default function CounterDemo() {
  return (
    <section>
      <h2>Redux counter</h2>
      <p className="muted">Open Redux DevTools and watch each dispatched action.</p>
      <Provider store={counterStore}><Counter /></Provider>
    </section>
  );
}
