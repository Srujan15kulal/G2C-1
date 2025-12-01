import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { supabase } from '@/lib/supabase'
import { authOptions } from '@/lib/auth'
import { generateJSON } from '@/lib/gemini'

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions as any)

        if (!session || !(session as any).user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
        }

        const { data: user, error } = await supabase
            .from('users')
            .select('onboarding')
            .eq('email', (session as any).user.email)
            .single()

        if (!user || !user.onboarding?.stream) {
            return NextResponse.json({ message: 'User stream not found' }, { status: 404 })
        }

        const stream = user.onboarding.stream

        // Generate certificate recommendations based on stream
        const prompt = `Generate a list of 8 essential professional certifications recommended for a student in ${stream} engineering.
        Include real, verifiable certification names that are industry-recognized.
        
        Format as a JSON array of objects with:
        - "id": string (unique identifier)
        - "title": string (Full certification name)
        - "provider": string (Organization offering the cert, e.g., AWS, Google, Cisco, CompTIA)
        - "category": string (one of: cloud, programming, networking, ai-ml, data-science, hardware, support, administration, core)
        - "difficulty": string (Beginner, Intermediate, or Advanced)
        - "duration": string (typical completion time, e.g., "3-4 weeks", "6 months")
        - "cost": string (e.g., "Free", "$100", "$200-$300")
        - "description": string (Brief one-sentence description of what the certification covers)
        - "url": string (Official URL to the certification)
        - "priority": string (High, Medium, or Low - based on relevance to ${stream})
        `

        try {
            const recommendations = await generateJSON(prompt, "You are a professional certification advisor with expertise in engineering career development.")
            return NextResponse.json({ recommendations })
        } catch (err) {
            console.error("Failed to generate certificate recommendations:", err)

            // Fallback to mock data
            const { FALLBACK_CERTIFICATES } = await import('@/lib/mock-data')
            return NextResponse.json({ recommendations: FALLBACK_CERTIFICATES })
        }

    } catch (error) {
        console.error('Certificate recommendations error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}
