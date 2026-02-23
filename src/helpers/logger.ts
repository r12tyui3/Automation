import { createLogger, format, transports } from 'winston';

/**
 * Logger — Structured logging for the automation framework.
 *
 * Uses Winston to provide:
 *  - Color-coded console output during local runs
 *  - File-based logs for CI/CD audit trails
 *
 * Usage:
 *   import { logger } from '@helpers/logger';
 *   logger.info('Navigating to login page');
 *   logger.error('Element not found', { selector: '#submit' });
 */

const logger = createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.errors({ stack: true }),
        format.printf(({ timestamp, level, message, ...meta }) => {
            const metaStr = Object.keys(meta).length ? ` | ${JSON.stringify(meta)}` : '';
            return `[${timestamp}] ${level.toUpperCase().padEnd(5)} → ${message}${metaStr}`;
        }),
    ),
    transports: [
        // Console — colorized for readability
        new transports.Console({
            format: format.combine(
                format.colorize(),
                format.printf(({ timestamp, level, message, ...meta }) => {
                    const metaStr = Object.keys(meta).length ? ` | ${JSON.stringify(meta)}` : '';
                    return `[${timestamp}] ${level} → ${message}${metaStr}`;
                }),
            ),
        }),

        // File — plain text for CI/CD logs
        new transports.File({
            filename: 'logs/test-execution.log',
            maxsize: 5_242_880, // 5 MB
            maxFiles: 3,
        }),
    ],
});

export { logger };
