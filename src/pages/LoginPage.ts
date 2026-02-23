import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage — Page Object for the login/authentication page.
 *
 * Demonstrates the POM pattern by encapsulating all selectors
 * and actions specific to the login page.
 *
 * Default target: https://the-internet.herokuapp.com/login
 */
export class LoginPage extends BasePage {
    // ─── Selectors ─────────────────────────────────────────
    private readonly selectors = {
        usernameInput: '#username',
        passwordInput: '#password',
        loginButton: 'button[type="submit"]',
        flashMessage: '#flash',
        logoutButton: 'a[href="/logout"]',
        pageHeading: 'h2',
    };

    constructor(page: Page) {
        super(page);
    }

    // ─── Actions ───────────────────────────────────────────

    /**
     * Navigate to the login page.
     */
    async goto(): Promise<void> {
        await this.navigate('/login');
    }

    /**
     * Enter username into the username field.
     */
    async enterUsername(username: string): Promise<void> {
        await this.fill(this.selectors.usernameInput, username);
    }

    /**
     * Enter password into the password field.
     */
    async enterPassword(password: string): Promise<void> {
        await this.fill(this.selectors.passwordInput, password);
    }

    /**
     * Click the login button.
     */
    async clickLogin(): Promise<void> {
        await this.click(this.selectors.loginButton);
    }

    /**
     * Perform a full login action.
     */
    async login(username: string, password: string): Promise<void> {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }

    // ─── Getters ───────────────────────────────────────────

    /**
     * Get the flash message text (success or error).
     */
    async getFlashMessage(): Promise<string> {
        await this.waitForElement(this.selectors.flashMessage);
        return await this.getText(this.selectors.flashMessage);
    }

    /**
     * Get the page heading text.
     */
    async getHeading(): Promise<string> {
        return await this.getText(this.selectors.pageHeading);
    }

    // ─── State Checks ─────────────────────────────────────

    /**
     * Check if login was successful by looking for the logout button.
     */
    async isLoggedIn(): Promise<boolean> {
        return await this.isVisible(this.selectors.logoutButton);
    }

    /**
     * Check if the flash message contains an error.
     */
    async hasError(): Promise<boolean> {
        const message = await this.getFlashMessage();
        return message.includes('invalid');
    }
}
