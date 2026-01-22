import dotenv from 'dotenv';
import fetch from 'node-fetch';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../.env') });

const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error("No API Key found.");
    process.exit(1);
}

import fs from 'fs';

const listModels = async () => {
    console.log("Listing available models...");
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

    try {
        const response = await fetch(url);
        console.log("Status:", response.status);
        const data = await response.json();

        let output = "";
        if (data.models) {
            output = "Available Models:\n";
            data.models.forEach(m => {
                output += `- ${m.name}\n`;
            });
        } else {
            output = "Response Body:\n" + JSON.stringify(data, null, 2);
        }

        fs.writeFileSync(path.join(__dirname, 'models.txt'), output);
        console.log("Written to models.txt");

    } catch (error) {
        console.error("Fetch Error:", error);
    }
};

listModels();
