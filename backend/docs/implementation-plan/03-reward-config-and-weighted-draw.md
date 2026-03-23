# Backend Part 3: Reward Config And Weighted Draw

## Objective

Implement a backend-controlled reward system where outcome odds can be changed without redesigning the database or API.

## Scope

This part covers:

1. Reward configuration structure.
2. Weighted selection logic.
3. Active/inactive reward handling.
4. Rare reward support.

## Files To Create Or Update

1. `backend/app/core/reward_config.py`
2. `backend/app/services/draw_service.py`

## Reward Config Requirements

Each reward entry should include at least:

1. Label or identifier.
2. Weight.
3. Active flag.

The config must support:

1. Very rare rewards.
2. Common rewards.
3. A `None` outcome.

## Detailed Tasks

### 1. Design the reward config shape

Keep it simple and explicit. The config should be easy to edit without guessing what fields mean.

### 2. Implement the weighted draw service

The draw service should:

1. Load active rewards.
2. Ignore inactive rewards.
3. Validate that there is at least one valid option.
4. Select exactly one winner based on weights.

### 3. Handle invalid configurations

Plan for obvious failure conditions such as:

1. No active rewards.
2. Negative weights.
3. All weights equal to zero.

The system should fail clearly rather than producing nonsense.

### 4. Keep reward output stable

The draw service should return data in a form the route and frontend can use consistently.

## Definition Of Done

1. Reward odds are defined in backend code.
2. The draw service returns one valid reward.
3. Rare rewards and `None` are supported naturally.
4. Invalid configs are handled clearly.

## Verification Checklist

1. Run repeated sample draws locally.
2. Confirm common rewards appear more often than rare ones.
3. Confirm inactive rewards never appear.
4. Confirm invalid config states fail clearly.