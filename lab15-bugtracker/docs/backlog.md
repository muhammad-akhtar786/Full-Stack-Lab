# BugTracker Product Backlog

## Sprint 1 Plan
- **Sprint Goal:** Deliver a working full-stack Bug Tracker with REST CRUD endpoints, URL-backed filtering, server validation, and automated CI checks.
- **Sprint Length:** 1 week
- **Team Capacity:** 18 story points
- **Selected Stories:** US-1, US-2, US-3, US-4, US-5, US-6 (18 points total)

---

## User Stories

### US-1: Bug Dashboard Summary (3 points) — Label: `feature`
As a QA lead, I want to see bug counts grouped by status on the dashboard so that I can assess release health at a glance.

**Acceptance Criteria:**
- **Given** the BugTracker API has bugs in `open`, `in-progress`, and `resolved` states
- **When** I open `/`
- **Then** I see counts for total, open, in-progress, and resolved bugs along with quick links to filtered lists.

---

### US-2: Filterable Bug List in URL (3 points) — Label: `feature`
As a developer, I want to filter bugs by status, severity, and title keyword in the URL so that I can share exact triage views and keep them on refresh.

**Acceptance Criteria:**
- **Given** I am on `/bugs`
- **When** I select `critical` severity and type `login` in search
- **Then** the URL updates to `/bugs?severity=critical&q=login`, stale requests are cancelled with `AbortController`, and refreshing preserves the filtered results.

---

### US-3: Report & Validate New Bugs (3 points) — Label: `feature`
As a tester, I want to submit a bug report with server-side validation so that incomplete or malformed bug reports are caught clearly.

**Acceptance Criteria:**
- **Given** I am on `/bugs/new`
- **When** I submit a title shorter than 5 characters
- **Then** the server responds with `400` and field error text appears directly under the Title input while the submit button re-enables.
- **When** I submit a valid bug report
- **Then** the server returns `201 Created` and I am redirected to `/bugs/:id`.

---

### US-4: Edit and Delete Bugs (3 points) — Label: `feature`
As a developer, I want to update bug fields or delete duplicate bug reports so that the backlog stays accurate.

**Acceptance Criteria:**
- **Given** I am viewing `/bugs/:id`
- **When** I click Edit and save valid changes
- **Then** `PUT /api/bugs/:id` updates the record and returns me to the details page.
- **When** I click Delete and confirm
- **Then** `DELETE /api/bugs/:id` returns `204` and redirects to `/bugs`.

---

### US-5: Sprint Board with Status Transitions (3 points) — Label: `feature`
As a Scrum Master, I want a 3-column Sprint Board (`Open`, `In Progress`, `Resolved`) with sprint switching so that the team can track resolution progress daily.

**Acceptance Criteria:**
- **Given** I open `/board`
- **When** I click a card's move button
- **Then** `PATCH /api/bugs/:id` updates only `status` and the board and progress bar refresh immediately.

---

### US-6: Automated Testing & GitHub Actions CI (3 points) — Label: `docs`
As a maintainer, I want automated API tests, client linting, and production builds to run on every push and pull request so that regressions are caught before merge.

**Acceptance Criteria:**
- **Given** code is pushed or a PR targets `main`
- **When** GitHub Actions triggers `.github/workflows/ci.yml`
- **Then** `server` tests pass on Node 20 and 22, `client` lint and build succeed, and `client-dist` is uploaded as an artifact.
