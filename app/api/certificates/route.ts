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

        // Get user's uploaded certificates
        let certificates = user.progress?.certificates || []

        return NextResponse.json({ certificates })
    } catch (error) {
        console.error('Certificates fetch error:', error)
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
        const currentCertificates = currentProgress.certificates || []

        // Add ID to new certificate if not present
        const certificate = {
            ...data,
            id: data.id || crypto.randomUUID(),
            createdAt: new Date()
        }

        const newCertificates = [...currentCertificates, certificate]
        const newProgress = { ...currentProgress, certificates: newCertificates }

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

        return NextResponse.json({ message: 'Certificate added successfully', certificate })
    } catch (error) {
        console.error('Certificate add error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}
