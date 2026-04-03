# Visual & Accessibility Testing Suite

![CI Status](<!-- paste badge after first push -->)

A dedicated visual regression and accessibility testing suite for an
e-commerce application using Playwright, axe-playwright, and WCAG 2.1 standards.

---

## Tech Stack

- **Playwright** — browser automation and visual comparison
- **axe-playwright** — WCAG 2.1 accessibility audits
- **TypeScript** — language
- **GitHub Actions** — CI/CD pipeline
- **Allure** — test reporting

---

## What's Being Tested

**Visual Regression (9 tests)**

- Login page, login error state
- Products page default and sorted view
- Cart page empty and with items
- Checkout step one, step two, order confirmation

**Accessibility (8 tests)**

- Zero critical or serious WCAG 2.1 violations across all pages
- Keyboard accessibility on interactive elements
- Proper form labels and page titles
- Known pre-existing violations documented and excluded with reasoning

---

## How Baseline Snapshots Work

The first time visual tests run they create baseline screenshots
stored in `tests/visual.spec.ts-snapshots/`. Every subsequent run
compares pixel by pixel against these baselines. If a UI change is
intentional, update baselines with:

```bash
npm run test:update
```

Review the diff before committing updated baselines.

---

## How to Run Locally

```bash
npm install
npx playwright install
npm run test
npm run allure:report
```

---

## Sample Report

![Allure Report](docs/report.png)
