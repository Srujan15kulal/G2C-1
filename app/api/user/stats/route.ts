import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { supabase } from '@/lib/supabase'
import { authOptions } from '@/lib/auth'

// Default stats structure for new users
const DEFAULT_STATS = {
    mockTests: [],
    certificates: [],
    roadmapProgress: {
        year1: { completed: 0, total: 9 },
        year2: { completed: 0, total: 9 },
        year3: { completed: 0, total: 9 },
        year4: { completed: 0, total: 9 }
    },
    recentAchievements: []
}

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions as any)

        if (!session || !(session as any).user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
        }

        const { data: user, error } = await supabase
            .from('users')
            .select('stats')
            .eq('email', (session as any).user.email)
            .single()

        if (error || !user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 })
        }

        // Initialize stats if null or empty
        const stats = user.stats || DEFAULT_STATS

        return NextResponse.json({ stats })
    } catch (error) {
        console.error('Stats fetch error:', error)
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
        const { type, payload } = data // type: 'mocktest' | 'certificate' | 'roadmap'

        // Fetch current stats
        const { data: user, error: fetchError } = await supabase
            .from('users')
            .select('stats')
            .eq('email', (session as any).user.email)
            .single()

        if (fetchError || !user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 })
        }

        let currentStats = user.stats || DEFAULT_STATS

        // Update stats based on type
        if (type === 'mocktest') {
            // Add new mock test result
            const mockTest = {
                topic: payload.topic,
                score: payload.score,
                totalQuestions: payload.totalQuestions,
                correctAnswers: payload.correctAnswers,
                date: new Date().toISOString(),
                stream: payload.stream
            }
            currentStats.mockTests = [...(currentStats.mockTests || []), mockTest]

            // Add to recent achievements
            const achievement = {
                type: 'mocktest',
                description: `Completed ${payload.topic} Mock Test`,
                score: payload.score,
                date: new Date().toISOString()
            }
            currentStats.recentAchievements = [achievement, ...(currentStats.recentAchievements || [])].slice(0, 10) // Keep last 10
        } else if (type === 'certificate') {
            // Add new certificate
            const certificate = {
                title: payload.title,
                provider: payload.provider,
                category: payload.category || 'courses',
                fileName: payload.fileName,
                url: payload.url, // Store the Supabase Storage URL
                uploadedAt: new Date().toISOString()
            }
            currentStats.certificates = [...(currentStats.certificates || []), certificate]

            // Add to recent achievements
            const achievement = {
                type: 'certificate',
                description: `Uploaded ${payload.title} Certificate`,
                date: new Date().toISOString()
            }
            currentStats.recentAchievements = [achievement, ...(currentStats.recentAchievements || [])].slice(0, 10)
        } else if (type === 'roadmap') {
            // Update roadmap progress
            const { year, completed } = payload
            currentStats.roadmapProgress = {
                ...currentStats.roadmapProgress,
                [year]: {
                    completed: completed,
                    total: 9
                }
            }

            // Add to recent achievements
            const achievement = {
                type: 'roadmap',
                description: `Updated roadmap progress for ${year.replace('year', 'Year ')}`,
                date: new Date().toISOString()
            }
            currentStats.recentAchievements = [achievement, ...(currentStats.recentAchievements || [])].slice(0, 10)
        }

        // Save updated stats
        const { error: updateError } = await supabase
            .from('users')
            .update({
                stats: currentStats,
                updated_at: new Date().toISOString()
            })
            .eq('email', (session as any).user.email)

        if (updateError) {
            throw updateError
        }

        return NextResponse.json({ message: 'Stats updated successfully', stats: currentStats })
    } catch (error) {
        console.error('Stats update error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}
