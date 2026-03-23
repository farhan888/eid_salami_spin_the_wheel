# Eid Salami Spin The Wheel MVP Plan

## Goal

Build the smallest production-usable version with React + Vite on the frontend and FastAPI on the backend, deployed separately on Render.

The required flow is:

1. User enters name and mobile number.
2. Frontend sends one spin request to the backend.
3. Backend validates the user, blocks repeat spins, selects the reward using configurable weighted odds, and returns the result.
4. Frontend animates the wheel to the backend-selected result.
5. Reward is revealed with fireworks/confetti.

The frontend should feel playful and fun, but the backend must remain the source of truth for spin blocking and reward selection.

This MVP is primarily for mobile users, so the UI should be mobile-first.

## MVP Priorities

1. Mobile-first UX.
2. One spin per mobile number.
3. Backend-configurable reward odds.
4. Fast launch with minimal complexity.
5. Playful, memorable frontend experience.

## Core Product Rules

1. A user cannot successfully spin more than once with the same normalized mobile number.
2. Reward selection must happen in the backend, never in the browser.
3. Reward odds must be configurable in the backend.
4. The frontend should make blocked repeat attempts funny:
   - First blocked retry: polite message.
   - Second blocked retry: joke warning.
   - Third blocked retry: another joke.
   - Later retries: continue through a prepared list of escalating playful messages.

## Technical Direction

### Frontend

- React + Vite
- Single-page flow
- Mobile-first layout
- Lightweight CSS/SVG wheel animation
- Fireworks/confetti effect on result
- Local state plus localStorage for repeat-attempt joke escalation

### Backend

- FastAPI
- One authoritative spin endpoint
- Server-side mobile normalization
- Weighted draw service using backend config
- Minimal persistence for duplicate blocking and result history

### Deployment

- Frontend on Render
- Backend on Render
- CORS configured between the two services

## Fastest Launch Scope

### Included

1. Name + mobile entry form.
2. Single spin API.
3. Weighted reward selection from backend config.
4. Duplicate-spin protection.
5. Wheel animation based on backend result.
6. Reward reveal with celebration effects.
7. Escalating joke messages for blocked repeat attempts.
8. Render-ready deployment setup.

### Excluded From V1

1. OTP verification.
2. Admin panel.
3. Separate eligibility endpoint.
4. Analytics dashboard.
5. Prize inventory tracking.
6. Advanced fraud prevention.
7. Full reward-management UI.

## Implementation Plan

### Step 1: Bootstrap the apps

Create the frontend and backend with only the essentials:

1. React + Vite app in `frontend`.
2. FastAPI app in `backend`.
3. Environment variable handling.
4. Basic Render-friendly start commands.
5. CORS configuration.

### Step 2: Add minimal persistence

Implement a minimal schema or table to store:

1. Name.
2. Normalized mobile number.
3. Selected reward.
4. Timestamp.

Enforce uniqueness on normalized mobile number so one number can only spin once.

### Step 3: Add backend reward config

Create a backend config file with reward entries like:

1. Label.
2. Weight.
3. Active/inactive state.

This should support:

1. Very rare rewards.
2. Common rewards.
3. A `None` reward.

### Step 4: Build the weighted draw service

Implement one backend service that:

1. Loads active rewards from config.
2. Uses the configured weights.
3. Returns one winning reward.

This keeps odds fully controlled in the backend.

### Step 5: Build the spin endpoint

Expose one authoritative endpoint that:

1. Accepts name and mobile.
2. Validates the input.
3. Normalizes the mobile number.
4. Rejects duplicate spins.
5. Selects the reward.
6. Stores the result.
7. Returns the winner needed by the frontend animation.

### Step 6: Build the mobile-first frontend

Create a single-page experience with two main states:

1. Entry form.
2. Spin and reward result flow.

Mobile-first requirements:

1. One-column portrait layout.
2. Large tap targets.
3. Mobile keypad for phone input.
4. Minimal typing friction.
5. Wheel sized to fit smaller screens.
6. No awkward horizontal overflow.

Frontend behavior:

1. Submit details.
2. Call the backend once.
3. Animate the wheel to the returned result.
4. Reveal the reward with fireworks/confetti.

### Step 7: Add playful repeat-attempt handling

If the backend rejects a repeat spin:

1. First blocked retry shows a polite message.
2. Second blocked retry shows a joke warning.
3. Third blocked retry shows another joke.
4. Additional retries continue through a prepared message list.

For fastest launch:

1. Keep the real spin block in the backend.
2. Track retry-message count in frontend state.
3. Persist that count in localStorage keyed by normalized mobile number.

### Step 8: Deploy and verify

Deploy frontend and backend to Render and verify the end-to-end flow.

## Recommended File Structure

### Frontend

- `frontend/package.json`
- `frontend/src/App.jsx`
- `frontend/src/components/ParticipantForm.jsx`
- `frontend/src/components/SpinWheel.jsx`
- `frontend/src/components/RewardReveal.jsx`
- `frontend/src/content/retryMessages.js`
- `frontend/src/lib/api.js`

### Backend

- `backend/requirements.txt`
- `backend/app/main.py`
- `backend/app/core/config.py`
- `backend/app/core/reward_config.py`
- `backend/app/models/spin.py`
- `backend/app/schemas/spin.py`
- `backend/app/services/draw_service.py`
- `backend/app/api/routes/spin.py`

## Verification Checklist

1. Weighted draw works with common, rare, and `None` rewards.
2. First spin with a mobile number succeeds.
3. Second spin with the same normalized mobile number is rejected.
4. Frontend animates to the backend-returned reward.
5. Reward reveal shows fireworks/confetti.
6. Repeat-attempt messages escalate correctly from polite to jokey.
7. Main flow feels comfortable on mobile devices.
8. Text is readable and controls are easy to tap on smaller screens.
9. Wheel and result screens fit mobile viewports without layout issues.
10. Render deployment works end-to-end with correct API and CORS configuration.

## Key Decisions

1. Backend remains the source of truth for reward selection and duplicate blocking.
2. Reward odds are kept in a backend config file for v1, not a database-managed admin system.
3. The frontend focuses on fun presentation, not business logic.
4. Mobile-first design is mandatory for MVP.
5. A lightweight CSS/SVG wheel is preferred over a heavy animation/game library for better mobile performance.

## Post-MVP Upgrades

1. OTP verification for stronger anti-abuse protection.
2. Admin UI for editing rewards and odds.
3. Backend-tracked repeat-attempt counters across devices and sessions.
4. Prize inventory or limited-stock rewards.
5. Analytics and reporting.