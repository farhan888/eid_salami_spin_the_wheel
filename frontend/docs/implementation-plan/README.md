# Frontend Implementation Breakdown

## Purpose

This directory breaks the frontend MVP into small implementation units that can be built in order.

The frontend goals are:

1. Feel fun and festive.
2. Work primarily on mobile devices.
3. Keep the backend authoritative for reward selection and duplicate-spin blocking.
4. Make repeat attempts funny without weakening the backend rules.

## Build Order

1. [01-foundation-and-ui-shell.md](./01-foundation-and-ui-shell.md)
2. [02-participant-form-and-submission.md](./02-participant-form-and-submission.md)
3. [03-wheel-animation-and-result-reveal.md](./03-wheel-animation-and-result-reveal.md)
4. [04-repeat-attempt-personality-and-mobile-polish.md](./04-repeat-attempt-personality-and-mobile-polish.md)

## Shared Frontend Rules

1. The browser never decides the reward.
2. The frontend only animates to the result returned by the backend.
3. The default layout target is a mobile portrait screen first.
4. Controls must be large enough for thumb interaction.
5. Motion should feel festive, but performance matters more than visual excess.

## Core Frontend State Model

At minimum, plan for these UI states:

1. `entry`
2. `submitting`
3. `spinning`
4. `revealed`
5. `duplicateBlocked`
6. `error`

## Expected Frontend Files

1. `frontend/src/App.jsx`
2. `frontend/src/components/ParticipantForm.jsx`
3. `frontend/src/components/SpinWheel.jsx`
4. `frontend/src/components/RewardReveal.jsx`
5. `frontend/src/content/retryMessages.js`
6. `frontend/src/lib/api.js`
7. `frontend/src/styles/` or equivalent stylesheet files

## Minimum Success Criteria

1. A user can enter name and mobile number comfortably on a phone.
2. One tap submits the spin request.
3. The returned reward drives the wheel animation.
4. The reward is revealed clearly and joyfully.
5. Duplicate attempts show escalating humorous messages.
6. The full flow works without awkward layout issues on small screens.