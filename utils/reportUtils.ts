import { readCSV } from './csvUtils';
import {
    validateCSVNotEmpty,
    validateRowExists,
    validateHeaders
} from './csvValidation';

export async function downloadAndValidateCSV(
    downloadFunction: () => Promise<string>,
    headers: string[]
) {
    const filePath = await downloadFunction();

    const rows = await readCSV(filePath);

    console.log("CSV Path:", filePath);
    console.log("Rows:", rows.length);
    console.log(rows);

    validateRowExists(rows);

    validateCSVNotEmpty(rows);

    validateHeaders(rows, headers);

    return rows;
}