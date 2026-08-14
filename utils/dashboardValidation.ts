import { readCSV } from "./csvUtils";
import {
    validateCSVNotEmpty,
    validateHeaders,
    validateRowExists,
    validateColumnValue
} from "./csvValidation";

export async function validateDashboardCSV(
    filePath: string,
    headers: string[],
    validations: { column: string; value: string }[]
) {

    const rows = await readCSV(filePath);

    validateRowExists(rows);

    validateCSVNotEmpty(rows);

    validateHeaders(rows, headers);

    for (const validation of validations) {

        validateColumnValue(
            rows,
            validation.column,
            validation.value
        );

    }

    return rows;

}