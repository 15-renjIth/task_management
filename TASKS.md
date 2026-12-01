# Project Task Tracker — Organizo MERN Learning Plan

> Actionable sprint & module-wise task list following the 4-phase plan in [MERN_STUDY_GUIDE.md](./MERN_STUDY_GUIDE.md) and [PROJECT_REQUIREMENTS.md](./PROJECT_REQUIREMENTS.md).

## Pipeline Stages

`Backlog` → `To Do` → `In Progress` → `In Review` → `Testing` → `Done`

---

## Summary Board

| Phase | Focus | Tasks | Story Points | Status |
|---|---|---|---|---|
| **Phase 1 (Start Here)** | Tasks CRUD Integration & Config Cleanup | `TASK-01` – `TASK-04` | 10 pts | 🟡 Next Up |
| **Phase 2** | MongoDB & Mongoose ("M" in MERN) | `TASK-05` – `TASK-06` | 8 pts | ⚪ Backlog |
| **Phase 3** | Login & JWT Authentication | `TASK-07` – `TASK-09` | 13 pts | ⚪ Backlog |
| **Phase 4** | Security Hardening & Automated Tests | `TASK-10` – `TASK-12` | 11 pts | ⚪ Backlog |
| **Total** | | **12 Tasks** | **42 pts** | |

---

## Phase 1 — First Implementation: Connect Tasks CRUD (10 pts)

### `TASK-01` · Clean up Environment & Server Config
- **Module:** `Config / Backend` · **Points:** `2` · **Priority:** `High` · **Status:** `To Do`
- **Files:** `backend/src/server.js`, `backend/.env`, `.env`, `.env.example`, `backend/.env.example`, `manage.sh`
- **Checklist:**
  - [ ] Remove debug `console.log("LLLL")` from `backend/src/server.js`
  - [ ] Move `VITE_API_URL=http://localhost:5000/api` from `backend/.env` to root `.env`
  - [ ] Create `.env.example` and `backend/.env.example` (placeholder values only, no secrets)
  - [ ] Fix `INSTALL_SCRIPT` in `manage.sh` to point to `script.sh` instead of `install-dependencies.sh`
  - [ ] Add JSON 404 handler and global error middleware `(err, req, res, next)` in `backend/src/server.js`
- **Verify / Test Check:**
  - `node --check backend/src/server.js` exits `0`
  - `curl -i http://localhost:5000/api/health` returns `200 { "status": "ok" }`
  - `curl -i http://localhost:5000/api/unknown` returns `404` JSON (not HTML)

---

### `TASK-02` · Align Task Data Contract (Frontend ↔ Backend)
- **Module:** `Backend / Frontend` · **Points:** `2` · **Priority:** `High` · **Status:** `To Do`
- **Files:** `backend/src/routes/tasks.js`, `src/components/pages/Tasks.jsx`, `src/components/pages/Dashboard.jsx`
- **Checklist:**
  - [ ] Add `'In Review'` to `validStatuses` in `backend/src/routes/tasks.js` (`['To Do', 'In Progress', 'In Review', 'Completed']`)
  - [ ] Map backend `due_date` (`YYYY-MM-DD`) cleanly for display in `Tasks.jsx` and `Dashboard.jsx`
  - [ ] Derive project tag `color` consistently on the frontend when missing from backend records
- **Verify / Test Check:**
  - `POST /api/tasks` with `status: "In Review"` returns `201 Created`
  - `POST /api/tasks` with invalid status returns `400 Bad Request`

---

### `TASK-03` · Wire `TaskProvider` to Live Backend CRUD API
- **Module:** `Frontend State / API` · **Points:** `3` · **Priority:** `High` · **Status:** `To Do`
- **Files:** `src/context/TaskProvider.jsx`, `src/api/tasks.js`, `src/components/pages/Tasks.jsx`, `src/components/pages/Dashboard.jsx`
- **Checklist:**
  - [ ] Replace `initialTasks` in `TaskProvider.jsx` with `useEffect` calling `getTasks()` from `src/api/tasks.js`
  - [ ] Add `loading` and `error` state in `TaskProvider.jsx` and render loading/error states in `Tasks.jsx` & `Dashboard.jsx`
  - [ ] Wire `addTask` to `createTask()` (send `due_date`, replace temp state with saved response)
  - [ ] Wire status `<select>` and `toggleComplete` to `updateTask(id, changes)`
  - [ ] Wire List view delete (`X` button) to `deleteTask(id)`
