/**
 * Shared TypeScript Interfaces
 *
 * Centralized type definitions used across the framework.
 */

/** Credentials for login operations. */
export interface UserCredentials {
    username: string;
    password: string;
}

/** Environment-specific configuration. */
export interface EnvironmentConfig {
    env: 'dev' | 'staging' | 'prod';
    baseUrl: string;
    apiBaseUrl: string;
    credentials: UserCredentials;
}

/** Standard API response wrapper. */
export interface ApiResponse<T = unknown> {
    status: number;
    data: T;
}

/** Test user data structure. */
export interface TestUser {
    id?: number;
    name: string;
    email: string;
    username: string;
    password: string;
    role: 'admin' | 'user' | 'viewer';
}

/** Generic key-value store for dynamic data. */
export type TestData = Record<string, unknown>;
