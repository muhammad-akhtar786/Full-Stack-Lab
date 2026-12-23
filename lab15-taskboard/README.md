# CS-301L Lab 15 - TaskBoard

Full-stack mini project for Lab 15:

- **React routes and links** (React Router): `client/`
- **Frontend <-> backend communication with REST** (Express API + `fetch`): `server/`, `client/src/services/api.js`
- **Agile**: sprint board page (`/board`) and templates in `docs/agile-templates.md`
- **CI/CD**: GitHub Actions workflow in `.github/workflows/ci.yml`

## Run locally (two terminals)

```bash
# Terminal 1 - API on http://localhost:3000
cd server
npm install
npm run dev

# Terminal 2 - React app on http://localhost:5173
cd client
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` to the Express server, so there are no CORS problems during development.

## Tests and checks

```bash
cd server && npm test          # Node's built-in test runner (7 API tests)
cd client && npm run lint && npm run build
```

## REST API

| Method | URL | Purpose | Success |
|--------|-----|---------|---------|
| GET | `/api/health` | Health check | 200 |
| GET | `/api/tasks?status=&priority=&sprint=&q=` | List / filter | 200 |
| GET | `/api/tasks/:id` | One task | 200 / 404 |
| POST | `/api/tasks` | Create | 201 / 400 |
| PUT | `/api/tasks/:id` | Replace | 200 / 400 / 404 |
| PATCH | `/api/tasks/:id` | Partial update | 200 / 400 / 404 |
| DELETE | `/api/tasks/:id` | Delete | 204 / 404 |

Try it with curl:

```bash
curl http://localhost:3000/api/tasks
curl -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d '{"title":"Write docs","priority":"low"}'
curl -X PATCH http://localhost:3000/api/tasks/1 -H "Content-Type: application/json" -d '{"status":"done"}'
```

## Routes (React)

| Path | Page |
|------|------|
| `/` | Home |
| `/board?sprint=1` | Sprint board |
| `/tasks?status=&priority=&q=` | Task list |
| `/tasks/new` | New task |
| `/tasks/:id` | Details |
| `/tasks/:id/edit` | Edit |
| `*` | 404 |

## CI/CD

Push this folder to a GitHub repository (the `.github` folder must be in the **repository root**). Every push and pull request to `main` runs: server tests on Node 20 and 22, client lint + build, and uploads the build artifact. A demo "deploy" job runs only on pushes to `main` after both jobs pass.

Note: the data is stored in memory; restarting the server resets it.
