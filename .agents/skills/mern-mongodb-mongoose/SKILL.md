---
name: mern-mongodb-mongoose
description: >-
  Use this skill when adding MongoDB and Mongoose models, connecting the backend
  to MongoDB, or migrating endpoints in this task_management app from Supabase
  to MongoDB for MERN stack learning.
---

# MongoDB & Mongoose Skill (M in MERN)

Use this runbook to work with MongoDB and Mongoose in `backend/`. Note that this repository currently connects to PostgreSQL via `backend/src/lib/supabase.js`; follow these steps when building or practicing the MongoDB ("M") layer.

## Project Context

- Backend root: `backend/`
- Current DB client: `backend/src/lib/supabase.js`
- Task route consumer: `backend/src/routes/tasks.js`
- Env config: `backend/.env`

## Setup Steps

1. Install Mongoose inside `backend/`:
   ```bash
   npm --prefix backend install mongoose
   ```
2. Add `MONGODB_URI` to `backend/.env` (never commit secrets):
   ```dotenv
   MONGODB_URI=mongodb://127.0.0.1:27017/task_management
   ```
3. Create a connection helper at `backend/src/lib/db.js`:
   - Call `mongoose.connect(process.env.MONGODB_URI)` before starting `app.listen()` in `backend/src/server.js`.
   - Log connection success or exit with code `1` on failure.
4. Define schemas under `backend/src/models/` (for example `backend/src/models/Task.js`):
   - `title`: `{ type: String, required: true, trim: true }`
   - `project`: `{ type: String, default: 'Product' }`
   - `priority`: `{ type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' }`
   - `status`: `{ type: String, enum: ['To Do', 'In Progress', 'In Review', 'Completed'], default: 'To Do' }`
   - `assignee`: `{ type: String, default: null }`
   - `dueDate`: `{ type: Date, default: null }`
   - Enable `{ timestamps: true }` to auto-manage `createdAt` and `updatedAt`.

## CRUD Mapping (Supabase → Mongoose)

| Operation | Route | Mongoose Method |
|---|---|---|
| List all | `GET /api/tasks` | `Task.find().sort({ createdAt: -1 })` |
| Create | `POST /api/tasks` | `Task.create(validatedBody)` |
| Update | `PUT /api/tasks/:id` | `Task.findByIdAndUpdate(id, updates, { new: true, runValidators: true })` |
| Delete | `DELETE /api/tasks/:id` | `Task.findByIdAndDelete(id)` |

## Validation Check

1. Validate MongoDB ObjectIds with `mongoose.isValidObjectId(req.params.id)` and return `400` before querying.
2. Start the backend (`npm --prefix backend run dev`) and verify `GET /api/health` and `GET /api/tasks` respond without connection errors.
