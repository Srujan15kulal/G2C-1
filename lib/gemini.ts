import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
    console.error("CRITICAL: GOOGLE_API_KEY is missing in lib/gemini.ts");
} else {
    console.log("GOOGLE_API_KEY is present:", apiKey.substring(0, 5) + "...");
}

const genAI = new GoogleGenerativeAI(apiKey || "");

export async function generateJSON<T>(prompt: string, systemMessage: string = "You are a helpful assistant."): Promise<T> {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const fullPrompt = `${systemMessage}\n\n${prompt}\n\nRespond ONLY with valid JSON. Do not include markdown formatting like \`\`\`json.`;

        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const text = response.text();

        console.log("Gemini Raw Response:", text);

        // Clean up markdown if present (Gemini sometimes adds it despite instructions)
        const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
        const jsonString = jsonMatch ? jsonMatch[1] : text;

        return JSON.parse(jsonString) as T;
    } catch (error) {
        console.error("Gemini generation error:", error);
        throw error;
    }
}
