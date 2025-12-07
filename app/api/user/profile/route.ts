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
            .select('name, profile')
            .eq('email', (session as any).user.email)
            .single()

        if (error || !user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 })
        }

        return NextResponse.json({
            profile: user.profile,
            name: user.name // Return signup name
        })
    } catch (error) {
        console.error('Profile fetch error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}

export async function PUT(req: Request) {
    try {
        const session = await getServerSession(authOptions as any)

        if (!session || !(session as any).user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
        }

        const data = await req.json()

        const { error } = await supabase
            .from('users')
            .update({
                profile: data,
                updated_at: new Date().toISOString()
            })
            .eq('email', (session as any).user.email)

        if (error) {
            throw error
        }

        return NextResponse.json({ message: 'Profile updated successfully' })
    } catch (error) {
        console.error('Profile update error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}
