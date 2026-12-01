# Project Requirements & Implementation Audit — Organizo Task Management

> **Project Type:** Fullstack Task Management Application (UI sourced from [Google Stitch](https://stitch.google.com/))  
> **Current Branch:** `server_supabase_api_config`  
> **Target Stack:** React 19 + React Router v7 + Node.js + Express 5 + MongoDB/Mongoose (MERN learning target; currently wired to Supabase on backend)

---

## 1. Current Implementation Audit (What Exists vs. Balance Remaining)

### 1.1 UI Modules (Google Stitch → React Components)

| Module | Route | Component File(s) | Current Status | Balance / Missing Work |
|---|---|---|---|---|
| **App Shell & Nav** | Layout wrapper | `src/components/layout/AppLayout.jsx` | ✅ Implemented (`Sidebar`, `Topbar`, `Footer`, mobile drawer) | Wire "Your Projects" sidebar filters, Notifications popover, and user profile from real auth state |
| **Login / Auth UI** | `/login` | `src/components/auth/LoginPage.jsx` | ⚠️ UI mockup only | Connect email/password submit to `/api/auth/login`, add Sign Up mode, validation/error states, and real OAuth or remove placeholder alerts |
| **Dashboard** | `/dashboard` | `src/components/pages/Dashboard.jsx` | ⚠️ Uses local mock tasks | Connect stats (`Total`, `Completed`, `Pending`), "Today's focus", and "Recent activity" to live backend data |
| **Tasks Workspace** | `/tasks` | `src/components/pages/Tasks.jsx` | ⚠️ Local state only | Persist Create/Update/Delete/Status changes to backend; add Task Edit modal/drawer; fix `'In Review'` status mismatch with backend |
| **Analytics** | `/analytics` | `src/components/pages/Analytics.jsx` | ⚠️ Static chart/donut values | Compute real completion trends, focus breakdown, and sprint metrics from `GET /api/tasks/stats` |
| **Team Workspace** | `/team` | `src/components/pages/Team.jsx` | ⚠️ Hardcoded `people` array | Persist team members & invitations (`InviteModal`) to backend database |
| **Modals** | Overlay | `src/components/modals/ActionModals.jsx` | ⚠️ Local submit / `alert()` | Connect `TaskModal` to async API with loading/error feedback; connect `InviteModal` to `/api/team/invite` |

---

### 1.2 CRUD Operations Audit

| Operation | Backend (`backend/src/routes/tasks.js`) | Frontend (`src/api/tasks.js` + `TaskProvider.jsx`) | Gap Found |
|---|---|---|---|
| **Create (`POST /api/tasks`)** | ✅ Implemented with validation (`title`, `project`, `priority`, `status`, `assignee`, `due_date`) | ❌ `src/api/tasks.js` defines `createTask()`, but `TaskProvider.jsx` pushes a local `Date.now()` object instead | Wire `TaskProvider.addTask` to `createTask()`, handle loading/errors, replace hardcoded `assignee: 'JD'` and `due: form.due \|\| 'Nov 02'` |
| **Read (`GET /api/tasks`)** | ✅ Implemented (orders by `created_at DESC`) | ❌ `TaskProvider.jsx` initializes from hardcoded `initialTasks` in `src/data.js` | Fetch via `getTasks()` in `useEffect` on mount; add loading spinner and error banner |
| **Update (`PUT /api/tasks/:id`)** | ✅ Implemented with ID check, `validateTask(..., true)`, and `allowedFields` whitelist | ❌ `Tasks.jsx` and `toggleComplete` only mutate React state (`setTasks`) | Wire status dropdown and complete toggle to `updateTask(id, changes)`; add full task edit modal (title, priority, due date, project) |
| **Delete (`DELETE /api/tasks/:id`)** | ✅ Implemented (`204 No Content`, `404` if missing) | ❌ `Tasks.jsx` List view `X` button only filters React state | Wire delete button to `deleteTask(id)` with confirmation/rollback; add delete action on Board cards too |
| **Data Contract Alignment** | `status` only allows `['To Do', 'In Progress', 'Completed']`; date field is `due_date` (`YYYY-MM-DD`) | Frontend Kanban uses 4 columns including `'In Review'`, reads `task.due`, `task.subtasks`, `task.color` | **Mismatch:** Add `'In Review'` to backend `validStatuses`, unify `due_date` formatting, and compute/store `color` & `subtasks` consistently |

---

### 1.3 Authentication & User Management Requirements (Balance)

Currently **0% implemented** on the backend (`LoginPage.jsx` navigates directly to `/dashboard` on click):

- [ ] **User Model / Table**: `name`, `email` (unique), `passwordHash`, `role` (`Owner`, `Admin`, `Editor`, `Viewer`), `createdAt`
- [ ] **Register (`POST /api/auth/register`)**: Validate email & password strength (min 8 chars), hash password with `bcryptjs`, reject duplicate emails with `409`
- [ ] **Login (`POST /api/auth/login`)**: Verify password hash, issue signed JWT (`jsonwebtoken`) with expiration (e.g., `1d` or `7d`)
- [ ] **Current User (`GET /api/auth/me`)**: Return logged-in user profile from valid JWT
- [ ] **Protected Routes (Backend)**: `requireAuth` middleware applied to `/api/tasks`, `/api/team`, `/api/stats`
- [ ] **Protected Routes (Frontend)**: `AuthProvider` + `<ProtectedRoute>` redirecting unauthenticated users to `/login`; attach `Authorization: Bearer <token>` in `src/api/tasks.js`

---

### 1.4 Server-Side Configuration Audit & Fixes Needed

| Item | Current State | Required Fix |
|---|---|---|
| **Debug Log** | `backend/src/server.js` line 25 has `console.log("LLLL");` | Remove debug log |
| **Env Variables Mismatch** | `backend/.env` contains `VITE_API_URL` (unused by backend); `README.md` refers to `SUPABASE_SERVICE_ROLE_KEY` while `backend/src/lib/supabase.js` reads `SUPABASE_SECRET_KEY` | Move `VITE_API_URL` to root `.env`; align env var docs; add `.env.example` and `backend/.env.example` |
| **Shell Script Mismatch** | `manage.sh` line 10 points `INSTALL_SCRIPT` to `install-dependencies.sh`, while the repo file is `script.sh` | Update `manage.sh` to use `script.sh` (or rename consistently) |
| **Global Error & 404 Middleware** | Only route-local `try/catch`; unmatched routes return default Express HTML 404 | Add JSON 404 handler and global `(err, req, res, next)` error middleware in `backend/src/server.js` |
| **MongoDB / Mongoose Setup (MERN)** | Only `@supabase/supabase-js` is installed in `backend/package.json` | Install `mongoose`, add `MONGODB_URI` connection (`backend/src/lib/db.js`), and create Mongoose schemas (`Task`, `User`) |
| **Graceful Shutdown & Body Limits** | `express.json()` has no explicit limit; no DB disconnect on `SIGINT`/`SIGTERM` | Set `express.json({ limit: '100kb' })` and handle process signals cleanly |

---

## 2. Security Requirements Checklist

- [ ] **Authentication Enforcement**: Every task/team/analytics API endpoint returns `401 Unauthorized` when JWT is missing, malformed, or expired
- [ ] **Authorization / IDOR Prevention**: Tasks store `ownerId` (or workspace membership); `GET`/`PUT`/`DELETE /api/tasks/:id` verifies the requester owns or belongs to the task's workspace (`403` / `404` otherwise)
- [ ] **Password Security**: Passwords hashed with `bcryptjs` (cost factor `>= 10`); `passwordHash` explicitly excluded from all API JSON responses
- [ ] **HTTP Security Headers**: Enable `helmet()` in `backend/src/server.js`
- [ ] **Rate Limiting**: Enable `express-rate-limit` (stricter limit on `/api/auth/login` and `/api/auth/register`, e.g., 10–20 req / 15 min)
- [ ] **CORS Allowlist**: Restrict `origin` in `cors()` via `FRONTEND_URL` (support comma-separated origins for dev/prod; avoid wildcard `*` with credentials)
- [ ] **Schema Validation & NoSQL Injection Protection**: Validate all payloads with `zod` (reject unexpected fields/operators like `$gt`, `$ne`)
- [ ] **Secret Hygiene**: Keep `SUPABASE_SECRET_KEY`, `MONGODB_URI`, and `JWT_SECRET` out of git and never prefix backend secrets with `VITE_`

---

## 3. Test Case Requirements & Verification Matrix

Currently `backend/package.json` has `"test": "echo \"Error: no test specified\" && exit 1"` and root `package.json` has no test runner. Implement the following test suites:

### 3.1 Backend API Test Cases (`node --test` / `vitest` + `supertest`)

| ID | Category | Test Case | Expected Result |
|---|---|---|---|
| **API-01** | Health | `GET /api/health` | `200 OK` with `{ status: "ok" }` |
| **API-02** | Auth | `POST /api/auth/register` with valid payload | `201 Created`, user returned without `passwordHash`, JWT issued |
| **API-03** | Auth | `POST /api/auth/register` with existing email | `409 Conflict` |
| **API-04** | Auth | `POST /api/auth/login` with wrong password | `401 Unauthorized` |
| **API-05** | Security | `GET /api/tasks` without `Authorization` header | `401 Unauthorized` |
| **API-06** | Create | `POST /api/tasks` with valid title, priority, status, due_date | `201 Created` with persisted task |
| **API-07** | Validation | `POST /api/tasks` with empty title, invalid priority, or bad `due_date` (`2026-02-31`) | `400 Bad Request` with descriptive error |
| **API-08** | Read | `GET /api/tasks` as authenticated user | `200 OK`, returns only that user's/workspace's tasks |
| **API-09** | Update | `PUT /api/tasks/:id` with partial update (`{ status: "Completed" }`) | `200 OK` with updated task |
| **API-10** | Update | `PUT /api/tasks/:id` with empty body `{}` or unknown ID | `400 Bad Request` (empty) / `404 Not Found` (missing) |
| **API-11** | Security | `PUT` or `DELETE /api/tasks/:id` owned by another user | `403 Forbidden` or `404 Not Found` |
| **API-12** | Delete | `DELETE /api/tasks/:id` owned by current user | `204 No Content`, subsequent `GET` does not include it |
| **API-13** | Security | `POST /api/tasks` with NoSQL injection payload (`{ title: { $ne: "" } }`) | `400 Bad Request` (rejected by type validation) |
| **API-14** | Security | Exceed auth rate limit on `/api/auth/login` | `429 Too Many Requests` |

### 3.2 Frontend UI & Routing Test Cases (`vitest` + `@testing-library/react`)

| ID | Area | Test Case | Expected Result |
|---|---|---|---|
| **UI-01** | Routing | Navigate to `/`, `/dashboard`, `/tasks`, `/analytics`, `/team`, `/login` | Correct page renders; unknown paths redirect to `/dashboard` |
| **UI-02** | Auth Guard | Visit `/tasks` while logged out | Redirects to `/login` |
| **UI-03** | Login | Submit `LoginPage` form with valid/invalid credentials | Valid redirects to `/dashboard`; invalid renders inline error message |
| **UI-04** | Tasks Read | Mount app with mocked `GET /api/tasks` | Shows loading state first, then renders returned tasks; shows error UI if API fails |
| **UI-05** | Tasks Create | Open `TaskModal`, fill title/priority/due date, submit | Calls `POST /api/tasks`, closes modal, updates task list, navigates to `/tasks` |
| **UI-06** | Tasks View | Toggle Board / List view and search via `Topbar` input | Filters tasks by title/project/assignee in both views |
| **UI-07** | Tasks Update | Change task status via `<select>` or toggle complete circle | Calls `PUT /api/tasks/:id` and updates badge/counts |
| **UI-08** | Tasks Delete | Click delete button in List view | Calls `DELETE /api/tasks/:id` and removes task from state |

### 3.3 Pre-Merge Verification Gate

Every feature PR should pass:
1. `npm run lint` (0 ESLint errors/warnings)
2. `npm run build` (Vite production bundle succeeds)
3. `node --check backend/src/server.js` (and backend route/model files)
4. `npm test` & `npm --prefix backend test` (all UI and API tests pass)
