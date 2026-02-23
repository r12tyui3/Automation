import { APIRequestContext, request } from '@playwright/test';

/**
 * ApiHelper — Reusable wrapper for REST API calls.
 *
 * Uses Playwright's built-in APIRequestContext for making
 * HTTP requests during tests (e.g., seeding data, verifying state).
 */
export class ApiHelper {
    private context!: APIRequestContext;
    private baseURL: string;

    constructor(baseURL?: string) {
        this.baseURL = baseURL || process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com';
    }

    /**
     * Initialize the API request context.
     * Must be called before making requests.
     */
    async init(): Promise<void> {
        this.context = await request.newContext({
            baseURL: this.baseURL,
            extraHTTPHeaders: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
        });
    }

    /**
     * Dispose the API request context.
     * Should be called in test teardown.
     */
    async dispose(): Promise<void> {
        await this.context.dispose();
    }

    // ─── HTTP Methods ────────────────────────────────────────

    /**
     * Send a GET request.
     */
    async get<T = unknown>(endpoint: string, params?: Record<string, string>): Promise<{ status: number; data: T }> {
        const response = await this.context.get(endpoint, { params });
        return {
            status: response.status(),
            data: await response.json() as T,
        };
    }

    /**
     * Send a POST request.
     */
    async post<T = unknown>(endpoint: string, body: Record<string, unknown>): Promise<{ status: number; data: T }> {
        const response = await this.context.post(endpoint, { data: body });
        return {
            status: response.status(),
            data: await response.json() as T,
        };
    }

    /**
     * Send a PUT request.
     */
    async put<T = unknown>(endpoint: string, body: Record<string, unknown>): Promise<{ status: number; data: T }> {
        const response = await this.context.put(endpoint, { data: body });
        return {
            status: response.status(),
            data: await response.json() as T,
        };
    }

    /**
     * Send a PATCH request.
     */
    async patch<T = unknown>(endpoint: string, body: Record<string, unknown>): Promise<{ status: number; data: T }> {
        const response = await this.context.patch(endpoint, { data: body });
        return {
            status: response.status(),
            data: await response.json() as T,
        };
    }

    /**
     * Send a DELETE request.
     */
    async delete(endpoint: string): Promise<{ status: number }> {
        const response = await this.context.delete(endpoint);
        return {
            status: response.status(),
        };
    }
}
