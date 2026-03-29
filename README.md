# LeakGuard — Personal Data Leak Checker

Production-oriented SaaS for breach lookups (Have I Been Pwned), risk scoring, password strength analysis, JWT auth with Redis-backed refresh sessions, and optional email alerts.

## Architecture (high level)

```mermaid
flowchart TB
  subgraph clients [Clients]
    Browser[Browser SPA]
  end
  subgraph edge [Edge]
    Nginx[Vercel or Nginx CDN]
  end
  subgraph api [API Layer]
    Express[Express /api/v1]
    RL[Rate limit Redis]
    Cache[Breach cache Redis]
    RT[Refresh sessions Redis]
  end
  subgraph domain [Domain]
    AC[AuthController]
    BC[BreachController]
    SV[Services]
    REPO[Repositories]
  end
  subgraph data [Data]
    Mongo[(MongoDB)]
    Redis[(Redis)]
    HIBP[Have I Been Pwned API]
    SMTP[SMTP Email]
  end
  Browser --> Nginx
  Nginx --> Express
  Express --> RL
  Express --> AC
  Express --> BC
  AC --> SV
  BC --> SV
  SV --> REPO
  REPO --> Mongo
  SV --> Cache
  SV --> RT
  SV --> HIBP
  SV --> SMTP
```

**Request path:** `Route → Controller → Service → Repository → MongoDB`, with Redis used for caching, rate limits, and refresh token session keys (not for long-term password storage).

## Repository layout

```
backend/     Express + TS, Mongoose, Redis, Winston, Zod, Jest
frontend/    Vite + React + TS, Redux Toolkit, Tailwind, shadcn-style UI, RHF + Zod
docker-compose.yml
```

## Local development

1. Start MongoDB and Redis (or `docker compose up mongo redis`).
2. `cp backend/.env.example backend/.env` and fill secrets (32+ char JWT secrets).
3. Backend: `cd backend && npm ci && npm run dev` → `http://localhost:4000`.
4. Frontend: `cd frontend && npm ci && npm run dev` → `http://localhost:5173` (Vite proxies `/api` to :4000).

## Scripts

| Location   | Command        | Purpose              |
|-----------|----------------|----------------------|
| `backend` | `npm run dev`  | API with hot reload    |
| `backend` | `npm test`     | Jest + Supertest       |
| `backend` | `npm run build`| `dist/` for production |
| `frontend`| `npm run dev`  | Vite dev server        |
| `frontend`| `npm run build`| Static `dist/`         |

## License

Proprietary / demo — adjust for your organization.
