# Lab 14 · Contact Manager

A contact directory built with Vite, React, Redux Toolkit, and React Router.

## Run locally

Use Node.js 22.12+ or a newer supported LTS release.

```sh
npm install
npm run dev
npm run lint
npm run build
npm run check:reducers
```

Open the URL printed by Vite. The demo login uses **student@lab.com** and **Lab14@pass**. The reducer check applies each prepared action twice to the same state and checks both the outputs and the original state.

## Redux state

```text
store
├── contacts: Contact[]
│   └── { id, name, email, phone, city, group, favorite, notes }
└── auth
    ├── user: { name, email } | null
    ├── status: idle | loading | succeeded | failed
    └── error: string | null
```

The store factory accepts preloaded state. The app subscribes to store updates and saves contacts plus the signed-in user under `lab14-contacts-state` in localStorage. Reloading restores those values with auth status set to `idle` and the error cleared. The city list and contact statistics are derived selectors.

## Routes

| Path | Page | Access |
| --- | --- | --- |
| `/` | Totals, favourites, group counts, and cities | Public |
| `/contacts` | Directory with `q`, `group`, and `favorites=1` in the URL | Public |
| `/contacts/:id` | Contact details, favourite toggle, edit link, and confirmed delete | Public |
| `/contacts/new` | Add a contact | Signed in |
| `/contacts/:id/edit` | Edit a contact | Signed in |
| `/login` | Demo login | Public |
| `*` | 404 | Public |

Unknown contact IDs show a contact-specific message. Confirming a deletion returns to the directory. The home counts and header badge update from Redux.

## Validation

| Field | Control | Rule |
| --- | --- | --- |
| Name | Text | Required, 2–50 characters after trimming |
| Email | Email | Required, valid email format |
| Phone | Text | Required, `03XX-XXXXXXX` with digits in the X positions |
| City | Select | Required, from the city list |
| Group | Radio | Required, Family, Friends, or Work |
| Favourite | Checkbox | Optional boolean |
| Notes | Textarea | Optional, at most 200 characters, with a live count |
| Login email | Email | Required, valid email format |
| Login password | Password | Required. The simulated server checks the demo credentials |

Each form derives errors from its current values. A field error appears after blur or a submit attempt. Reset restores the starting values and clears touched status.

## Verification and screenshots

From this folder, run the browser walkthrough after installing dependencies.

```sh
npx playwright install chromium
npm run capture -- contacts
```

The walkthrough checks routing and redirect-back, validation, the login states, add/edit/reset/delete, favourites, persistence, and 404s. It writes PNGs to `../screenshots/contacts/` and checks the browser console for errors and warnings. With the supplied BookShelf project installed in the parent folder, `npm run capture` runs both walkthroughs.

The [Redux DevTools evidence guide](docs/README.md) describes the action and state diff screenshot for the submission.

## Reflection

### When would you choose Redux, Context, or local state?

Redux fits shared state with coordinated updates across several screens, especially when action history helps with debugging. Context fits values such as theme or locale that many descendants read. Use component state for a value with one owner, such as text in a form.

### Why must a reducer be pure, and how does Immer help?

A pure reducer returns equivalent output for the same state and action, which makes replay and tests predictable. Immer gives each case reducer a draft. An operation like `state.push(x)` changes the draft, and Immer produces the next immutable state while preserving the input.

### What does `createSelector` memoise?

It caches the result of the selector's calculation for its input values. Reusing the result when the inputs are stable avoids extra work and gives React Redux a stable object or array reference.

### How do controlled and uncontrolled inputs differ?

Controlled inputs receive their current values from React state and report changes through event handlers. Uncontrolled inputs keep their values in the DOM, which can be read on submit with `FormData` or a ref. Keeping draft values local avoids global dispatches and makes the saved contact a single Redux update.

### Why use `Link` for internal navigation?

`Link` changes the router location within the current page, so the Redux store instance stays alive. A normal internal `<a href>` loads a new document and creates a fresh store. Data saved in localStorage can hydrate the new store, while transient in-memory state starts over.

### What happens when a logged-out user opens `/contacts/new`?

The route guard reads the user from Redux and redirects to login with the attempted location in navigation state. A valid submission dispatches the login thunk, whose fulfilled action stores the user. The login page then replaces its history entry with the original location, and the guard renders the add form.

### Why does a real application also need server-side authorization?

A client-side guard controls which screen React renders. Users control their own browser and can issue API requests directly. A real server verifies the session and checks permissions on each protected operation before reading or changing data.
