# Backend Implementation Breakdown

## Purpose

This directory breaks the backend MVP into small implementation units that can be built in order.

The backend goals are:

1. Enforce one spin per normalized mobile number.
2. Keep reward selection authoritative and configurable.
3. Expose a simple API the frontend can depend on.
4. Stay minimal enough for a fast launch on Render.

## Build Order

1. [01-fastapi-bootstrap-and-config.md](./01-fastapi-bootstrap-and-config.md)
2. [02-storage-model-and-mobile-normalization.md](./02-storage-model-and-mobile-normalization.md)
3. [03-reward-config-and-weighted-draw.md](./03-reward-config-and-weighted-draw.md)
4. [04-spin-endpoint-and-error-contract.md](./04-spin-endpoint-and-error-contract.md)
5. [05-render-deployment-and-backend-verification.md](./05-render-deployment-and-backend-verification.md)

## Shared Backend Rules

1. The backend is the source of truth for whether a user can spin.
2. The backend is the source of truth for which reward is selected.
3. Mobile numbers must be normalized before duplicate checks.
4. The frontend can decorate duplicate errors with jokes, but the backend must remain neutral and predictable.
5. Reward odds must be editable without redesigning the API.

## Expected Backend Files

1. `backend/requirements.txt`
2. `backend/app/main.py`
3. `backend/app/core/config.py`
4. `backend/app/core/reward_config.py`
5. `backend/app/models/spin.py`
6. `backend/app/schemas/spin.py`
7. `backend/app/services/draw_service.py`
8. `backend/app/api/routes/spin.py`

## Minimum Success Criteria

1. The API can accept a participant payload.
2. Duplicate spins are blocked reliably.
3. Reward weights are configurable in code.
4. The selected reward is saved and returned.
5. The API is deployable on Render with CORS configured for the frontend.