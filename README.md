# Playwright Bank QA Automation

This repository contains a Playwright end-to-end test suite for the QA Playground bank application.

## What it covers

- Bank login page validation flows
- Successful login flow
- Locked/suspended account handling
- Forgot password navigation
- Dashboard page assertions

## Tech stack

- Playwright Test
- TypeScript
- Node.js + npm
- HTML reporter

## Project target

The suite is configured to run against the QA Playground bank environment by default, not a local app.

## Setup

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the tests from the repository root.

## Available scripts

```bash
npm run test:e2e
npm run test:e2e:all
npm run test:e2e:headed
npm run test:e2e:ci
npm run test:report
```

### Script meaning

- `test:e2e` — runs the Chromium suite with HTML reporting
- `test:e2e:all` — runs the full browser matrix: Chromium, Firefox, and WebKit
- `test:e2e:headed` — runs the full browser matrix in headed mode
- `test:e2e:ci` — CI-friendly cross-browser run with shard support
- `test:report` — opens the last Playwright HTML report

## Browser matrix

The current Playwright config includes:

- Chromium
- Firefox
- WebKit

## Folder overview

- `tests/` — end-to-end specs
- `pages/` — page objects for login and dashboard flows
- `test-data/` — reusable test data and credentials
- `utils/` — environment helpers
- `playwright.config.ts` — Playwright configuration

## Notes

- The suite is intentionally aligned to the QA bank application target.
- The HTML report is enabled by default.
- The report server is available via Playwright's built-in report viewer.

## Example run

```bash
npm run test:e2e:all
```

This executes the full test suite across all configured browsers and generates an HTML report for review.
