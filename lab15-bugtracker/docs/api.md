# Bug Tracker REST API

Base URL: `http://localhost:3000/api`

## Endpoints

| Method | Path | Description | Query / Body | Status Codes |
|---|---|---|---|---|
| `GET` | `/api/health` | Health check | — | `200` |
| `GET` | `/api/bugs` | List bugs with optional filters | `?status=`, `?severity=`, `?sprint=`, `?q=` | `200` |
| `GET` | `/api/bugs/:id` | Get a single bug by ID | — | `200`, `404` |
| `POST` | `/api/bugs` | Report a new bug | JSON (`title`, `description`, `severity`, `status`, `assignee`, `sprint`) | `201`, `400` |
| `PUT` | `/api/bugs/:id` | Replace editable fields of a bug | Full JSON payload | `200`, `400`, `404` |
| `PATCH` | `/api/bugs/:id` | Partially update a bug (e.g. move status) | Partial JSON payload | `200`, `400`, `404` |
| `DELETE` | `/api/bugs/:id` | Delete a bug | — | `204`, `404` |

## Validation Rules

- `title`: required on `POST`/`PUT`, 5–100 characters
- `description`: optional string, max 500 characters
- `severity`: one of `low`, `medium`, `high`, `critical`
- `status`: one of `open`, `in-progress`, `resolved`
- `assignee`: optional string, max 60 characters (defaults to `Unassigned`)
- `sprint`: integer from `1` to `52`

Validation errors return `400 Bad Request`:

```json
{
  "message": "Validation failed",
  "errors": {
    "title": "title must be 5-100 characters"
  }
}
```

## curl Examples

```bash
# GET (list with filters)
curl "http://localhost:3000/api/bugs?status=open&severity=critical"

# GET (single bug)
curl http://localhost:3000/api/bugs/1

# POST (create bug)
curl -X POST http://localhost:3000/api/bugs \
  -H "Content-Type: application/json" \
  -d '{"title":"Checkout button unresponsive on mobile","severity":"high","assignee":"Ayesha","sprint":1}'

# PUT (replace bug)
curl -X PUT http://localhost:3000/api/bugs/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Login form crashes on empty password submit","severity":"critical","status":"in-progress","assignee":"Ayesha Khan","sprint":1}'

# PATCH (partial update - e.g. move on sprint board)
curl -X PATCH http://localhost:3000/api/bugs/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"resolved"}'

# DELETE (remove bug)
curl -X DELETE http://localhost:3000/api/bugs/1 -i
```
