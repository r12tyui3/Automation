import { FullConfig, chromium } from '@playwright/test';
import { getEnvConfig } from './env.config';

/**
 * Global Setup
 *
 * Runs once before all tests. Use this for:
 *  - Authenticating and saving storage state (cookies, localStorage)
 *  - Seeding test data via API
 *  - Setting up database state
 *
 * Enable by uncommenting `globalSetup` in playwright.config.ts.
 */
async function globalSetup(config: FullConfig): Promise<void> {
    const envConfig = getEnvConfig();
    console.log(`\n🚀 Global Setup — Environment: ${envConfig.env.toUpperCase()}`);
    console.log(`   Base URL: ${envConfig.baseUrl}\n`);

    // ─── Example: Save Authenticated State ──────────────────
    // Uncomment the block below to pre-authenticate and reuse
    // the session across all tests (avoids repeated logins).
    //
    // const browser = await chromium.launch();
    // const context = await browser.newContext({
    //   baseURL: envConfig.baseUrl,
    // });
    // const page = await context.newPage();
    //
    // // Perform login
    // await page.goto('/login');
    // await page.fill('#username', envConfig.credentials.username);
    // await page.fill('#password', envConfig.credentials.password);
    // await page.click('button[type="submit"]');
    // await page.waitForURL('**/secure');
    //
    // // Save authenticated state
    // await context.storageState({ path: './config/.auth/state.json' });
    //
    // await browser.close();
    // console.log('   ✅ Auth state saved to ./config/.auth/state.json\n');
}

export default globalSetup;
