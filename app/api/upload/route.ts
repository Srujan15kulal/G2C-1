import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { createClient } from '@supabase/supabase-js'
import { authOptions } from '@/lib/auth'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
const supabase = createClient(supabaseUrl, supabaseKey)

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions as any)

        if (!session || !(session as any).user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
        }

        const formData = await req.formData()
        const file = formData.get('file') as File

        if (!file) {
            return NextResponse.json({ message: 'No file provided' }, { status: 400 })
        }

        // Generate unique filename
        const timestamp = Date.now()
        const userEmail = (session as any).user.email.replace(/[@.]/g, '_')
        const fileExt = file.name.split('.').pop()
        const fileName = `${userEmail}_${timestamp}.${fileExt}`

        // Convert file to ArrayBuffer for upload
        const arrayBuffer = await file.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)

        // Upload to Supabase Storage
        const { data, error } = await supabase.storage
            .from('certificates')
            .upload(fileName, buffer, {
                contentType: file.type,
                upsert: false
            })

        if (error) {
            console.error('Supabase upload error:', error)
            return NextResponse.json({ message: 'Upload failed', error: error.message }, { status: 500 })
        }

        // Get public URL
        const { data: urlData } = supabase.storage
            .from('certificates')
            .getPublicUrl(fileName)

        return NextResponse.json({
            success: true,
            fileName: fileName,
            url: urlData.publicUrl
        })
    } catch (error) {
        console.error('Upload error:', error)
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
    }
}
