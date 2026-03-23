# Frontend Part 4: Repeat Attempt Personality And Mobile Polish

## Objective

Add the playful personality layer that makes repeat attempts memorable while polishing the app for real mobile usage.

## Scope

This part covers:

1. Duplicate-spin messaging.
2. Escalating joke logic.
3. localStorage persistence for retry tone.
4. Final mobile polish and edge cases.

## Files To Create Or Update

1. `frontend/src/App.jsx`
2. `frontend/src/content/retryMessages.js`
3. `frontend/src/components/ParticipantForm.jsx`
4. `frontend/src/components/RewardReveal.jsx`
5. Related stylesheets

## Messaging Rules

When the backend rejects a repeat spin:

1. First blocked retry: polite message.
2. Second blocked retry: warning with a joke.
3. Third blocked retry: different joke.
4. Later retries: continue through a curated message list.

The tone should be playful, not mean.

## Detailed Tasks

### 1. Create the retry message source

Create `retryMessages.js` with a prepared ordered list.

The list should:

1. Start polite.
2. Escalate in humor.
3. Stay brand-safe and readable.
4. Avoid repetitive phrasing.

### 2. Implement retry counting

For fastest launch:

1. Count blocked attempts in frontend state.
2. Persist by normalized mobile number in localStorage.
3. Reuse the last known count if the user refreshes the page on the same device.

### 3. Decide where the message appears

The duplicate message can appear:

1. Near the form.
2. In a toast-like container.
3. In a card below the main CTA.

Choose one approach and keep it readable on small screens.

### 4. Finish mobile polish

Review all UI for mobile comfort:

1. Input spacing.
2. Button height.
3. Text wrapping.
4. Safe spacing around the wheel.
5. Visual balance after the reveal state.

### 5. Handle edge cases

Plan for:

1. Duplicate error returned on first load after refresh.
2. General API error.
3. Slow network response.
4. Very small device heights.

## Definition Of Done

1. Duplicate attempts trigger escalating playful messages.
2. Messages persist across refresh on the same device.
3. The tone stays funny without becoming harsh.
4. The whole flow feels comfortable on mobile.

## Verification Checklist

1. Trigger duplicate responses repeatedly and verify message progression.
2. Refresh and verify the same device retains the retry tone for the same mobile number.
3. Confirm the message area does not break the mobile layout.
4. Confirm all primary actions remain easy to tap.
5. Confirm the experience still feels fast and light.