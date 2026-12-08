# Lab 13: Study Planner (React Hooks, Custom Hooks & Context API)

A Study Planner application built with Vite + React (JavaScript) using function components, React Hooks, custom hooks, and the Context API.

## How to Run

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
```

## Component Tree

```text
App
├── ThemeProvider
│   └── ToastProvider
│       └── TasksProvider
│           └── PlannerContent
│               ├── PlannerHeader
│               │   ├── ClockWidget
│               │   └── ThemeToggle
│               ├── main
│               │   ├── TaskForm
│               │   ├── TaskStats
│               │   ├── TaskList
│               │   │   └── TaskItem (React.memo)
│               │   └── LargeCatalogDemo
│               └── BackToTop
```

## Hooks Used

| Hook | File | Purpose |
| --- | --- | --- |
| `useEffect` | `src/components/ClockWidget.jsx`, `BackToTop.jsx`, `App.jsx`, `ThemeProvider.jsx`, `TasksProvider.jsx`, `ToastProvider.jsx` | Timers, scroll/online/keyboard listeners with cleanup, `document.title`, `data-theme`, `localStorage` sync |
| `useRef` | `src/components/TaskForm.jsx`, `ToastProvider.jsx`, `useKeyPress.js` | Focus management on input, mutable click counter (`addClickCountRef`), toast timer IDs, latest handler ref |
| `useMemo` | `src/components/LargeCatalogDemo.jsx`, `TasksProvider.jsx`, `ThemeProvider.jsx`, `ToastProvider.jsx` | Memoizes filtering/sorting of 5,000 tasks and stabilizes Context provider values |
| `useReducer` | `src/context/TasksProvider.jsx` (`tasksReducer.js`) | Pure state transitions for `add`, `toggle`, `remove`, `edit`, and `clearCompleted` |
| `useCallback` | `src/context/TasksProvider.jsx`, `ThemeProvider.jsx`, `ToastProvider.jsx`, `TaskForm.jsx`, `TaskList.jsx` | Stabilizes callbacks passed to `React.memo` (`TaskItem`) and Context consumers |
| `useLocalStorage` | `src/hooks/useLocalStorage.js` | Persists theme (`theme`) and catalog priority filter (`planner_catalog_priority`) as JSON in `localStorage` |
| `useDebounce` | `src/hooks/useDebounce.js` | Delays search input updates by 300ms in `LargeCatalogDemo` so `Searching...` shows while typing |
| `useOnlineStatus` | `src/hooks/useOnlineStatus.js` | Tracks `navigator.onLine` and `online`/`offline` events in `PlannerHeader` to show the offline banner |
| `useKeyPress` | `src/hooks/useKeyPress.js` | Listens for key `n` (outside form inputs) in `TaskForm` to focus the new-task input |

## Task Explanations

### Task 2: Why `addClickCountRef` is a `useRef` and not `useState`
The Add button click counter (`addClickCountRef`) is only logged to the Console and never rendered in the UI. Storing it in `useRef` preserves the count across renders without triggering unnecessary re-renders on every click.

### Task 4: Custom Hooks
- **`useLocalStorage(key, initial)`**: Solves persisting state to `localStorage` safely with lazy initialization and `try/catch`; used by `ThemeProvider` and `LargeCatalogDemo`.
- **`useDebounce(value, delay)`**: Solves delaying rapid input changes until typing pauses; used by `LargeCatalogDemo` for the search box.
- **`useOnlineStatus()`**: Solves subscribing to browser `online`/`offline` events with cleanup; used by `PlannerHeader` to display the `You are offline` banner.
- **`useKeyPress(targetKey, handler)`**: Solves global keyboard shortcut handling with cleanup; used by `TaskForm` so pressing `n` focuses the new-task input.

### Task 5: `React.memo`, `useCallback`, and `useMemo` Observation
`TaskItem` is wrapped in `React.memo`, handlers in `TaskList` are wrapped in `useCallback`, and all Context values (`ThemeContext`, `ToastContext`, `TasksContext`) are memoized with `useMemo`. When toggling the theme in React DevTools with *Highlight updates when components render* enabled, `PlannerHeader` and `ThemeToggle` update, while `TaskItem` rows do not flash because their props and `TasksContext` value remain unchanged.

## Reflection Questions

1. **Why can Hooks not be called inside conditions or loops? What does React rely on?**
   React relies on the exact call order of Hooks on every render to match each Hook call with its stored state slot in the component's internal linked list. Calling a Hook conditionally or in a loop shifts that order and corrupts state.
2. **What is the cleanup function of `useEffect`, and when does it run? Give an example of a bug that appears without it.**
   The cleanup function is the function returned from `useEffect`; it runs before the effect re-runs on dependency changes and when the component unmounts. Without it, a `setInterval` or `window.addEventListener` would keep running after unmount, causing memory leaks and stale updates.
3. **What is the difference between `useRef` and `useState`? When would you choose a ref?**
   Updating `useState` schedules a re-render, whereas mutating `ref.current` does not. Choose `useRef` for DOM element references or mutable values (like timer IDs or counters) that do not affect rendered output.
4. **When are `useMemo` and `useCallback` not worth using? Why does `React.memo` sometimes not prevent a re-render?**
   They are not worth using for cheap computations or components that always receive new props anyway, because memoization itself has a small memory/comparison cost. `React.memo` still re-renders if any prop is a new object/function reference or if the component consumes a Context whose value changed.
5. **When do you prefer `useReducer` to `useState`? Why must a reducer be pure?**
   Prefer `useReducer` when state has multiple related transitions or complex update logic. A reducer must be pure (no side effects, no mutations) so React can predictably compute the next state, replay transitions in Strict Mode, and detect changes by reference.
6. **What is prop drilling, and how does Context solve it? Why do all consumers re-render when the context value changes, and how do you limit this?**
   Prop drilling is passing props through intermediate components that do not use them; Context lets deep descendants read shared values directly. All consumers re-render when the Provider's `value` reference changes, which we limit by memoizing `value` with `useMemo` and splitting unrelated state (e.g., `ToastContext` vs `TasksContext`).