- **Verify / Test Check:**
  - Creating, updating status, completing, and deleting a task persists across browser reload (`F5`)
  - `npm run lint && npm run build` passes with 0 errors

---

### `TASK-04` · Add Task Edit & Board Card Actions
- **Module:** `Frontend UI` · **Points:** `3` · **Priority:** `Medium` · **Status:** `To Do`
- **Files:** `src/components/modals/ActionModals.jsx`, `src/components/pages/Tasks.jsx`
- **Checklist:**
  - [ ] Allow `TaskModal` to accept an optional `initialTask` prop for editing
  - [ ] Wire Board card `...` menu to Edit and Delete actions
  - [ ] Add inline validation/error banner if API save fails
- **Verify / Test Check:**
  - Editing a task title/priority/due date updates the card/row and persists via `PUT /api/tasks/:id`

---

## Phase 2 — MongoDB & Mongoose ("M" in MERN) (8 pts)

### `TASK-05` · Connect Express Backend to MongoDB with Mongoose
- **Module:** `Database / Backend` · **Points:** `3` · **Priority:** `High` · **Status:** `Backlog`
- **Files:** `backend/package.json`, `backend/.env`, `backend/src/lib/db.js`, `backend/src/models/Task.js`
- **Checklist:**
  - [ ] Create feature branch (`git checkout -b feature/mern-mongodb`)
  - [ ] Install `mongoose` in `backend/`
  - [ ] Configure `MONGODB_URI` in `backend/.env` (local MongoDB or Atlas)
  - [ ] Create `backend/src/lib/db.js` to connect before `app.listen()`
  - [ ] Create `Task` Mongoose schema (`title`, `project`, `priority`, `status`, `assignee`, `dueDate`, `timestamps`)
- **Verify / Test Check:**
  - Server logs MongoDB connection success on startup and exits `1` if `MONGODB_URI` is missing/invalid

---

### `TASK-06` · Migrate `/api/tasks` & `/api/tasks/stats` to Mongoose
- **Module:** `Backend API` · **Points:** `5` · **Priority:** `High` · **Status:** `Backlog`
- **Files:** `backend/src/routes/tasks.js`, `src/components/pages/Analytics.jsx`
- **Checklist:**
  - [ ] Replace Supabase queries in `backend/src/routes/tasks.js` with `Task.find`, `Task.create`, `Task.findByIdAndUpdate`, `Task.findByIdAndDelete`
  - [ ] Validate `:id` with `mongoose.isValidObjectId(id)` (`400` on invalid ID)
  - [ ] Add `GET /api/tasks/stats` endpoint returning counts by status (`To Do`, `In Progress`, `In Review`, `Completed`)
  - [ ] Connect `Analytics.jsx` summary cards to live stats
- **Verify / Test Check:**
  - All CRUD endpoints pass `curl` smoke tests using MongoDB `_id` / `id`

---

## Phase 3 — Login & JWT Authentication (13 pts)

### `TASK-07` · Implement Backend Auth (`/api/auth/*`)
- **Module:** `Auth / Backend` · **Points:** `5` · **Priority:** `High` · **Status:** `Backlog`
- **Files:** `backend/src/models/User.js`, `backend/src/routes/auth.js`, `backend/src/middleware/auth.js`
- **Checklist:**
  - [ ] Install `bcryptjs` and `jsonwebtoken` in `backend/`
  - [ ] Create `User` model (`name`, `email` unique, `passwordHash`, `role`)
  - [ ] Build `POST /api/auth/register` (hash password, reject duplicate email with `409`)
  - [ ] Build `POST /api/auth/login` (verify hash, sign JWT using `JWT_SECRET`)
  - [ ] Build `GET /api/auth/me` and `requireAuth` middleware
- **Verify / Test Check:**
  - Register → `201`, duplicate email → `409`, wrong password → `401`, response never includes `passwordHash`

