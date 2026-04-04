# Project: Tropos (Data center inventory management system)

## Stack
Frontend: React-ts + vite + mantine + redux + rtk 
Backend: Django + Django REST Framework
Database: PostgreSQL & Redis
Auth: simplejwt - access token in cookie, refresh in httpOnly cookie
Packages: uv (backend) | npm (frontend)
Testing: To be decided

## Folder layout
### Frontend

### Backend

## Rules (always follow)
### Frontend
- Never use 'any' in Typescript
- All components go in /src/components

## Naming 
- PascalCase (UserCard.tsx)
- Hooks: camelCase starting with use (useCart.ts)
- DB tables: snake_case (order_items)

################################################

## Feature build order
✓ 1. BaseModel + User + JWT auth
✓ 2. DataCenter + Room + Rack CRUD
→ 3. Asset CRUD (in progress)
  4. Rack diagram UI
  5. Search + filters
  6. Maintenance logs
  7. Dashboard + capacity charts
  8. CSV/PDF export
  9. Audit log

## Key decisions
2025-04-01: Chose simplejwt over dj-rest-auth — simpler, less magic
2025-04-01: Zustand over Redux — no need for the complexity
2025-04-02: PROTECT on all FKs — prevents accidental cascade deletes