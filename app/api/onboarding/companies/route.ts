import { NextResponse } from 'next/server'
import { generateJSON } from '@/lib/gemini'

export async function POST(req: Request) {
    try {
        const { stream } = await req.json()

        if (!stream) {
            return NextResponse.json({ message: 'Stream is required' }, { status: 400 })
        }

        const prompt = `Generate a list of 8 top companies for a student in the "${stream}" engineering stream.
    Include a mix of core engineering and technology companies relevant to this field.
    
    Format the response as a JSON array of objects with these fields:
    - id: string (unique, lowercase, hyphenated, e.g., "texas-instruments")
    - name: string (Company Name)
    - logo: string (A single emoji representing the company or industry, e.g., "🏭", "💻")
    - description: string (Short 2-3 word description of what they do)
    - rating: number (A realistic rating between 4.0 and 5.0)
    `

        try {
            const companies = await generateJSON(prompt, "You are a career counselor expert in engineering industries.")
            return NextResponse.json({ companies })
        } catch (openaiError) {
            console.error('OpenAI generation failed, using fallback:', openaiError)
            const { FALLBACK_COMPANIES } = await import('@/lib/mock-data')

            // Get companies for the specific stream, or default to Computer Science
            const streamCompanies = FALLBACK_COMPANIES[stream] || FALLBACK_COMPANIES['Computer Science']

            return NextResponse.json({ companies: streamCompanies })
        }

    } catch (error: any) {
        console.error('Companies API error:', error)
        return NextResponse.json({
            message: 'Internal server error',
            details: error.message
        }, { status: 500 })
    }
}
