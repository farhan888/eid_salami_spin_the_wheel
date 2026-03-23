# Frontend Part 2: Participant Form And Submission

## Objective

Build the name and mobile number entry flow so a user can start the experience with minimal friction on a mobile device.

## Scope

This part covers:

1. Participant form UI.
2. Client-side validation.
3. Submit loading state.
4. API call wiring.
5. Initial error handling.

This part does not yet include wheel animation or reward reveal.

## Files To Create Or Update

1. `frontend/src/App.jsx`
2. `frontend/src/components/ParticipantForm.jsx`
3. `frontend/src/lib/api.js`
4. `frontend/src/styles/` files related to form controls

## Form Requirements

### Fields

1. Name
2. Mobile number

### Mobile UX Requirements

1. The mobile field should open the phone keypad.
2. Labels and placeholders should be short and readable.
3. The primary action button should be easy to reach with one thumb.
4. Validation messages should be clear and brief.

## Detailed Tasks

### 1. Build the form component

The form should include:

1. Headline or short instruction.
2. Name input.
3. Mobile input.
4. Submit button.
5. Inline validation or feedback area.

### 2. Add client-side validation

The frontend should validate only enough to improve UX:

1. Name is not empty.
2. Mobile is not empty.
3. Mobile has a plausible format before submission.

Do not overcomplicate client-side rules. The backend remains the final validator.

### 3. Add submission flow

When the user submits:

1. Disable the submit button.
2. Show a loading state.
3. Send the request to the backend.
4. Prevent accidental double-taps.

### 4. Design the API client contract

`api.js` should provide a small wrapper for the spin request.

It should handle:

1. Base URL from environment variables.
2. JSON request body.
3. JSON response parsing.
4. Duplicate-spin error mapping.
5. Fallback error mapping.

### 5. Prepare App-level state transitions

After successful submission, the app should move into the spin flow.

At this stage, it is enough to store:

1. Submitted participant data.
2. Backend response.
3. Submission status.
4. Error state.

## Definition Of Done

1. A user can submit name and mobile number from a phone comfortably.
2. The form prevents duplicate taps while the request is in flight.
3. Success and error states are handled predictably.
4. The UI stays clean in loading and error scenarios.

## Verification Checklist

1. Confirm the phone keypad appears for the mobile field.
2. Confirm the submit button cannot be spammed during submission.
3. Confirm invalid input shows readable feedback.
4. Confirm successful submission transitions the app forward.
5. Confirm backend errors do not break the layout.