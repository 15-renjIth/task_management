# Step-by-Step MERN Stack Learning Plan (`Organizo` Task Management)

This learning guide is built specifically around this repository (**Organizo**), whose UI was designed and generated with [Google Stitch](https://stitch.google.com/) and exported into React components. Instead of building throwaway toy demos, you will learn the **MERN** stack (**M**ongoDB, **E**xpress, **R**eact, **N**ode.js) step by step by completing the real remaining backend, database, authentication, security, and test layers of this application.

> Related docs: [PROJECT_REQUIREMENTS.md](./PROJECT_REQUIREMENTS.md) · [README.md](./README.md) · Workspace skills in `.agents/skills/`

---

## Where You Are Starting From

```text
Google Stitch UI (Done)
   └── React 19 + React Router v7 + TaskProvider Context (Done, uses mock data)
          └── Express 5 REST API + Supabase client (Tasks CRUD built, Auth/Tests missing)
                 └── Target MERN Goal: MongoDB/Mongoose + Auth + Security + Tests
```

| Stack Letter | Current Repo State | What You Will Learn & Build |
|---|---|---|
| **M — MongoDB** | Currently using Supabase PostgreSQL (`backend/src/lib/supabase.js`) | Learn NoSQL schemas, Mongoose models (`Task`, `User`), references, and CRUD queries (or compare SQL vs MongoDB) |
| **E — Express.js** | `backend/src/server.js` + `backend/src/routes/tasks.js` | Learn middleware pipelines, auth guards, request validation, centralized error handling, and security headers |
| **R — React** | Stitch UI split into `src/components/pages/`, `TaskProvider.jsx`, `App.jsx` | Learn `useEffect` data fetching, loading/error states, optimistic/API-backed CRUD, protected routes, and form validation |
| **N — Node.js** | CommonJS backend (`backend/package.json`) + ESM frontend (`package.json`) | Learn Node runtime, `dotenv` secrets, async/await patterns, `node --test`, and process/script management |

---

## Step-by-Step Learning Roadmap (8 Steps)

### Step 1: Master the Existing React & Router Architecture (Week 1)
**Goal:** Understand how the Stitch UI is structured and how URL routing + shared state work before touching APIs.

- **Study these files in order:**
  1. [src/main.jsx](./src/main.jsx) — `<BrowserRouter>` wrapping `<App />`
  2. [src/App.jsx](./src/App.jsx) — pure route definitions (`/login`, `/dashboard`, `/tasks`, `/analytics`, `/team`)
  3. [src/components/layout/AppLayout.jsx](./src/components/layout/AppLayout.jsx) — `Sidebar` (`<NavLink>`), `Topbar` (`useLocation`), `<Outlet />`, modals
  4. [src/context/taskContext.js](./src/context/taskContext.js) & [src/context/TaskProvider.jsx](./src/context/TaskProvider.jsx) — shared state via Context + custom hook `useTasks()`
  5. [src/components/pages/Tasks.jsx](./src/components/pages/Tasks.jsx) — Board & List views, filtering, status updates
- **Concepts to learn:** JSX, `useState`, `useMemo`, Context API, React Router (`Routes`, `Route`, `NavLink`, `Outlet`, `useNavigate`).
- **Mini-exercise:** Add an **Edit Task** modal using `TaskModal` as a reference so clicking a task's `...` menu opens a pre-filled form.

---

### Step 2: Node.js & Express.js Request Lifecycle (Week 2)
**Goal:** Understand how the backend handles HTTP requests, environment variables, and validation.

- **Study these files:**
  1. [backend/package.json](./backend/package.json) — `"type": "commonjs"`, `node --watch src/server.js`
  2. [backend/src/server.js](./backend/src/server.js) — `dotenv`, `cors`, `express.json()`, `/api/health`, router mounting
  3. [backend/src/routes/tasks.js](./backend/src/routes/tasks.js) — `validateTask()`, field whitelisting (`allowedFields`), HTTP status codes (`200`, `201`, `204`, `400`, `404`, `500`)
- **Concepts to learn:** CommonJS vs ESM, `process.env`, middleware execution order (`next()`), REST conventions, input sanitization.
- **Mini-exercises:**
  1. Remove the debug `console.log("LLLL")` in `backend/src/server.js`.
  2. Add a request logger middleware and a global error handler `(err, req, res, next)` at the bottom of `backend/src/server.js`.
  3. Add `GET /api/tasks/stats` returning counts grouped by status (`To Do`, `In Progress`, `In Review`, `Completed`).
  4. Test every endpoint using `curl` or Thunder Client / Postman.

---

### Step 3: Connect React Frontend to Express Backend (Week 3)
**Goal:** Replace hardcoded `initialTasks` (`src/data.js`) with live API calls from [src/api/tasks.js](./src/api/tasks.js).

- **Concepts to learn:** `fetch()`, Promises, `async/await`, `useEffect` on mount (with cleanup flag), `loading` and `error` UI states, CORS, and aligning frontend/backend data contracts.
- **Tasks to complete:**
  1. Align task schema fields across frontend and backend (`status` including `'In Review'` if needed, `due_date` vs `due`).
  2. In `TaskProvider.jsx`, call `getTasks()` inside `useEffect` and track `loading` / `error` states.
  3. Wire `addTask`, status `<select>` updates, `toggleComplete`, and delete (`X` button) to `createTask`, `updateTask`, and `deleteTask`.
  4. Move `VITE_API_URL` out of `backend/.env` into the root `.env` (since `VITE_*` is read by Vite on the frontend).

---

### Step 4: Learn MongoDB & Mongoose — The "M" in MERN (Weeks 4–5)
**Goal:** Learn document databases and build the Mongoose data layer (either replacing Supabase or running on a dedicated `mern_mongodb` git branch so you keep both).

- **Follow skill:** [.agents/skills/mern-mongodb-mongoose/SKILL.md](./.agents/skills/mern-mongodb-mongoose/SKILL.md)
- **Concepts to learn:**
  - Documents & Collections vs SQL rows & tables
  - MongoDB Atlas (cloud) vs local `mongod`
  - Mongoose `Schema`, `model`, built-in validators (`required`, `enum`, `trim`), `{ timestamps: true }`
  - ObjectId validation (`mongoose.isValidObjectId`) and referencing users (`ref: 'User'`)
- **Build:**
  1. `backend/src/lib/db.js` — `mongoose.connect(process.env.MONGODB_URI)`
  2. `backend/src/models/Task.js` & `backend/src/models/User.js`
  3. Update `backend/src/routes/tasks.js` to use `Task.find()`, `Task.create()`, `Task.findByIdAndUpdate()`, `Task.findByIdAndDelete()`.

---

### Step 5: Authentication & Login Flow (Week 6)
**Goal:** Turn [src/components/auth/LoginPage.jsx](./src/components/auth/LoginPage.jsx) from a UI mockup into real user authentication.

- **Concepts to learn:**
  - Password hashing with `bcryptjs` (never store plain-text passwords)
  - Stateless auth with **JWT** (`jsonwebtoken`) — access tokens, expiration, `Authorization: Bearer <token>`
  - Auth middleware (`requireAuth`) that verifies the token and attaches `req.user`
  - React `AuthContext` + `<ProtectedRoute>` wrapper in `src/App.jsx`
- **Build:**
  1. Backend endpoints: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
  2. Protect `/api/tasks` with `requireAuth` and filter tasks by `userId: req.user.id`
  3. Connect `LoginPage.jsx` email/password form and add a Sign Up toggle + error alert.

---

### Step 6: Server-Side Config & Security Hardening (Week 7)
**Goal:** Make your Express server production-safe and clean up configuration issues.

- **Concepts to learn:** OWASP API basics, HTTP security headers, rate limiting, strict CORS, input schema validation, secret hygiene.
- **Tasks to complete:**
  1. Add `helmet` for secure HTTP headers.
  2. Add `express-rate-limit` on `/api/auth/*` and `/api/*` to prevent brute-force attacks.
  3. Enforce strict `cors` allowlist (reject unknown origins in production) and set JSON body size limits (`express.json({ limit: '100kb' })`).
  4. Validate request bodies with `zod` or `joi` middleware instead of manual `if` chains.
  5. Create `.env.example` (root) and `backend/.env.example` (no real secrets) and fix `manage.sh` (`script.sh` reference).

---

### Step 7: Testing — Backend API & Frontend UI (Week 8)
**Goal:** Write automated tests so you know your CRUD, auth, and security rules work after every change.

- **Concepts to learn:** Unit tests vs integration tests, HTTP testing with `supertest`, React component testing with `vitest` + `@testing-library/react`, mocking API calls.
- **Tasks to complete:**
  1. Backend tests (using Node's built-in `node --test` or `vitest` + `supertest`) for `/api/health`, `/api/tasks` CRUD, validation `400` cases, and `401` unauthorized checks.
  2. Frontend tests (`vitest` + `@testing-library/react`) for `LoginPage`, `TaskModal`, task search filtering, and `Tasks` Board/List switching.

---

### Step 8: Build, Docker & Deployment (Week 9)
**Goal:** Package and run the fullstack app reliably outside `localhost`.

- **Concepts to learn:** Vite production builds (`npm run build`), reverse proxies, environment separation (dev vs prod), Dockerfiles & Docker Compose, CI checks (`npm run lint && npm run build && npm test`).

---

## Suggested Weekly Practice Habit

| Time | Focus | Rule |
|---|---|---|
| **30 min** | Read concept (MDN / Express / Mongoose / React docs) | Read only what you need for the current step |
| **60–90 min** | Implement in `task_management` | Always commit working increments on a feature branch |
| **15 min** | Test & verify | Run `npm run lint`, `npm run build`, and `curl`/test suite before stopping |
