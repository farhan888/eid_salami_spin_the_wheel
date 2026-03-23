# Backend Part 5: Render Deployment And Backend Verification

## Objective

Prepare the backend to run reliably in the deployment environment and verify that the MVP backend behavior is correct before frontend integration is considered complete.

## Scope

This part covers:

1. Render deployment preparation.
2. Environment variable setup.
3. Production CORS setup.
4. Backend verification checklist.

## Files To Create Or Update

1. `backend/README.md` or root documentation as needed
2. `backend/app/core/config.py`
3. Render config files if you choose to keep them in-repo

## Detailed Tasks

### 1. Define runtime commands

Document the command Render should use to start the FastAPI app.

### 2. Define required environment variables

At minimum, document:

1. Database URL
2. Allowed frontend origin
3. Environment name

### 3. Verify CORS in production terms

Ensure the configured frontend URL is the one the backend accepts.

### 4. Run backend verification before full release

Confirm:

1. Valid spin works.
2. Duplicate spin is blocked.
3. Reward config loads correctly.
4. Rare and common rewards are selectable according to configuration.

### 5. Keep deployment docs practical

The goal is fast launch. The docs should be short and directly usable, not a large operations manual.

## Definition Of Done

1. The backend has a documented startup command.
2. Required environment variables are known.
3. CORS is configured for the real frontend URL.
4. Core backend behavior is verified before launch.

## Verification Checklist

1. Start the backend using the same command style intended for deployment.
2. Confirm environment variables are loaded correctly.
3. Confirm requests from the configured frontend origin are accepted.
4. Confirm duplicate protection still works in the deployed environment.
5. Confirm the API remains predictable under normal usage.