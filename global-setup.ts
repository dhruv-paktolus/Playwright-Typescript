import fs from "fs";
import path from "path";

async function globalSetup() {

    const results = path.join(process.cwd(), "allure-results");

    if (!fs.existsSync(results)) {
        fs.mkdirSync(results, { recursive: true });
    }

    const files = [
        "environment.properties",
        "executor.json",
        "categories.json"
    ];

    for (const file of files) {

        fs.copyFileSync(
            path.join(process.cwd(), "allure", file),
            path.join(results, file)
        );

    }

    console.log("Allure Environment Loaded");
}

export default globalSetup;