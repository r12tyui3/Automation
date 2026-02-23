import * as fs from 'fs';
import * as path from 'path';

/**
 * DataHelper — Utilities for loading and generating test data.
 */
export class DataHelper {
    /**
     * Load JSON test data from the test-data directory.
     * @param fileName - Name of the JSON file (without path prefix)
     */
    static loadJson<T = unknown>(fileName: string): T {
        const filePath = path.resolve(__dirname, '../../test-data', fileName);
        const rawData = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(rawData) as T;
    }

    /**
     * Generate a random string (useful for unique usernames, emails, etc.).
     * @param length - Length of the string
     * @param prefix - Optional prefix
     */
    static randomString(length = 8, prefix = ''): string {
        const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        let result = prefix;
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    /**
     * Generate a random email address.
     */
    static randomEmail(): string {
        return `test_${DataHelper.randomString(8)}@automation.test`;
    }

    /**
     * Generate a random integer between min and max (inclusive).
     */
    static randomInt(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /**
     * Get the current timestamp as a formatted string.
     */
    static timestamp(): string {
        return new Date().toISOString().replace(/[:.]/g, '-');
    }
}
