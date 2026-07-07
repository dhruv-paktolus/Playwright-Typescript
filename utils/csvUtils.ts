import fs from 'fs';
import csv from 'csv-parser';

export async function readCSV(filePath: string): Promise<any[]> {

    return new Promise((resolve, reject) => {

        const results: any[] = [];

        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => resolve(results))
            .on('error', reject);

    });

}

export function getRowCount(rows: any[]): number {

    return rows.length;

}

export function isCSVEmpty(rows: any[]): boolean {

    return rows.length === 0;

}

export function getHeaders(rows: any[]): string[] {

    if (rows.length === 0) {
        return [];
    }

    return Object.keys(rows[0]);

}

export function getColumnValues(rows: any[], columnName: string): any[] {

    return rows.map(row => row[columnName]);

}

export function columnContains(rows: any[], columnName: string, value: string): boolean {

    return rows.some(row => row[columnName] === value);

}