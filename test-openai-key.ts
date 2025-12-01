import OpenAI from 'openai';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
    console.error('Error: OPENAI_API_KEY is missing in .env.local');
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

        console.log('Success! OpenAI responded:');
        console.log(completion.choices[0].message.content);
    } catch (error: any) {
        console.error('OpenAI API Error:');
        if (error.response) {
            console.error(`Status: ${error.response.status}`);
            console.error(`Data: ${JSON.stringify(error.response.data, null, 2)}`);
        } else {
            console.error(error.message || error);
        }
    }
}

testConnection();
