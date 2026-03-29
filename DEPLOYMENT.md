# Deployment guide: Render (API) + Vercel (frontend)

This stack separates the **Node API** (stateful: MongoDB, Redis, cron) from the **static SPA** (Vite build). Production traffic should always use **HTTPS**, **rotated secrets**, and **managed** MongoDB/Redis where possible.

## Prerequisites

- MongoDB Atlas (or Render Mongo) and Redis (Render Redis, Upstash, or Elasticache).
- Have I Been Pwned API key from [haveibeenpwned.com/API/Key](https://haveibeenpwned.com/API/Key) (paid tier for production-scale use).
- SMTP (Brevo, SendGrid, or transactional provider) for OTP and breach alerts.

## Backend on Render

1. Create a **Web Service** from this repo, root directory `backend`, build command `npm ci && npm run build`, start command `node dist/server.js`.
2. Set environment variables from `backend/.env.example`, in particular:
   - `MONGODB_URI`, `REDIS_URL`
   - `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` (cryptographically random, 32+ bytes each)
   - `FRONTEND_URL` = your Vercel URL (for CORS), e.g. `https://your-app.vercel.app`
   - `HIBP_API_KEY`, `HIBP_USE_MOCK=false`
   - `TRUST_PROXY=true` (Render sits behind a reverse proxy)
   - SMTP variables for email delivery
3. Ensure the **same** Redis is used for rate limiting, breach cache, and refresh session keys.
4. Optional: add a **Cron Job** or external scheduler only if you split the breach alert worker; otherwise the in-process `node-cron` job runs on the web instance.

### Health check

Point Render health checks to `GET /health`.

## Frontend on Vercel

1. Import the repo, set **Root Directory** to `frontend`.
2. Build: `npm run build`, output: `dist` (Vite default).
3. Environment variable:
   - `VITE_API_BASE_URL` = `https://your-api.onrender.com/api/v1` (full URL to the API **versioned** base).

Vercel does not proxy to your API by default; the browser calls the Render URL directly. Ensure CORS on the API allows your Vercel origin (`FRONTEND_URL`).

## Docker (local / VPS)

1. Copy `.env.example` to `.env` in the repo root and set `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and optionally `HIBP_API_KEY`, `FRONTEND_URL=http://localhost:8080`.
2. Run:

```bash
docker compose up --build
```

- SPA: `http://localhost:8080` (Nginx serves the app and proxies `/api` to the API container).
- API: `http://localhost:4000` (direct) or via `http://localhost:8080/api/v1/...` through the proxy.

## Security checklist

- Never commit `.env` files.
- Rotate JWT and HIBP keys on compromise.
- Use TLS everywhere; set `secure` cookies only if you move tokens to cookies later.
- Rate limits rely on Redis; do not run multiple API replicas without a **shared** Redis store.
