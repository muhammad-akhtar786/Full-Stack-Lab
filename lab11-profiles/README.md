# Developer Profiles (`lab11-profiles`)

A React application built with Vite for **CS-301L: Full Stack Web Development (Lab 11)** demonstrating JSX syntax, functional components, props, CSS Modules, inline styles, and responsive CSS Grid layout.

## How to Run

```bash
npm install
npm run dev
```

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Component Tree

```text
App
├── Header
├── main
│   ├── AboutMe
│   └── ProfileList
│       └── ProfileCard (x5)
│           └── SkillList
│               └── SkillBadge (xN)
└── Footer
```

## Reflection Questions

1. **What is JSX, and why can the browser not run it directly?**
   JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like markup inside JavaScript files. Browsers only understand standard JavaScript and HTML, not JSX syntax. Build tools like Vite (using Babel or SWC/Oxc) transpile JSX into standard `React.createElement` (or `_jsx`) function calls before the browser runs it.

2. **Why must a component start with a capital letter, and why can it return only one root element?**
   React treats lowercase tags like `<div>` as built-in HTML DOM elements, while capitalized names like `<ProfileCard />` are treated as custom React components. A component can return only one root element because JSX compiles to a single function call that returns one value; multiple sibling elements must be wrapped in a parent element or a Fragment (`<>...</>`).

3. **What is the difference between a prop and a normal variable? Why must a component never change its props?**
   A normal variable is local to a function, whereas props are read-only inputs passed from a parent component to a child component. React enforces one-way data flow, so a component must never mutate its props; changing them directly would break predictability and prevent React from reliably tracking UI updates.

4. **Why does every item in a `map()` list need a `key`, and why is the array index a poor key when items can be reordered?**
   React uses the `key` prop to identify which items in a list were added, changed, or removed during reconciliation. If you use the array index as a key and the list is reordered or filtered, the index of each item changes, causing React to mismatch elements and reuse state or DOM nodes incorrectly.

5. **When would you choose a CSS Module, and when an inline style?**
   CSS Modules are ideal for component-scoped static styles, layouts, media queries, and pseudo-classes like `:hover` or `:disabled` without risking global class name collisions. Inline styles (`style={{ ... }}`) are best for dynamic values calculated from props or state at runtime, such as a progress bar's `width: \`${level}%\`` or a badge's custom `backgroundColor`.
