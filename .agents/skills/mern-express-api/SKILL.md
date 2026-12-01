---
name: mern-express-api
description: >-
  Use this skill when creating, modifying, securing, or debugging Express.js
  routes, middleware, validation, or error handling in backend/src/.
---

# Express.js REST API Skill (E in MERN)

Use this runbook when building backend endpoints in `backend/src/`.

## Project Context

- Entry point: `backend/src/server.js`
- Existing task router: `backend/src/routes/tasks.js` (mounted at `/api/tasks`)
- Health endpoint: `GET /api/health`
- Module format: CommonJS (`"type": "commonjs"` in `backend/package.json`)

## Middleware Order in `backend/src/server.js`

Always keep Express middleware in this sequence:
1. `cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' })`
2. `express.json()`
3. Custom request logger (if added)
4. Route mounts (`app.use('/api/tasks', tasksRouter)`, etc.)
5. 404 handler for unmatched `/api/*` routes
6. Global error-handling middleware `(err, req, res, next)` last

## Adding a New Endpoint Checklist

1. Create or edit a router in `backend/src/routes/<resource>.js` using `express.Router()`.
2. Validate `req.body` and `req.params` before touching the database; return `400` with `{ error: '...' }` on invalid input.
3. Whitelist allowed fields on `POST`/`PUT`/`PATCH` (never pass raw `req.body` directly to `.insert()` or `.update()`).
4. Wrap async DB calls in `try/catch` (or forward with `next(err)` to the error middleware).
5. Return consistent HTTP status codes:
   - `200` on `GET` / `PUT`
   - `201` on `POST`
   - `204` on `DELETE`
   - `400` on validation errors, `401` on auth failure, `404` when missing, `500` on unexpected errors.

## Verification Steps

1. Check syntax without starting the server:
   ```bash
   node --check backend/src/server.js backend/src/routes/tasks.js
   ```
2. Run ESLint on backend files:
   ```bash
   npm run lint
   ```
3. Smoke-test running endpoints with `curl`:
   ```bash
   curl -i http://localhost:5000/api/health
   curl -i http://localhost:5000/api/tasks
   ```
