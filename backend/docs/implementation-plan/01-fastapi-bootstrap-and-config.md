# Backend Part 1: FastAPI Bootstrap And Config

## Objective

Create the smallest backend foundation that can run locally, accept configuration, and be deployed later to Render.

## Scope

This part covers:

1. FastAPI app setup.
2. Dependency definition.
3. Basic app structure.
4. Environment configuration.
5. CORS configuration.

## Files To Create

1. `backend/requirements.txt`
2. `backend/app/main.py`
3. `backend/app/core/config.py`
4. `backend/app/__init__.py` and package folders as needed

## Detailed Tasks

### 1. Initialize dependencies

Include only what the MVP needs, such as:

1. FastAPI
2. Uvicorn
3. Validation and settings support
4. Database-related packages if chosen for persistence

### 2. Create the FastAPI app entrypoint

`main.py` should:

1. Create the application instance.
2. Register middleware.
3. Include routers.
4. Expose a simple health route if useful.

### 3. Add configuration handling

`config.py` should centralize:

1. Environment name.
2. Allowed frontend origin.
3. Database URL.
4. Any app-level settings needed at startup.

### 4. Configure CORS

The frontend will be a separate Render service, so the backend must allow the configured frontend origin.

### 5. Keep structure minimal

Do not overbuild the architecture. The target is a clean MVP, not a large platform.

## Definition Of Done

1. The FastAPI app starts locally.
2. Config values are loaded from environment variables.
3. CORS is ready for a separate frontend origin.
4. The project structure is ready for models, services, and routes.

## Verification Checklist

1. Start the server locally.
2. Confirm the app boots without import errors.
3. Confirm config values are readable in runtime.
4. Confirm CORS middleware is configured intentionally.