import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '')

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const stream = searchParams.get('stream') || 'Computer Science'

        // Generate topics using Gemini AI
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' })

        const prompt = `Generate a list of exactly 10 important topics for ${stream} engineering students to learn and practice.
Return ONLY a JSON array of topic names, nothing else. Format: ["Topic 1", "Topic 2", ...]
Topics should be relevant, specific, and cover core areas of ${stream}.`

        const result = await model.generateContent(prompt)
        const response = await result.response
        const text = response.text()

        // Parse the JSON response
        const jsonMatch = text.match(/\[[\s\S]*\]/)
        if (jsonMatch) {
            const topics = JSON.parse(jsonMatch[0])
            return NextResponse.json({ topics })
        }

        // If AI generation fails, return empty to trigger fallback
        return NextResponse.json({ topics: [] })
    } catch (error) {
        console.error('Error generating topics:', error)
        return NextResponse.json({ topics: [] })
    }
}
