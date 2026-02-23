import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HomePage — Page Object for the secure area / dashboard page.
 *
 * Represents the page users land on after a successful login.
 *
 * Default target: https://the-internet.herokuapp.com/secure
 */
export class HomePage extends BasePage {
    // ─── Selectors ─────────────────────────────────────────
    private readonly selectors = {
        pageHeading: 'h2',
        subHeading: 'h4.subheader',
        logoutButton: 'a[href="/logout"]',
        flashMessage: '#flash',
    };

    constructor(page: Page) {
        super(page);
    }

    // ─── Actions ───────────────────────────────────────────

    /**
     * Navigate directly to the secure area.
     */
    async goto(): Promise<void> {
        await this.navigate('/secure');
    }

    /**
     * Click the logout button.
     */
    async logout(): Promise<void> {
        await this.click(this.selectors.logoutButton);
    }

    // ─── Getters ───────────────────────────────────────────

    /**
     * Get the welcome/heading message.
     */
    async getWelcomeMessage(): Promise<string> {
        return await this.getText(this.selectors.pageHeading);
    }

    /**
     * Get the sub-heading text.
     */
    async getSubHeading(): Promise<string> {
        return await this.getText(this.selectors.subHeading);
    }

    /**
     * Get the flash message after login/logout.
     */
    async getFlashMessage(): Promise<string> {
        await this.waitForElement(this.selectors.flashMessage);
        return await this.getText(this.selectors.flashMessage);
    }

    // ─── State Checks ─────────────────────────────────────

    /**
     * Check if the logout button is visible (user is authenticated).
     */
    async isLoggedIn(): Promise<boolean> {
        return await this.isVisible(this.selectors.logoutButton);
    }

    /**
     * Verify we are on the secure page.
     */
    async isOnSecurePage(): Promise<boolean> {
        return this.getCurrentUrl().includes('/secure');
    }
}
