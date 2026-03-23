# Frontend Part 1: Foundation And UI Shell

## Objective

Set up the frontend foundation so later feature work has a stable shell, predictable layout, and mobile-first visual system.

## Scope

This part covers:

1. Vite + React project setup.
2. Base app structure.
3. Global styling direction.
4. Mobile-first page shell.
5. Shared visual variables and layout rules.

This part does not yet implement the actual form submission or wheel behavior.

## Files To Create Or Prepare

1. `frontend/package.json`
2. `frontend/src/main.jsx`
3. `frontend/src/App.jsx`
4. `frontend/src/index.css` or equivalent global stylesheet
5. `frontend/src/styles/tokens.css` or equivalent variable file

## Detailed Tasks

### 1. Initialize the project

1. Create a React app with Vite.
2. Confirm the development script works.
3. Keep dependencies minimal in the first pass.

### 2. Establish the app shell

The initial `App` should provide:

1. A root container sized for mobile screens.
2. A page background with festive personality.
3. A top headline area.
4. A content card or panel that will later hold form, wheel, and result states.

### 3. Define the design system basics

Create a small set of CSS variables for:

1. Background colors.
2. Accent colors.
3. Surface/card colors.
4. Text colors.
5. Border radius.
6. Shadow styles.
7. Spacing scale.

Keep the design expressive and festive. Avoid a generic dashboard look.

### 4. Make the layout mobile-first

The default design target should be a typical phone in portrait mode.

Requirements:

1. One-column layout.
2. Comfortable vertical spacing.
3. No horizontal scrolling.
4. Buttons large enough for touch.
5. Text readable without zooming.

### 5. Decide the visual mood

Choose and document a visual direction before building the rest:

1. Color story.
2. Typography approach.
3. Motion tone.
4. Celebration style.

This matters because the product goal is not only functional correctness. It should feel festive and memorable.

## Suggested Component Responsibilities

1. `App.jsx` should own the high-level screen state.
2. Global styles should define the visual language.
3. Later components should plug into the shell without restructuring the page.

## Definition Of Done

1. The frontend runs locally.
2. The page has a stable mobile-first shell.
3. Colors, spacing, and typography are defined centrally.
4. The app looks intentional, not like default Vite starter output.
5. The layout is ready to host form, wheel, and reward states.

## Verification Checklist

1. Open the app in a narrow mobile viewport.
2. Confirm there is no sideways overflow.
3. Confirm the main content fits cleanly above the fold or with natural vertical scrolling.
4. Confirm buttons and text feel comfortable on touch devices.
5. Confirm the visual style is festive rather than generic.