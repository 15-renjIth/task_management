---
name: mern-fullstack-feature
description: >-
  Use this skill when implementing an end-to-end fullstack feature spanning
  database schema, Express API, frontend API client, React Context/page, and
  routing in this task_management application.
---

# Fullstack MERN Feature Workflow

Use this end-to-end checklist whenever building a feature that crosses the database, Express backend, and React frontend.

## Implementation Order

1. **Database Layer** (`backend/src/models/` or Supabase table):
   - Define fields, types, enums, and defaults.
   - Verify required indexes or foreign/object ID references.
2. **Backend Route** (`backend/src/routes/` + `backend/src/server.js`):
   - Implement route handler(s) with input validation and proper status codes (`200`, `201`, `204`, `400`, `404`, `500`).
   - Mount router in `backend/src/server.js`.
   - Test with `curl` before touching the frontend.
3. **Frontend API Client** (`src/api/`):
   - Add typed/clean `fetch` helpers (following `src/api/tasks.js` `request()` pattern).
   - Handle `!response.ok` by throwing the server's `body.error` message.
4. **State & Context** (`src/context/TaskProvider.jsx` or feature context/hook):
   - Fetch initial data in `useEffect` with `loading` and `error` state.
   - Keep optimistic or server-confirmed state updates immutable.
5. **UI Page & Route** (`src/components/pages/`, `src/App.jsx`, `src/components/layout/AppLayout.jsx`):
   - Build the page component, render loading/error states, add `<Route>` in `src/App.jsx`, and link it in `Sidebar` if user-facing.

## Cross-Origin (CORS) Check

- Frontend runs on `http://localhost:5173`; backend runs on `http://localhost:5000`.
- Ensure `FRONTEND_URL` in `backend/.env` matches the frontend origin and `VITE_API_URL` in root `.env` matches `http://localhost:5000/api`.

## Final Verification

1. Run syntax check on modified backend files:
   ```bash
   node --check backend/src/server.js
   ```
2. Run ESLint and production build:
   ```bash
   npm run lint && npm run build
   ```
3. Verify the API and UI together (`./manage.sh dev` or separate terminal processes) and confirm network requests return expected status codes in DevTools.
