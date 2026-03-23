# Eid Salami Spin The Wheel

Mobile-first spin-the-wheel MVP for Eid salami with backend-controlled weighted rewards, one-spin-per-mobile protection, and a playful frontend experience.

## Stack

1. Frontend: React + Vite
2. Backend: FastAPI + SQLAlchemy
3. Local storage default: SQLite
4. Production target: Render + PostgreSQL

## Current Features

1. Name and mobile number form
2. One authoritative backend spin endpoint
3. Weighted reward selection controlled in backend config
4. Duplicate-spin protection by normalized mobile number
5. Mobile-first wheel animation and reward reveal
6. Playful escalating messages for repeat attempts

## Project Structure

1. [frontend](./frontend)
2. [backend](./backend)
3. [MVP_PLAN.md](./MVP_PLAN.md)
4. [frontend/docs/implementation-plan/README.md](./frontend/docs/implementation-plan/README.md)
5. [backend/docs/implementation-plan/README.md](./backend/docs/implementation-plan/README.md)

## Local Setup

### Prerequisites

1. Python virtual environment already created at `.venv`
2. Node.js and npm installed

### Backend

From the project root, the backend uses:

1. `backend/.env.example` as the configuration reference
2. `backend/requirements.txt` for dependencies

Manual run command:

```powershell
Set-Location .\backend
..\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend

From the project root, the frontend uses:

1. `frontend/.env.example` as the configuration reference
2. `frontend/package.json` for scripts and dependencies

Manual run command:

```powershell
Set-Location .\frontend
$env:VITE_API_BASE_URL = 'http://localhost:8000/api'
npm run dev -- --host 0.0.0.0 --port 5173
```

### Start Both Services

Use either of these from the project root:

```powershell
.\run-local.ps1
```

```cmd
run-local.cmd
```

This opens two PowerShell windows:

1. Backend at `http://localhost:8000`
2. Frontend at `http://localhost:5173`

## Environment Variables

### Backend

See [backend/.env.example](./backend/.env.example)

Important values:

1. `APP_NAME`
2. `API_PREFIX`
3. `DATABASE_URL`
4. `ALLOWED_ORIGINS`

### Frontend

See [frontend/.env.example](./frontend/.env.example)

Important value:

1. `VITE_API_BASE_URL`

## Reward Configuration

Reward odds are currently configured in:

1. [backend/app/core/reward_config.py](./backend/app/core/reward_config.py)

Each reward segment includes:

1. `key`
2. `label`
3. `weight`
4. `active`
5. `color`

## API

### Health Check

`GET /health`

### Spin Endpoint

`POST /api/spin`

Example request body:

```json
{
  "name": "Farha",
  "mobile_number": "01712-345678"
}
```

Success response includes:

1. `reward_key`
2. `reward_label`
3. `segments`

Duplicate spin response uses:

1. HTTP `409`
2. error code `SPIN_ALREADY_USED`

## Render Deployment

A starter Render blueprint is included in:

1. [render.yaml](./render.yaml)

### Recommended deployment shape

1. Backend as a Render web service
2. Frontend as a Render static site
3. PostgreSQL provisioned separately and connected through `DATABASE_URL`

### Important note

Do not use SQLite on Render for real usage. It is fine locally, but it is not the right persistence layer for deployed duplicate-spin protection.

## Next Recommended Work

1. Add automated backend tests for mobile normalization, weighted draw behavior, and duplicate rejection
2. Wire the deployed frontend origin into `ALLOWED_ORIGINS`
3. Move production persistence to PostgreSQL before public launch
