# Backend Part 2: Storage Model And Mobile Normalization

## Objective

Implement the minimum persistence needed to block duplicate spins and retain the selected outcome.

## Scope

This part covers:

1. Data model design.
2. Storage choice.
3. Mobile normalization rules.
4. Unique constraint strategy.

## Files To Create Or Update

1. `backend/app/models/spin.py`
2. `backend/app/db/` files if needed
3. `backend/app/core/config.py`
4. Any minimal initialization code for the chosen storage layer

## Data That Must Be Stored

1. Submitted name.
2. Normalized mobile number.
3. Selected reward label or identifier.
4. Timestamp.

Optional but useful fields:

1. Original mobile input.
2. Reward snapshot details.

## Detailed Tasks

### 1. Choose the MVP persistence path

Pick the lightest option that still works on Render.

Typical choices:

1. SQLite locally and PostgreSQL in production.
2. PostgreSQL from the start.

The second option reduces environment drift.

### 2. Design the spin record

A single spin record can represent both participant identity and result history if the MVP stays simple.

At minimum the model should support:

1. Unique normalized mobile number.
2. Name.
3. Reward.
4. Created time.

### 3. Define normalization rules

Mobile normalization must be deterministic.

Document rules such as:

1. Strip spaces.
2. Strip dashes.
3. Strip other formatting characters.
4. Handle country code consistently.
5. Handle leading zero consistently.

The exact rule should match the expected audience and be applied before storage and duplicate checking.

### 4. Enforce uniqueness

The duplicate block must be backed by storage, not only by application memory.

Use a unique constraint or equivalent mechanism on normalized mobile number.

## Definition Of Done

1. The backend can persist a spin record.
2. Normalized mobile numbers are consistent.
3. Duplicate numbers cannot create a second valid record.
4. The model stays small and understandable.

## Verification Checklist

1. Insert a first spin record successfully.
2. Attempt a second insert with the same normalized mobile number.
3. Confirm the duplicate is blocked at the storage or transaction level.
4. Confirm normalization turns input variants into the same normalized value.