import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

/**
 * Custom Playwright Fixtures
 *
 * Extends the default `test` object to automatically inject
 * page object instances into every test. This avoids repetitive
 * instantiation boilerplate in spec files.
 *
 * Usage in tests:
 *   import { test, expect } from '../src/fixtures/base.fixture';
 *   test('login flow', async ({ loginPage, homePage }) => { ... });
 */

// Define the custom fixture types
type PageFixtures = {
    loginPage: LoginPage;
    homePage: HomePage;
};

// Extend the base test with our page object fixtures
export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },
});

// Re-export expect so tests only need one import
export { expect } from '@playwright/test';
