const { GoogleGenerativeAI } = require("@google/generative-ai");

// Mocking the generateJSON function from lib/gemini.ts to test it in isolation
async function testGeminiGeneration() {
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
        console.error("GOOGLE_API_KEY is not set");
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `Generate a list of 5 essential certifications for a student in Civil Engineering engineering.
            Include real, verifiable certification names.
            
            Format as a JSON array of objects with:
            - "id": string (unique)
            - "name": string (Certification Name)
            - "issuer": string (e.g., AWS, Coursera, Google)
            - "link": string (URL to the certification)
            - "status": "Pending"
            `;

    const systemInstruction = "You are a professional certification advisor.";

    try {
        console.log("Sending prompt to Gemini...");
        const result = await model.generateContent({
            contents: [
                { role: "user", parts: [{ text: systemInstruction + "\n\n" + prompt }] }
            ],
            generationConfig: {
                responseMimeType: "application/json",
            }
        });

        const response = result.response;
        const text = response.text();
        console.log("Raw response:", text);

        try {
            const json = JSON.parse(text);
            console.log("Parsed JSON:", JSON.stringify(json, null, 2));
        } catch (e) {
            console.error("Failed to parse JSON:", e);
        }

    } catch (error) {
        console.error("Gemini API Error:", error);
    }
}

// Load env vars from .env.local
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
    const envConfig = dotenv.parse(fs.readFileSync(envPath));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
}

testGeminiGeneration();
