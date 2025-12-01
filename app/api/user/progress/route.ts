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
            .select('onboarding')
            .eq('email', (session as any).user.email)
            .single()

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 })
        }

        return NextResponse.json({ onboarding: user.onboarding })
    } catch (error) {
        console.error('Progress fetch error:', error)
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
            .select('onboarding')
            .eq('email', (session as any).user.email)
            .single()

        if (fetchError || !user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 })
        }

        const currentOnboarding = user.onboarding || {}
        const newOnboarding = { ...currentOnboarding, ...data }

        const { error: updateError } = await supabase
            .from('users')
            .update({
                onboarding: newOnboarding,
                updated_at: new Date().toISOString()
            })
            .eq('email', (session as any).user.email)

        if (updateError) {
            throw updateError
        }

        return NextResponse.json({ message: 'Progress updated successfully' })
    } catch (error) {
        console.error('Progress update error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}
