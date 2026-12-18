# Frontend Testing Guide

Owner: **M2 (Frontend Features Lead)**

## Overview

The frontend test suite lives under `frontend/tests/` and covers:

1. **Component tests** (`tests/components/`)
   - `interview/ChatWindow.test.tsx`
   - `knowledge/ChunkList.test.tsx`
   - `privacy/ConsentStatus.test.tsx`
2. **Page tests** (`tests/pages/`)
   - `interview.test.tsx` (M2)
   - `login.test.tsx`, `admin.test.tsx`, `query.test.tsx` (M1)
3. **End-to-end tests** (`tests/e2e/flow.spec.ts`)
   - Playwright test covering consent, interview, knowledge browser, and privacy views.

## Running Tests

Once `frontend/package.json` is configured by M1:

```bash
cd frontend
npm test
```

For Playwright end-to-end tests:

```bash
cd frontend
npx playwright test
```

## Accessibility Standards

All M2 pages and components follow WCAG 2.1 AA basics:
- Semantic landmarks (`<main>`, `<section>`, `<aside>`, `<fieldset>`)
- Explicit `<label>` / `aria-label` associations for all form inputs
- `aria-live="polite"` on the interview chat log
- `role="alert"` on error messages
- Keyboard-accessible buttons and focus rings