---

### `TASK-08` · Scope Tasks to Logged-in User (IDOR Protection)
- **Module:** `Auth / Security` · **Points:** `3` · **Priority:** `High` · **Status:** `Backlog`
- **Files:** `backend/src/models/Task.js`, `backend/src/routes/tasks.js`, `backend/src/server.js`
- **Checklist:**
  - [ ] Add `ownerId` (`ObjectId` ref `'User'`) to `Task` schema
  - [ ] Apply `requireAuth` middleware to `/api/tasks`
  - [ ] Filter `GET`, `PUT`, `DELETE` queries by `{ _id: id, ownerId: req.user.id }`
- **Verify / Test Check:**
  - Unauthenticated `/api/tasks` returns `401`
  - User A cannot read, edit, or delete User B's task (`404` / `403`)

---

### `TASK-09` · Connect `LoginPage.jsx` & Add `<ProtectedRoute>`
- **Module:** `Auth / Frontend` · **Points:** `5` · **Priority:** `High` · **Status:** `Backlog`
- **Files:** `src/context/AuthProvider.jsx`, `src/components/auth/LoginPage.jsx`, `src/components/auth/ProtectedRoute.jsx`, `src/App.jsx`, `src/api/tasks.js`
- **Checklist:**
  - [ ] Create `AuthProvider` managing `user`, `token`, `login()`, `register()`, `logout()`
  - [ ] Attach `Authorization: Bearer <token>` in `src/api/tasks.js` (and auto-logout on `401`)
  - [ ] Connect `LoginPage.jsx` email/password form + Sign Up toggle + inline error message
  - [ ] Wrap `AppLayout` routes in `<ProtectedRoute>` in `src/App.jsx`
- **Verify / Test Check:**
  - Visiting `/dashboard` logged out redirects to `/login`; signing in loads user tasks and redirects to `/dashboard`

---

## Phase 4 — Security Hardening, Tests & Pipeline (11 pts)

### `TASK-10` · Backend Security Hardening
- **Module:** `Security` · **Points:** `3` · **Priority:** `High` · **Status:** `Backlog`
- **Files:** `backend/src/server.js`, `backend/src/middleware/validate.js`
- **Checklist:**
  - [ ] Install and configure `helmet` and `express-rate-limit` (strict limiter on `/api/auth/*`)
  - [ ] Add `zod` schema validation middleware (prevent malformed types & NoSQL operator injection)
  - [ ] Set `express.json({ limit: '100kb' })` and allowlist CORS origins via `FRONTEND_URL`
- **Verify / Test Check:**
  - Exceeding auth rate limit returns `429 Too Many Requests`
  - Payload `{ "title": { "$ne": "" } }` returns `400 Bad Request`

---

### `TASK-11` · Backend & Frontend Automated Test Suite
- **Module:** `Testing` · **Points:** `5` · **Priority:** `Medium` · **Status:** `Backlog`
- **Files:** `backend/package.json`, `backend/tests/*.test.js`, `src/__tests__/*.test.jsx`
- **Checklist:**
  - [ ] Implement backend API tests (`API-01` through `API-14` from `PROJECT_REQUIREMENTS.md`)
  - [ ] Implement frontend tests with `vitest` + `@testing-library/react` (`UI-01` through `UI-08`)
  - [ ] Wire `npm test` and `npm --prefix backend test`
- **Verify / Test Check:**
  - Both test suites pass with 0 skipped/failing tests

---

### `TASK-12` · CI Workflow & Docker Verification
- **Module:** `DevOps / Pipeline` · **Points:** `3` · **Priority:** `Low` · **Status:** `Backlog`
- **Files:** `.github/workflows/ci.yml`, `Dockerfile`, `docker-compose.yml`
- **Checklist:**
  - [ ] Add GitHub Actions workflow running `npm run lint`, `npm run build`, and tests on push/PR
  - [ ] Verify multi-container local run (frontend + backend + MongoDB) via Docker Compose
- **Verify / Test Check:**
  - CI pipeline passes green on PR; `docker compose up --build` serves frontend and API cleanly
