import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../.env') });

const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error("No API Key found.");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
    try {
        console.log("Checking available models with key ending in:", apiKey.slice(-4));
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        // Note: The SDK doesn't have a simple listModels method exposed easily on the client instance in all versions, 
        // but trying a generation is the best test.

        console.log("Attempting generation with 'gemini-2.0-flash'...");
        const result = await model.generateContent("Hello");
        const response = await result.response;
        console.log("Success! Response:", response.text());

    } catch (error) {
        console.error("Error:", error.message);
        if (error.response) {
            console.error("Use checking error details...");
        }
    }
}

listModels();
