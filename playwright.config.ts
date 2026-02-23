import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * Playwright Configuration
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
    // ─── Test Directory ────────────────────────────────────
    testDir: './tests',
    testMatch: '**/*.spec.ts',

    // ─── Execution Settings ────────────────────────────────
    fullyParallel: true,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    timeout: 30_000,
    expect: {
        timeout: 10_000,
    },

    // ─── Reporters ─────────────────────────────────────────
    reporter: [
        ['list'],
        ['html', { open: 'never', outputFolder: 'playwright-report' }],
        ['allure-playwright', { outputFolder: 'allure-results' }],
    ],

    // ─── Global Setup ──────────────────────────────────────
    // globalSetup: require.resolve('./config/global.setup'),

    // ─── Shared Settings for All Projects ──────────────────
    use: {
        baseURL: process.env.BASE_URL || 'https://the-internet.herokuapp.com',
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'on-first-retry',
        actionTimeout: 15_000,
        navigationTimeout: 30_000,
        extraHTTPHeaders: {
            'Accept': 'application/json',
        },
    },

    // ─── Browser Projects ─────────────────────────────────
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                viewport: { width: 1920, height: 1080 },
            },
        },
        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox'],
                viewport: { width: 1920, height: 1080 },
            },
        },
        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari'],
                viewport: { width: 1920, height: 1080 },
            },
        },

        // ── Mobile Viewports ──────────────────────────────────
        // {
        //   name: 'mobile-chrome',
        //   use: { ...devices['Pixel 7'] },
        // },
        // {
        //   name: 'mobile-safari',
        //   use: { ...devices['iPhone 14'] },
        // },
    ],

    // ─── Output Directory ──────────────────────────────────
    outputDir: 'test-results/',
});
