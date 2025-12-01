import { NextResponse } from 'next/server'
import { hash } from 'bcryptjs'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json()

        if (!email || !password || !name) {
            return NextResponse.json(
                { message: 'Missing required fields' },
                { status: 400 }
            )
        }

        const { data: existingUser } = await supabase
            .from('users')
            .select('email')
            .eq('email', email)
            .single()

        if (existingUser) {
            return NextResponse.json(
                { message: 'User already exists' },
                { status: 409 }
            )
        }

        // Hash password
        const hashedPassword = await hash(password, 12)

        // Create user
        const { data: result, error } = await supabase
            .from('users')
            .insert({
                name,
                email,
                password: hashedPassword,
                updated_at: new Date().toISOString(),
                profile: {
                    college: '',
                    year: '',
                    tagline: '',
                    avatarUrl: ''
                },
                onboarding: {
                    completed: false,
                    interests: [],
                    stream: '',
                    careerPath: '',
                    companies: [],
                    companyType: ''
                },
                progress: {
                    roadmap: {},
                    certificates: [],
                    mockTests: []
                }
            })
            .select()
            .single()

        if (error) {
            throw error
        }

        return NextResponse.json(
            { message: 'User created successfully', userId: result.id },
            { status: 201 }
        )
    } catch (error) {
        console.error('Registration error:', error)
        return NextResponse.json(
            { message: 'Internal server error' },
            { status: 500 }
        )
    }
}
