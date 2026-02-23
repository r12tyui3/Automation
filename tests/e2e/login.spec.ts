import { test, expect } from '../../src/fixtures/base.fixture';
import { DataHelper } from '../../src/helpers/data.helper';
import { UserCredentials } from '../../src/types';

/**
 * Login Page — E2E Tests
 *
 * Target: https://the-internet.herokuapp.com/login
 * Uses the LoginPage & HomePage POMs via custom fixtures.
 */

// Load test data from external JSON
const users = DataHelper.loadJson<{
    validUser: UserCredentials;
    invalidUser: UserCredentials;
    emptyCredentials: UserCredentials;
}>('users.json');

test.describe('Login Page', () => {
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.goto();
    });

    // ─── Positive Tests ──────────────────────────────────────

    test('should login successfully with valid credentials', async ({ loginPage, homePage }) => {
        await loginPage.login(users.validUser.username, users.validUser.password);

        // Verify redirect to secure area
        await loginPage.expectUrlContains('/secure');

        // Verify welcome message is displayed
        const welcomeMessage = await homePage.getWelcomeMessage();
        expect(welcomeMessage).toContain('Secure Area');

        // Verify logout button is visible
        expect(await homePage.isLoggedIn()).toBeTruthy();
    });

    test('should be able to logout after login', async ({ loginPage, homePage }) => {
        await loginPage.login(users.validUser.username, users.validUser.password);
        await loginPage.expectUrlContains('/secure');

        // Perform logout
        await homePage.logout();

        // Verify redirect back to login
        await loginPage.expectUrlContains('/login');
    });

    // ─── Negative Tests ──────────────────────────────────────

    test('should show error for invalid credentials', async ({ loginPage }) => {
        await loginPage.login(users.invalidUser.username, users.invalidUser.password);

        // Verify error message is displayed
        const flashMessage = await loginPage.getFlashMessage();
        expect(flashMessage).toContain('Your username is invalid!');
    });

    test('should show error for empty username', async ({ loginPage }) => {
        await loginPage.login('', users.validUser.password);

        const flashMessage = await loginPage.getFlashMessage();
        expect(flashMessage).toContain('Your username is invalid!');
    });

    test('should show error for empty password', async ({ loginPage }) => {
        await loginPage.login(users.validUser.username, '');

        const flashMessage = await loginPage.getFlashMessage();
        expect(flashMessage).toContain('Your password is invalid!');
    });

    // ─── UI Verification ─────────────────────────────────────

    test('should display the login page heading', async ({ loginPage }) => {
        const heading = await loginPage.getHeading();
        expect(heading).toContain('Login Page');
    });
});
