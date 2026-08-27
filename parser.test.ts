// parser.test.ts
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { parseLogLine } from './parser.js';

describe('parseLogLine()', () => {
    test('correctly parses a valid ERROR log line', () => {
        const rawLog = '[2026-08-18] ERROR: Database connection failed';
        const result = parseLogLine(rawLog);

        // Strict assertion checks
        assert.notStrictEqual(result, null);
        assert.strictEqual(result?.level, 'ERROR');
        assert.strictEqual(result?.message, 'Database connection failed');
    });

    test('returns null for an invalid log format', () => {
        const invalidLog = 'Just a random text string';
        const result = parseLogLine(invalidLog);

        assert.strictEqual(result, null);
    });
});