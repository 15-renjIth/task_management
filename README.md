# Task Management (Organizo)

A fullstack task management application whose UI was built from [Google Stitch](https://stitch.google.com/) and structured with **React 19, React Router v7, Vite, Node.js, Express.js, and Supabase** (with a step-by-step roadmap to extend into a full **MERN** stack with MongoDB/Mongoose, Auth, Security, and Automated Tests).

## Documentation & Learning Guides

- **[MERN_STUDY_GUIDE.md](./MERN_STUDY_GUIDE.md)** — Step-by-step MERN stack learning plan mapped directly to this codebase.
- **[PROJECT_REQUIREMENTS.md](./PROJECT_REQUIREMENTS.md)** — Feature audit, balance implementation checklist (CRUD, Login/Auth, Server Config, Security), and test cases.
- **Workspace Skills (`.agents/skills/`)** — Actionable runbooks for MongoDB/Mongoose, Express API, React Frontend, Node.js fundamentals, and fullstack feature workflow.

---

## 1. System Requirements

| Requirement | Purpose |
|---|---|
| Ubuntu / Linux | Development environment |
| Node.js (20.19+ or 22.12+ LTS) | JavaScript runtime (compatible with Vite 8) |
| npm | Package and dependency management |
| Git | Version control |
| Supabase or MongoDB | Database and backend services |

---

## 2. Installation

### Step 1: Clone the repository

```bash
git clone https://github.com/15-renjIth/task_management.git
cd task_management
```

### Step 2: Install Node.js and npm (via NVM on Ubuntu)

```bash
sudo apt update && sudo apt install -y curl git build-essential
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.8/install.sh | bash
source ~/.bashrc
nvm install --lts
nvm alias default 'lts/*'
node -v && npm -v
```

### Step 3: Install dependencies

```bash
chmod +x script.sh manage.sh build.sh
./script.sh
```

Or manually:

```bash
npm install
npm --prefix backend install
```

---

## 3. Running & Building

Run all commands from the project root:

| Command | Purpose |
|---|---|
| `./script.sh` | Install frontend and backend dependencies |
| `./manage.sh dev` | Start frontend (`:5173`) and backend (`:5000`) concurrently |
| `./manage.sh frontend` | Start Vite frontend only |
| `./manage.sh backend` | Start Express backend only |
| `./manage.sh build-frontend` | Build frontend production bundle (`dist/`) |
| `./manage.sh build-backend` | Validate backend JS syntax |
| `./manage.sh preview` | Preview production frontend build |
| `./build.sh` | Install dependencies and build configured apps |
| `npm run lint` | Run ESLint across frontend and backend JS files |

---

## 4. Project Structure

```text
task_management/
├── .agents/
│   └── skills/                     # MERN stack & workflow skill runbooks
├── src/                            # React 19 + Vite frontend (ESM)
│   ├── api/
│   │   └── tasks.js                # Fetch client for /api/tasks
│   ├── components/
│   │   ├── auth/LoginPage.jsx      # /login page
│   │   ├── common/UiElements.jsx   # Shared UI primitives (PageHead, Stat, Priority)
│   │   ├── layout/AppLayout.jsx    # Sidebar, Topbar, Footer, Outlet shell, Modals
│   │   ├── modals/ActionModals.jsx # TaskModal & InviteModal
│   │   ├── pages/                  # Route pages (Dashboard, Tasks, Analytics, Team)
│   │   └── index.jsx               # Component re-exports
│   ├── context/
│   │   ├── taskContext.js          # TaskContext + useTasks() hook
│   │   └── TaskProvider.jsx        # Workspace state provider
│   ├── App.jsx                     # Pure React Router route definitions
│   ├── main.jsx                    # BrowserRouter + React root
│   ├── data.js                     # Initial mock data
│   └── styles.css                  # Application styles
├── backend/                        # Node.js + Express 5 API (CommonJS)
│   ├── src/
│   │   ├── lib/supabase.js         # Supabase client
│   │   ├── routes/tasks.js         # CRUD routes (/api/tasks)
│   │   └── server.js               # Express app & /api/health
│   ├── .env                        # Backend secrets (gitignored)
│   └── package.json
├── MERN_STUDY_GUIDE.md             # Step-by-step MERN learning plan
├── PROJECT_REQUIREMENTS.md         # Requirements, security & test case audit
├── manage.sh                       # Dev/build orchestration script
├── script.sh                       # Dependency installation script
├── build.sh                        # Production build helper
├── eslint.config.js                # ESLint config (frontend + backend)
├── package.json
└── README.md
```

---

## 5. Environment Configuration

### Frontend (root `.env`)

```dotenv
VITE_API_URL=http://localhost:5000/api
```

### Backend (`backend/.env`)

```dotenv
PORT=5000
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SECRET_KEY=your-secret-key
# For MongoDB (MERN target):
# MONGODB_URI=mongodb://127.0.0.1:27017/task_management
# JWT_SECRET=your-long-random-secret
```

**Security requirements:**
- Never commit `.env` files containing secrets.
- Never expose `SUPABASE_SECRET_KEY` or `JWT_SECRET` in frontend code or prefix them with `VITE_`.
- Always load `dotenv` before initializing database clients (`backend/src/lib/supabase.js`).

---

## 6. Troubleshooting

- **Shell script permission denied:** Run `chmod +x script.sh manage.sh build.sh`.
- **Syntax check scripts:** `bash -n script.sh manage.sh build.sh`.
- **Port already in use (`5173` or `5000`):** Check with `lsof -i :5173` or `lsof -i :5000`.
- **Note on `manage.sh install`:** `manage.sh` currently looks for `install-dependencies.sh`, whereas this repository provides `./script.sh`. Run `./script.sh` directly to install dependencies.
