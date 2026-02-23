import { Page, Locator, expect } from '@playwright/test';

/**
 * BasePage — Abstract base class for all Page Objects.
 *
 * Provides reusable wrappers around common Playwright actions
 * with built-in waiting, error handling, and logging.
 */
export abstract class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ─── Navigation ──────────────────────────────────────────

    /**
     * Navigate to a URL path (appended to baseURL from config).
     */
    async navigate(path: string): Promise<void> {
        await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    }

    /**
     * Wait for the page to fully load (network idle).
     */
    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Get the current page URL.
     */
    getCurrentUrl(): string {
        return this.page.url();
    }

    /**
     * Get the current page title.
     */
    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    // ─── Element Interactions ────────────────────────────────

    /**
     * Click an element identified by selector.
     */
    async click(selector: string): Promise<void> {
        await this.page.locator(selector).click();
    }

    /**
     * Double-click an element.
     */
    async doubleClick(selector: string): Promise<void> {
        await this.page.locator(selector).dblclick();
    }

    /**
     * Fill a text input field (clears first).
     */
    async fill(selector: string, text: string): Promise<void> {
        const locator = this.page.locator(selector);
        await locator.clear();
        await locator.fill(text);
    }

    /**
     * Type text character-by-character (useful for autocomplete/search).
     */
    async type(selector: string, text: string, delay = 50): Promise<void> {
        await this.page.locator(selector).pressSequentially(text, { delay });
    }

    /**
     * Select an option from a dropdown by value.
     */
    async selectByValue(selector: string, value: string): Promise<void> {
        await this.page.locator(selector).selectOption({ value });
    }

    /**
     * Select an option from a dropdown by visible text.
     */
    async selectByText(selector: string, text: string): Promise<void> {
        await this.page.locator(selector).selectOption({ label: text });
    }

    /**
     * Check a checkbox or radio button.
     */
    async check(selector: string): Promise<void> {
        await this.page.locator(selector).check();
    }

    /**
     * Uncheck a checkbox.
     */
    async uncheck(selector: string): Promise<void> {
        await this.page.locator(selector).uncheck();
    }

    // ─── Element State ───────────────────────────────────────

    /**
     * Get visible text content of an element.
     */
    async getText(selector: string): Promise<string> {
        const text = await this.page.locator(selector).textContent();
        return text?.trim() ?? '';
    }

    /**
     * Get the value attribute of an input element.
     */
    async getInputValue(selector: string): Promise<string> {
        return await this.page.locator(selector).inputValue();
    }

    /**
     * Get an attribute value from an element.
     */
    async getAttribute(selector: string, attribute: string): Promise<string | null> {
        return await this.page.locator(selector).getAttribute(attribute);
    }

    /**
     * Check if an element is visible on the page.
     */
    async isVisible(selector: string): Promise<boolean> {
        return await this.page.locator(selector).isVisible();
    }

    /**
     * Check if an element is enabled.
     */
    async isEnabled(selector: string): Promise<boolean> {
        return await this.page.locator(selector).isEnabled();
    }

    /**
     * Check if a checkbox/radio is checked.
     */
    async isChecked(selector: string): Promise<boolean> {
        return await this.page.locator(selector).isChecked();
    }

    // ─── Waiting ─────────────────────────────────────────────

    /**
     * Wait for an element to be visible.
     */
    async waitForElement(selector: string, timeout = 10_000): Promise<Locator> {
        const locator = this.page.locator(selector);
        await locator.waitFor({ state: 'visible', timeout });
        return locator;
    }

    /**
     * Wait for an element to disappear from the DOM.
     */
    async waitForElementToDisappear(selector: string, timeout = 10_000): Promise<void> {
        await this.page.locator(selector).waitFor({ state: 'hidden', timeout });
    }

    /**
     * Wait for a specific URL pattern.
     */
    async waitForUrl(urlPattern: string | RegExp, timeout = 15_000): Promise<void> {
        await this.page.waitForURL(urlPattern, { timeout });
    }

    // ─── Assertions (Fluent) ─────────────────────────────────

    /**
     * Assert element contains expected text.
     */
    async expectText(selector: string, expectedText: string): Promise<void> {
        await expect(this.page.locator(selector)).toContainText(expectedText);
    }

    /**
     * Assert element is visible.
     */
    async expectVisible(selector: string): Promise<void> {
        await expect(this.page.locator(selector)).toBeVisible();
    }

    /**
     * Assert element is hidden.
     */
    async expectHidden(selector: string): Promise<void> {
        await expect(this.page.locator(selector)).toBeHidden();
    }

    /**
     * Assert current URL contains the given substring.
     */
    async expectUrlContains(urlPart: string): Promise<void> {
        await expect(this.page).toHaveURL(new RegExp(urlPart));
    }

    // ─── Utility ─────────────────────────────────────────────

    /**
     * Take a screenshot and save with a descriptive name.
     */
    async takeScreenshot(name: string): Promise<Buffer> {
        return await this.page.screenshot({
            path: `test-results/screenshots/${name}.png`,
            fullPage: true,
        });
    }

    /**
     * Scroll to the bottom of the page.
     */
    async scrollToBottom(): Promise<void> {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }

    /**
     * Scroll to a specific element.
     */
    async scrollToElement(selector: string): Promise<void> {
        await this.page.locator(selector).scrollIntoViewIfNeeded();
    }

    /**
     * Press a keyboard key (e.g., 'Enter', 'Escape', 'Tab').
     */
    async pressKey(key: string): Promise<void> {
        await this.page.keyboard.press(key);
    }

    /**
     * Hover over an element.
     */
    async hover(selector: string): Promise<void> {
        await this.page.locator(selector).hover();
    }

    /**
     * Upload a file to a file input element.
     */
    async uploadFile(selector: string, filePath: string): Promise<void> {
        await this.page.locator(selector).setInputFiles(filePath);
    }

    /**
     * Accept a browser dialog (alert/confirm).
     */
    async acceptDialog(): Promise<void> {
        this.page.on('dialog', (dialog) => dialog.accept());
    }

    /**
     * Dismiss a browser dialog.
     */
    async dismissDialog(): Promise<void> {
        this.page.on('dialog', (dialog) => dialog.dismiss());
    }

    /**
     * Get the count of elements matching the selector.
     */
    async getElementCount(selector: string): Promise<number> {
        return await this.page.locator(selector).count();
    }
}
