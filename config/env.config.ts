import dotenv from 'dotenv';
import path from 'path';
import { EnvironmentConfig } from '../src/types';

// Load .env file
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

/**
 * Environment Configuration
 *
 * Resolves environment-specific settings based on the ENV variable.
 * Supports: dev, staging, prod.
 */

const environments: Record<string, Omit<EnvironmentConfig, 'credentials'>> = {
    dev: {
        env: 'dev',
        baseUrl: 'https://the-internet.herokuapp.com',
        apiBaseUrl: 'https://jsonplaceholder.typicode.com',
    },
    staging: {
        env: 'staging',
        baseUrl: process.env.STAGING_BASE_URL || 'https://staging.example.com',
        apiBaseUrl: process.env.STAGING_API_URL || 'https://staging-api.example.com',
    },
    prod: {
        env: 'prod',
        baseUrl: process.env.PROD_BASE_URL || 'https://www.example.com',
        apiBaseUrl: process.env.PROD_API_URL || 'https://api.example.com',
    },
};

/**
 * Get the full environment config for the current ENV.
 */
export function getEnvConfig(): EnvironmentConfig {
    const env = process.env.ENV || 'dev';
    const config = environments[env];

    if (!config) {
        throw new Error(`Unknown environment: "${env}". Valid values: ${Object.keys(environments).join(', ')}`);
    }

    return {
        ...config,
        credentials: {
            username: process.env.TEST_USERNAME || 'tomsmith',
            password: process.env.TEST_PASSWORD || 'SuperSecretPassword!',
        },
    };
}

/**
 * Quick access to common config values.
 */
export const ENV = {
    get baseUrl(): string {
        return process.env.BASE_URL || getEnvConfig().baseUrl;
    },
    get apiBaseUrl(): string {
        return process.env.API_BASE_URL || getEnvConfig().apiBaseUrl;
    },
    get currentEnv(): string {
        return process.env.ENV || 'dev';
    },
    get isCI(): boolean {
        return process.env.CI === 'true';
    },
};
