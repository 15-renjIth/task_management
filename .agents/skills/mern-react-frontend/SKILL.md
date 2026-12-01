---
name: mern-react-frontend
description: >-
  Use this skill when adding React pages, routes, context state, or API
  integrations in src/ using React 19, React Router v7, Vite, and ESLint.
---

# React Frontend Skill (R in MERN)

Use this runbook when building UI features, routes, and state in `src/`.

## Project Architecture Rules

- **Routing only in `src/App.jsx`**: Keep `src/App.jsx` strictly for `<TaskProvider>` and `<Routes>`. Do not put `useState`, `useMemo`, or layout JSX inside `App.jsx`.
- **Router setup**: `<BrowserRouter>` wraps `<App />` in `src/main.jsx`.
- **Shared state**: Keep shared state in `src/context/TaskProvider.jsx` and expose it via `useTasks()` in `src/context/taskContext.js` (kept separate so `react-refresh/only-export-components` stays clean).
- **Layout shell**: `src/components/layout/AppLayout.jsx` owns `Sidebar`, `Topbar`, `Footer`, `<Outlet />`, and modals.
- **Pages**: Place route page components in `src/components/pages/` (`Dashboard.jsx`, `Tasks.jsx`, `Analytics.jsx`, `Team.jsx`).
- **Reusable UI**: Place shared small components (`PageHead`, `Stat`, `Priority`) in `src/components/common/UiElements.jsx`.
- **API calls**: Place `fetch` wrappers in `src/api/` (see `src/api/tasks.js` using `VITE_API_URL`).

## Steps to Add a New Page Route

1. Create `src/components/pages/<PageName>.jsx` with a default-exported component.
2. Register the route inside `<Route element={<AppLayout />}>` in `src/App.jsx`.
3. Add a nav entry in `NAV_ITEMS` in `src/components/layout/AppLayout.jsx` (used by both `<NavLink>` in `Sidebar` and the breadcrumb in `Topbar`).
4. When connecting a page to backend data, fetch inside `useEffect` with `loading` and `error` state plus a cancellation flag to prevent stale updates on unmount.

## Verification Steps

Run both lint and production build from the project root after changes:
```bash
npm run lint && npm run build
```
