# Sprint 1 Report — BugTracker

## Sprint Summary
- **Sprint Goal:** Deliver a working full-stack Bug Tracker with REST CRUD endpoints, URL-backed filtering, server validation, and automated CI checks.
- **Planned Story Points:** 18 (US-1 through US-6)
- **Completed Story Points:** 18 (100%)
- **Carried Over:** None

| Story ID | Title | Points | Status | Linked Branch |
|---|---|---|---|---|
| US-1 | Bug Dashboard Summary | 3 | Done | `feature/1-dashboard-and-routing` |
| US-2 | Filterable Bug List in URL | 3 | Done | `feature/2-bugs-list-filters` |
| US-3 | Report & Validate New Bugs | 3 | Done | `feature/3-bug-form-validation` |
| US-4 | Edit and Delete Bugs | 3 | Done | `feature/3-bug-form-validation` |
| US-5 | Sprint Board with Status Transitions | 3 | Done | `feature/4-sprint-board-patch` |
| US-6 | Automated Testing & GitHub Actions CI | 3 | Done | `feature/5-ci-workflow-and-docs` |

---

## Definition of Done (DoD)
- [x] Feature implemented on a dedicated branch and merged via PR/review flow
- [x] Server-side validation and JSON error handling implemented
- [x] Automated API tests written (`node --test`, 8 passing tests)
- [x] Frontend passes `oxlint` with 0 warnings/errors and `vite build` succeeds
- [x] No browser console errors or unhandled promise rejections
- [x] Documentation updated (`README.md`, `docs/api.md`, `docs/backlog.md`, `docs/sprint-report.md`)

---

## Sprint Retrospective

| Went Well | To Improve | One Concrete Action (Owner) |
|---|---|---|
| Separating `api.js` and `useFetch.js` early prevented duplicate `fetch` logic and handled `AbortController` cleanly across all pages. | In-memory storage resets whenever the API server restarts during manual testing. | Add an optional JSON file or PostgreSQL persistence adapter behind `createBugStore()` in Sprint 2 (Backend owner). |
