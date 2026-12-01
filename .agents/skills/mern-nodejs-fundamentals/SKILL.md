---
name: mern-nodejs-fundamentals
description: >-
  Use this skill when working with Node.js runtime configuration, environment
  variables, CommonJS vs ES Modules, npm scripts, or local dev shell scripts in
  this repository.
---

# Node.js Fundamentals Skill (N in MERN)

Use this runbook when configuring Node.js tooling, environment variables, and scripts across the frontend and backend packages.

## Project Context

This repo uses **two separate Node packages**:
- Root (`package.json`): `"type": "module"` (ESM) for React + Vite frontend (`npm run dev`, `npm run build`, `npm run lint`).
- Backend (`backend/package.json`): `"type": "commonjs"` (CJS) for Express server (`npm --prefix backend run dev`, `npm --prefix backend start`).

## Key Rules

1. **Module system consistency**:
   - In `src/`, use `import` / `export` with explicit extensions (`.js`, `.jsx`).
   - In `backend/src/`, use `require()` / `module.exports` unless `backend/package.json` is explicitly converted to `"type": "module"`.
2. **Environment variables**:
   - Load `require('dotenv').config();` before reading `process.env` (see `backend/src/server.js` and `backend/src/lib/supabase.js`).
   - Backend secrets (`SUPABASE_SECRET_KEY`, `MONGODB_URI`, `JWT_SECRET`) live only in `backend/.env` and must never use the `VITE_` prefix or appear in `src/`.
   - Frontend public config lives in root `.env` with the `VITE_` prefix (`VITE_API_URL`).
3. **Dev server watcher**:
   - `backend/package.json` uses `node --watch src/server.js` for built-in auto-reload without extra runtime dependencies.
4. **Workspace helper scripts**:
   - `./script.sh` — installs root and backend dependencies.
   - `./manage.sh dev` — starts frontend and backend dev servers.
   - `./build.sh` — builds the application.

## Verification Steps

1. Confirm Node.js version compatibility (Node 20.19+ or 22.12+ recommended for Vite 8):
   ```bash
   node -v && npm -v
   ```
2. Validate shell scripts without executing them if edited:
   ```bash
   bash -n script.sh manage.sh build.sh
   ```
