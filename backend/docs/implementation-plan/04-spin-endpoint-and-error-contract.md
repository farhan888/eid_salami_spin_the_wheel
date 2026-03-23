# Backend Part 4: Spin Endpoint And Error Contract

## Objective

Expose one clean API endpoint that the frontend can rely on for the full spin decision.

## Scope

This part covers:

1. Request schema.
2. Response schema.
3. Duplicate-spin handling.
4. Reward selection flow.
5. Predictable error contract.

## Files To Create Or Update

1. `backend/app/schemas/spin.py`
2. `backend/app/api/routes/spin.py`
3. `backend/app/services/draw_service.py`
4. `backend/app/models/spin.py`

## Endpoint Responsibilities

The endpoint should:

1. Accept name and mobile number.
2. Validate payload structure.
3. Normalize mobile number.
4. Check whether the number has already spun.
5. If not blocked, select a reward.
6. Persist the result.
7. Return the data needed by the frontend to animate and reveal the result.

## Detailed Tasks

### 1. Define the request schema

Include:

1. Name
2. Mobile number

Validation should be strong enough to reject obviously bad input, but not tied to fragile frontend assumptions.

### 2. Define the success response

Return what the frontend actually needs, such as:

1. Reward label
2. Reward identifier or segment key
3. Any display-safe data needed to animate the wheel

### 3. Define duplicate behavior

On duplicate spin attempts:

1. Return a clear error status.
2. Use a stable machine-readable error code if possible.
3. Keep the backend message neutral.

This lets the frontend apply its own playful copy without coupling to backend prose.

### 4. Keep the operation safe

The duplicate check and record creation should be implemented so a user cannot win twice through quick repeated requests.

### 5. Expose a predictable API contract

Document expected statuses for:

1. Success
2. Duplicate spin
3. Validation failure
4. Internal server error

## Definition Of Done

1. The frontend can submit one request and receive a final result.
2. Duplicate requests are blocked reliably.
3. The response shape is stable and easy to consume.
4. Errors are predictable enough for frontend-specific UX.

## Verification Checklist

1. Submit a valid request and confirm success.
2. Submit the same normalized mobile number again and confirm duplicate rejection.
3. Submit invalid payloads and confirm validation failure.
4. Confirm the response contains the data the wheel animation needs.