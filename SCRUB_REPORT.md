# SCRUB_REPORT

**Goal**: Provide a stable, minimal, production-ready baseline that you can
drop your existing code into without path confusion or environment chaos.

## Structure
- `backend/`
  - `app.js` builds the Express app (middleware, routes)
  - `server.js` only starts the server (no side effects in app.js)
  - `routes/` api entrypoints only
  - `services/` pure logic
  - `utils/` helpers
  - `config/` env + db + logger
  - `middleware/` rate limiting, error handlers
- `frontend/`
  - Vite React starter
  - `vite.config.js` with proxy to `/api`
  - `.env.example` for Vite variables

## What to copy from your current repo
- React pages/components/hooks → `frontend/src/`
- API route handlers → `backend/routes/`
- Business logic (odds, EV, CLV, bet log, etc.) → `backend/services/`
- Mongo models (if any) → `backend/models/` (create if needed)
- Shared constants/utils → `backend/utils/`

## Non-negotiables
- **Do not** import `server.js` from anything; it’s the process entry.
- **Do not** access `process.env` outside `config/env.js` except in `server.js`.
- **Do not** commit `.env` — only `.env.example`.

## Next
- Wire your existing features into this skeleton.
- Run local dev and fix any import paths to match this layout.
