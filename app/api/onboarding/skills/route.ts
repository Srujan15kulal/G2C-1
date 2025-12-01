import { NextResponse } from 'next/server'
import { generateJSON } from '@/lib/gemini'

export async function POST(req: Request) {
    try {
        const { stream, companies } = await req.json()

        if (!stream || !companies || companies.length === 0) {
            return NextResponse.json({ message: 'Stream and companies are required' }, { status: 400 })
        }

        const companyNames = companies.join(', ')
        const prompt = `Generate a list of technical skills required to work at these companies: ${companyNames}, for a student in ${stream}.
    
    Format the response as a JSON array of objects with these fields:
    - id: string (unique, lowercase, hyphenated)
    - name: string (Skill Name)
    - category: string (One of: "Programming", "Hardware", "Communication", "AI/ML", "Infrastructure", "Database", "Tools", "Automotive", "Energy", "Signal Processing")
    - level: string (One of: "Beginner", "Intermediate", "Advanced")
    
    Generate at least 12 skills.
    `

        try {
            const skills = await generateJSON(prompt, "You are a technical career counselor.")
            return NextResponse.json({ skills })
        } catch (openaiError) {
            console.error('OpenAI generation failed, using fallback:', openaiError)
            const { FALLBACK_SKILLS } = await import('@/lib/mock-data')

            // Get skills for the specific stream, or default to Computer Science
            const streamSkills = FALLBACK_SKILLS[stream] || FALLBACK_SKILLS['Computer Science']

            return NextResponse.json({ skills: streamSkills })
        }
    } catch (error) {
        console.error('Skills generation error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}
