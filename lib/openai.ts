import OpenAI from 'openai'

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
    console.error("CRITICAL: OPENAI_API_KEY is missing in lib/openai.ts");
} else {
    console.log("OPENAI_API_KEY is present:", apiKey.substring(0, 5) + "...");
}

const openai = new OpenAI({
    apiKey: apiKey,
})

export async function generateJSON<T>(prompt: string, systemMessage: string = "You are a helpful assistant."): Promise<T> {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: systemMessage + " Respond ONLY with valid JSON."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.7,
        })

        const content = completion.choices[0]?.message?.content || '{}'

        // Extract JSON if wrapped in markdown code blocks
        const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/) || content.match(/```\n([\s\S]*?)\n```/)
        const jsonString = jsonMatch ? jsonMatch[1] : content

        return JSON.parse(jsonString) as T
    } catch (error) {
        console.error('OpenAI generation error:', error)
        throw error
    }
}

export default openai
