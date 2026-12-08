# Lab 12: Post Explorer (CS-301L)

React application for Lab 12: component state, reusable components, an external API, and child properties.

## Run

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
npm run dev               # http://localhost:5173
```

Other scripts: `npm run build` (production build), `npm run preview`, `npm run lint`.

The API base URL is configured in `.env` via `VITE_API_URL` (defaults to `https://jsonplaceholder.typicode.com` in `src/config.js`).

## Component Tree

```text
App
├── TaskManager
│   └── Card
│       ├── SearchInput
│       ├── Button
│       └── ButtonGroup
│           └── Button (All / Active / Done)
├── PostsPage
│   └── Card
│       ├── SearchInput (Title & Search)
│       ├── Button (Add post / Delete)
│       ├── Spinner
│       ├── ErrorMessage
│       ├── Accordion
│       │   └── AccordionItem
│       │       └── PostComments (Spinner, ErrorMessage)
│       └── ButtonGroup
│           └── Button (Previous / Next)
├── UsersSection
│   └── Card
│       ├── Spinner
│       ├── ErrorMessage
│       └── UserCard (Card)
└── Card (UI Showcase)
    └── Button (variants & sizes)
```

## Reusable UI Components Props Table

| Component | Prop | Type | Default | Purpose |
| --- | --- | --- | --- | --- |
| `Button` | `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Visual style of the button |
| `Button` | `size` | `'sm' \| 'md'` | `'md'` | Padding and font size |
| `Button` | `children` | `ReactNode` | — | Button label/content |
| `Button` | `...rest` | `object` | — | Forwards `onClick`, `disabled`, `type`, `aria-*`, etc. to `<button>` |
| `Card` | `title` | `string` | `undefined` | Optional card header title |
| `Card` | `children` | `ReactNode` | — | Main body content of the card |
| `Card` | `footer` | `ReactNode` | `undefined` | Optional JSX slot rendered in the card footer |
| `Spinner` | `label` | `string` | `'Loading...'` | Accessible loading text next to the animated CSS circle |
| `ErrorMessage` | `message` | `string` | — | Error text displayed to the user |
| `ErrorMessage` | `onRetry` | `() => void` | `undefined` | Optional retry callback; renders a `Try again` `Button` when provided |
| `SearchInput` | `value` | `string` | — | Controlled input value |
| `SearchInput` | `onChange` | `(newText: string) => void` | — | Called with the new text when input changes |
| `SearchInput` | `label` | `string` | `undefined` | Optional label text above the input |
| `SearchInput` | `placeholder` | `string` | `''` | Placeholder text for the input |
| `Accordion` | `children` | `ReactNode` | — | `AccordionItem` children; manages open index and renders only the open item |
| `AccordionItem` | `title` | `string` | — | Header text read by `Accordion` |
| `AccordionItem` | `children` | `ReactNode` | — | Content shown when the item is open |
| `ButtonGroup` | `size` | `'sm' \| 'md'` | `undefined` | Size prop cloned onto every child `Button` |
| `ButtonGroup` | `variant` | `'primary' \| 'secondary' \| 'danger'` | `undefined` | Optional variant prop cloned onto every child `Button` |
| `ButtonGroup` | `children` | `ReactNode` | — | Child `Button` elements |

## Reflection Questions

1. **Why can a normal variable not be used instead of state? What exactly happens when you call the setter function?**
   A normal variable is reset on every render and changing it does not tell React to update the UI. Calling the state setter schedules a re-render with the new value, and React updates the DOM to match the new state.

2. **Why is `tasks.push(x); setTasks(tasks);` wrong, and what should you write instead?**
   `push()` mutates the existing array in place, so the array reference stays the same and React may skip re-rendering because `Object.is(prev, next)` is `true`. Instead, create a new array immutably: `setTasks((current) => [...current, x])`.

3. **What does the dependency array of `useEffect` control? What happens if you leave it out, and what if you pass an empty array?**
   The dependency array controls when the effect re-runs: React compares each dependency between renders and runs the effect only if one changed. Leaving it out runs the effect after every render; passing `[]` runs it only once on mount (and cleans up on unmount).

4. **What is the purpose of `...rest` in a reusable `Button`, and what is a "slot" prop such as `footer`?**
   `...rest` forwards any extra attributes (like `onClick`, `disabled`, `type`, `aria-*`) directly to the underlying `<button>` without listing every HTML prop. A slot prop like `footer` lets a parent pass arbitrary JSX into a dedicated region of a layout component like `Card`.

5. **Why can you not call `children.map(...)` directly, and how can a parent component read a property of its children?**
   `children` can be `undefined`, a single element, or a nested array, so `children.map` can throw a `TypeError`. Using `Children.toArray(children)` or `Children.map(children, ...)` safely normalizes it, and the parent can read `child.props.<propName>` (or inject props with `cloneElement`).

6. **Does `fetch` throw an error for a 404 response? How do you handle it?**
   No, `fetch` only rejects on network failures or aborted requests; HTTP errors like 404 or 500 still resolve. You handle them by checking `if (!response.ok) throw new Error(...)` before parsing the response body.
