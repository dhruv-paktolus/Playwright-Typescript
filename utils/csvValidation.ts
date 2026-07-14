import { expect } from '@playwright/test';

export function validateCSVNotEmpty(rows: any[]): void {

    expect(rows.length).toBeGreaterThan(0);

}

export function validateRowExists(rows: any[]): void {

    expect(rows[0]).toBeDefined();

}

export function validateHeaders(
    rows: any[],
    expectedHeaders: string[]
): void {

    const actualHeaders = Object.keys(rows[0]);

    expectedHeaders.forEach(header => {

        expect(actualHeaders).toContain(header);

    });

}

export function validateColumnValue(
    rows: any[],
    columnName: string,
    expectedValue: string
): void {

    const found = rows.some(row => {

        const actual = String(row[columnName] ?? "")
            .trim()
            .toLowerCase();

        const expected = expectedValue
            .trim()
            .toLowerCase();

        return actual === expected;

    });

    expect(
        found,
        `Value "${expectedValue}" not found in column "${columnName}".`
    ).toBeTruthy();

}