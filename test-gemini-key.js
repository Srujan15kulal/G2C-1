const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

// Read .env.local manually
const envPath = path.resolve(process.cwd(), '.env.local');
let apiKey = '';

try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/GOOGLE_API_KEY=(.+)/);
    if (match && match[1]) {
        apiKey = match[1].trim();
    }
} catch (error) {
    console.error('Error reading .env.local:', error.message);
    process.exit(1);
}

if (!apiKey) {
    console.error('Error: GOOGLE_API_KEY not found in .env.local');
    process.exit(1);
}

console.log(`Testing Google Gemini API Key: ${apiKey.substring(0, 5)}...`);

const genAI = new GoogleGenerativeAI(apiKey);

async function testConnection() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Say 'Hello'");
        const response = await result.response;
        const text = response.text();

        const output = {
            success: true,
            model: "gemini-2.0-flash",
            message: text
        };
        console.log('Success!');
        fs.writeFileSync('test-gemini-result.json', JSON.stringify(output, null, 2));

    } catch (error) {
        const errorResult = {
            success: false,
            error: error.message,
            details: error
        };
        console.error('Failed!');
        fs.writeFileSync('test-gemini-result.json', JSON.stringify(errorResult, null, 2));
    }
}

testConnection();
