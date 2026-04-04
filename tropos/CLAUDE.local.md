# Local overrides (gitignored — your machine only)

## My local environment
Python  : 3.12 via pyenv, venv at backend/.venv
Node    : 20.11 via nvm
DB URL  : postgresql://chris:password@localhost:5432/dc_inventory_dev
Backend : runs on http://localhost:8000
Frontend: runs on http://localhost:5173

## How to start the project
# Terminal 1 — backend
cd backend
source .venv/bin/activate
python manage.py runserver

# Terminal 2 — frontend
cd frontend
pnpm dev

## My preferences
- I prefer short, focused responses — no long explanations unless I ask
- Always show me the plan before writing code
- When creating migrations, show me the migration file content too
- I use VS Code with the side terminal panel

## Current focus
Working on Feature 3 — Asset CRUD.
The serializer validation for U-slot overlap is not working yet.