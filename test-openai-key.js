const OpenAI = require('openai');
const fs = require('fs');
const path = require('path');

// Read .env.local manually
const envPath = path.resolve(process.cwd(), '.env.local');
let apiKey = '';

try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/OPENAI_API_KEY=(.+)/);
    if (match && match[1]) {
        apiKey = match[1].trim();
    }
} catch (error) {
    console.error('Error reading .env.local:', error.message);
    process.exit(1);
}

if (!apiKey) {
    console.error('Error: OPENAI_API_KEY not found in .env.local');
    process.exit(1);
}

console.log(`Testing OpenAI API Key: ${apiKey.substring(0, 5)}...`);

const openai = new OpenAI({
    apiKey: apiKey,
});

async function testConnection() {
    try {
        const completion = await openai.chat.completions.create({
            messages: [{ role: 'user', content: 'Say "Hello, World!"' }],
            model: 'gpt-3.5-turbo',
        });

        const result = {
            success: true,
            message: completion.choices[0].message.content
        };
        console.log('Success!');
        fs.writeFileSync('test-result.json', JSON.stringify(result, null, 2));

    } catch (error) {
        const errorResult = {
            success: false,
            error: error.message,
            details: error.response ? error.response.data : null
        };
        console.error('Failed!');
        fs.writeFileSync('test-result.json', JSON.stringify(errorResult, null, 2));
    }
}

testConnection();
