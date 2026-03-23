# Frontend Part 3: Wheel Animation And Result Reveal

## Objective

Turn the backend-selected reward into a satisfying visual experience without moving business logic into the browser.

## Scope

This part covers:

1. Wheel presentation.
2. Spin animation choreography.
3. Reward reveal state.
4. Fireworks or confetti.
5. Transition from submit to reveal.

## Files To Create Or Update

1. `frontend/src/App.jsx`
2. `frontend/src/components/SpinWheel.jsx`
3. `frontend/src/components/RewardReveal.jsx`
4. Relevant stylesheets or animation helper files

## Core Rule

The wheel animation must visualize the reward already selected by the backend.

The frontend must not do any random reward selection.

## Detailed Tasks

### 1. Define the wheel format

Choose a simple, mobile-friendly implementation:

1. CSS/SVG wheel.
2. Clearly visible segments.
3. A pointer or indicator.
4. Responsive sizing.

### 2. Map backend reward to wheel segment

The wheel component should accept enough data to animate to the correct segment.

Plan for:

1. Segment labels.
2. Segment order.
3. Winning segment index or identifier.

### 3. Implement spin choreography

The experience should feel celebratory, not random or janky.

The animation should:

1. Start after the backend response is available.
2. Spin long enough to feel satisfying.
3. End exactly on the backend-selected result.
4. Avoid frame-heavy complexity that may hurt mobile performance.

### 4. Build the reveal state

After the wheel settles:

1. Show the reward clearly.
2. Use celebratory styling.
3. Make the reward text large and readable.
4. Make sure the reveal works even for the `None` outcome.

### 5. Add celebration effects

Use confetti or fireworks carefully:

1. Trigger only after the result is revealed.
2. Avoid effects that freeze weaker phones.
3. Consider reduced-intensity behavior if performance is poor.

## Definition Of Done

1. The wheel uses backend data rather than local randomness.
2. The animation feels intentional and smooth.
3. The result is obvious and readable.
4. Celebration effects enhance the experience rather than hurting it.

## Verification Checklist

1. Confirm the wheel lands on the exact backend-selected reward.
2. Confirm the animation is smooth in a mobile viewport.
3. Confirm the reward text is legible on small screens.
4. Confirm `None` has a graceful reveal state.
5. Confirm effects do not overwhelm the UI.