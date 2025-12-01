import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { supabase } from '@/lib/supabase'
import { authOptions } from '@/lib/auth'

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions as any)

        if (!session || !(session as any).user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
        }

        const { data: user, error } = await supabase
            .from('users')
            .select('progress, onboarding')
            .eq('email', (session as any).user.email)
            .single()

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 })
        }

        let roadmap = user.progress?.roadmap || {}

        // If roadmap is empty, generate it using OpenAI
        if (Object.keys(roadmap).length === 0 && user.onboarding?.stream) {
            const { generateJSON } = await import('@/lib/gemini')
            const stream = user.onboarding.stream
            const companies = user.onboarding.companies || []

            const prompt = `Generate a 4-year engineering roadmap for a student in ${stream} aiming for companies like ${companies.join(', ')}.
            
            Format as a JSON object where keys are "Year 1", "Year 2", "Year 3", "Year 4".
            Each value should be an object containing:
            - "focus": string (Main focus area)
            - "skills": string[] (List of skills to learn)
            - "projects": string[] (List of project ideas)
            `

            try {
                roadmap = await generateJSON(prompt, "You are an academic career planner.")
            } catch (err) {
                console.error("Failed to generate roadmap, using fallback:", err)
                const { FALLBACK_ROADMAP } = await import('@/lib/mock-data')

                // Get roadmap for the specific stream, or default to Computer Science
                roadmap = FALLBACK_ROADMAP[stream] || FALLBACK_ROADMAP['Computer Science']
            }

            // Save generated roadmap (or fallback)
            const currentProgress = user.progress || {}
            const newProgress = { ...currentProgress, roadmap }

            await supabase
                .from('users')
                .update({ progress: newProgress })
                .eq('email', (session as any).user.email)
        }

        return NextResponse.json({ roadmap })
    } catch (error) {
        console.error('Roadmap fetch error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions as any)

        if (!session || !(session as any).user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
        }

        const data = await req.json()
        const { data: user, error: fetchError } = await supabase
            .from('users')
            .select('progress')
            .eq('email', (session as any).user.email)
            .single()

        if (fetchError || !user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 })
        }

        const currentProgress = user.progress || {}
        const newProgress = { ...currentProgress, roadmap: data }

        const { error: updateError } = await supabase
            .from('users')
            .update({
                progress: newProgress,
                updated_at: new Date().toISOString()
            })
            .eq('email', (session as any).user.email)

        if (updateError) {
            throw updateError
        }

        return NextResponse.json({ message: 'Roadmap progress updated successfully' })
    } catch (error) {
        console.error('Roadmap update error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}
