# 🎭 QA Automation Framework

> **Playwright + TypeScript** · Page Object Model · Allure Reports · GitHub Actions CI/CD

A production-grade, scalable web automation framework designed for reliability and maintainability.

---

## 📁 Project Structure

```
├── src/
│   ├── pages/          → Page Object Model classes
│   ├── fixtures/       → Custom Playwright test fixtures
│   ├── helpers/        → API helper, data utilities, logger
│   └── types/          → Shared TypeScript interfaces
├── tests/
│   ├── e2e/            → End-to-end browser tests
│   └── api/            → API integration tests
├── test-data/          → External JSON test data
├── config/             → Environment config & global setup
├── .github/workflows/  → CI/CD pipeline
└── playwright.config.ts
```

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Configure Environment

```bash
# Copy the template and edit with your values
cp .env.example .env
```

### 4. Run Tests

```bash
# Run all tests (headless)
npm test

# Run in headed mode (see the browser)
npm run test:headed

# Run specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Run only E2E tests
npm run test:e2e

# Run only API tests
npm run test:api

# Debug mode (step through tests)
npm run test:debug

# Interactive UI mode
npm run test:ui
```

---

## 📊 Reports

### Playwright HTML Report

```bash
npm run report
```

### Allure Report

```bash
# Generate the report from results
npm run report:allure:generate

# Open in browser
npm run report:allure:open
```

---

## 🏗️ Architecture

### Page Object Model (POM)

Every page in the application has a corresponding class in `src/pages/`:

```
BasePage (abstract)       → Common actions: click, fill, wait, screenshot
├── LoginPage             → Login-specific selectors & methods
├── HomePage              → Dashboard selectors & methods
└── YourNewPage           → Extend BasePage for new pages
```

### Custom Fixtures

Tests use custom fixtures from `src/fixtures/base.fixture.ts` to auto-inject page objects:

```typescript
import { test, expect } from '../../src/fixtures/base.fixture';

test('example test', async ({ loginPage, homePage }) => {
  await loginPage.goto();
  await loginPage.login('user', 'pass');
  expect(await homePage.isLoggedIn()).toBeTruthy();
});
```

### Adding a New Page Object

1. Create `src/pages/YourPage.ts` extending `BasePage`
2. Define selectors and action methods
3. Register in `src/fixtures/base.fixture.ts`
4. Use in tests via the fixture

---

## ⚙️ Environment Configuration

| Variable        | Description           | Default                                     |
| --------------- | --------------------- | ------------------------------------------- |
| `ENV`           | Target environment    | `dev`                                       |
| `BASE_URL`      | Application URL       | `https://the-internet.herokuapp.com`        |
| `API_BASE_URL`  | API endpoint          | `https://jsonplaceholder.typicode.com`      |
| `TEST_USERNAME` | Test user login       | `tomsmith`                                  |
| `TEST_PASSWORD` | Test user password    | `SuperSecretPassword!`                      |

---

## 🔄 CI/CD

The GitHub Actions pipeline (`.github/workflows/playwright.yml`) runs on every push/PR to `main`:

- **Matrix strategy**: Tests run in parallel on Chromium, Firefox, and WebKit
- **Artifacts**: Allure results, HTML reports, and screenshots/videos on failure
- **Retries**: 2 automatic retries on CI

---

## 🧹 Cleanup

```bash
# Remove all test outputs
npm run clean
```

---

## 📝 Useful Commands

```bash
# Type-check without compiling
npm run lint

# List all discovered tests
npx playwright test --list

# Run tests matching a grep pattern
npx playwright test --grep "login"

# Generate code using Playwright Codegen
npx playwright codegen https://the-internet.herokuapp.com
```
