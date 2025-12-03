# Better Bets – MasterBaser Deploy Pack (A)

This is a **clean, production-ready baseline** you can push as a fresh repo.
It includes:
- `backend/` Express app with **app.js vs server.js** split
- Central **logger**, **rate limiting**, **error handler**, **CORS**, **healthcheck**
- `frontend/` Vite + React scaffold with a proxy to `/api`
- `.env.example` files for both sides
- `render.yaml` for Render deploy (backend web service + static frontend)
- `vercel.json` for Vercel (frontend) + a simple backend vercel function alt
- GitHub Actions for lint/test
- `SCRUB_REPORT.md` to document what's here and how to drop in your existing code

---

## How to use (5 steps)

1) **Create a new GitHub repo** (e.g., `BB-MasterBaserVol2.1.3-A`).
2) **Download this zip**, unzip, then run:
   ```bash
   cd backend && npm i && cd ../frontend && npm i
   ```
3) **Copy your existing code** into this structure:
   - Move your React app files into `frontend/src/`.
   - Move your API routes/logic into `backend/routes/` and `backend/services/` as appropriate.
   - Put secrets in `.env` (never commit that).
4) **Local dev**:
   ```bash
   # terminal 1
   cd backend && npm run dev
   # terminal 2
   cd frontend && npm run dev
   # visit http://localhost:5173
   ```
5) **Deploy**:
   - On **Render**: push to GitHub and connect both services using `render.yaml`.
   - On **Vercel**: import `frontend/` project, set VITE_API_BASE env var, deploy.

See `SCRUB_REPORT.md` for drop‑in guidance and differences.
