# BugTracker — CS-301L Lab 15

![CI](https://github.com/muhammad-akhtar786/Full-Stack-Lab/actions/workflows/ci.yml/badge.svg)

Full-stack Bug Tracker application built with Node.js + Express on the backend, React + Vite + React Router on the frontend, Agile sprint documentation, and a GitHub Actions CI/CD pipeline.

## Run Locally (Two Terminals)

```bash
# Terminal 1 - Express REST API (http://localhost:3000)
cd server
npm install
npm run dev

# Terminal 2 - React Vite Client (http://localhost:5173)
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:3000` during development. You can also set `VITE_API_URL` in `client/.env` (see `client/.env.example`).

## Tests, Lint, and Build

```bash
cd server && npm test
cd client && npm run lint && npm run build
```

## React Route Table

| Path | Page Component | Purpose |
|---|---|---|
| `/` | `DashboardPage` | Bug counts by status (`open`, `in-progress`, `resolved`) and active bugs table |
| `/bugs` | `BugsPage` | Filterable bug list synced with URL query params (`?status=&severity=&q=`) |
| `/bugs/new` | `NewBugPage` | Report a new bug with server validation feedback |
| `/bugs/:id` | `BugDetailsPage` | Bug details, 404 "Bug not found" handling, and delete with confirmation |
| `/bugs/:id/edit` | `EditBugPage` | Edit existing bug (`PUT /api/bugs/:id`) |
| `/board` | `BoardPage` | Sprint board (`open`, `in-progress`, `resolved`) with sprint selector and `PATCH` moves |
| `*` | `NotFoundPage` | Catch-all 404 page |

## REST API Endpoints

| Method | Endpoint | Purpose | Status Codes |
|---|---|---|---|
| `GET` | `/api/health` | Service health check | `200` |
| `GET` | `/api/bugs` | List bugs (supports `?status=`, `?severity=`, `?sprint=`, `?q=`) | `200` |
| `GET` | `/api/bugs/:id` | Fetch single bug by ID | `200`, `404` |
| `POST` | `/api/bugs` | Create a new bug | `201`, `400` |
| `PUT` | `/api/bugs/:id` | Replace editable bug fields | `200`, `400`, `404` |
| `PATCH` | `/api/bugs/:id` | Partially update a bug (e.g., status move on board) | `200`, `400`, `404` |
| `DELETE` | `/api/bugs/:id` | Delete a bug | `204`, `404` |

See [`docs/api.md`](docs/api.md) for validation rules and `curl` examples.

---

## Reflection Questions

1. **Why does `fetch` not reject for a 404 response, and how does your `api.js` handle it?**  
   `fetch` only rejects on network-level failures (such as DNS errors or a down server); HTTP responses like 400, 404, or 500 still count as completed HTTP exchanges and resolve the promise with `res.ok === false`. In `client/src/services/api.js`, `request()` explicitly checks `if (!res.ok)` after parsing JSON and throws a custom `ApiError(message, status, fieldErrors)` so components can handle 400 field errors and 404 screens consistently.

2. **What is the difference between URL params, search params and location state? Give one example of each from your app.**  
   URL params (`:id`) are part of the route path and identify a specific resource (e.g., `/bugs/3` read via `useParams()` in `BugDetailsPage`). Search params (`?key=value`) sit after `?` to store shareable, refresh-safe view filters (e.g., `/bugs?status=open&severity=critical` read via `useSearchParams()` in `BugsPage` and `?sprint=2` in `BoardPage`). Location state (`<Link state={...}>`) passes temporary in-memory navigation metadata that is not encoded in the URL (such as passing a return origin between pages).

3. **Explain CORS. Why does the Vite proxy remove the need for it during development?**  
   Cross-Origin Resource Sharing (CORS) is a browser security policy that blocks scripts on one origin (protocol + host + port, e.g., `http://localhost:5173`) from reading responses from another origin (`http://localhost:3000`) unless the server sends explicit `Access-Control-Allow-Origin` headers. Vite's dev proxy forwards `/api` requests from `:5173` to `:3000` on the dev server side, so the browser only ever communicates with `http://localhost:5173` (same origin).

4. **What is a race condition in data fetching and how does `AbortController` prevent it?**  
   A race condition occurs when an earlier slow request resolves after a newer request, causing stale data (e.g., old search results) to overwrite newer UI state. In `useFetch.js`, each effect creates an `AbortController` and passes `controller.signal` to `fetch`; when filters change or the component unmounts, the cleanup function calls `controller.abort()` so stale requests are cancelled and ignored.

5. **What is the difference between `PUT` and `PATCH`? Which one does the board use, and why?**  
   `PUT` replaces the full editable representation of a resource and requires all required fields (`title`, etc.), whereas `PATCH` applies a partial update to only the fields included in the request body. The sprint board (`BoardPage.jsx`) uses `PATCH /api/bugs/:id` with `{ status }` because moving a card across columns only changes its status without resending or risking overwriting other bug fields.

6. **Explain the roles in Scrum and what a sprint goal is. How did you decide your Sprint 1 scope?**  
   Scrum defines three roles: the **Product Owner** (prioritizes the backlog and defines value), the **Scrum Master** (coaches the team and removes blockers), and **Developers** (build and test the increment). A sprint goal is a concise, shared objective that gives the sprint a clear outcome. We selected US-1 through US-6 (18 story points) to match our 1-week Sprint 1 capacity so every core user flow—REST API, routing, CRUD, board, and CI—could reach the Definition of Done.

7. **What is the difference between Continuous Integration, Continuous Delivery and Continuous Deployment? Which does your pipeline implement?**  
   **Continuous Integration (CI)** automatically installs, lints, tests, and builds code on every push or pull request. **Continuous Delivery** packages every passing build so it is ready to deploy manually, while **Continuous Deployment** automatically releases every passing build on `main` to production. Our `.github/workflows/ci.yml` implements **Continuous Integration** (server test matrix + client lint/build + artifact upload) plus a simulated **Continuous Delivery/Deployment** preview job on pushes to `main`.

8. **Why use `npm ci` instead of `npm install` in a pipeline?**  
   `npm ci` installs the exact dependency versions locked in `package-lock.json` after clearing `node_modules`, fails immediately if `package.json` and `package-lock.json` are out of sync, and never modifies the lockfile—making CI builds faster and 100% reproducible.
