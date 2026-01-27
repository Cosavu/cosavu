import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://znqafrkcyowxiyedvhhn.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpucWFmcmtjeW93eGl5ZWR2aGhuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg2NjE4MjUsImV4cCI6MjA4NDIzNzgyNX0.t8TGRQvx3_6eWvfYgzV59Gmi_DsgsfFMjvVQwDt2ogc'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function addToWaitlist(data: { email: string; name?: string; company?: string; type: string }) {
    const { error } = await supabase.from('waitlist').insert([
        {
            email: data.email,
            full_name: data.name,
            company: data.company,
            type: data.type,
            created_at: new Date().toISOString()
        }
    ])

    return { error }
}
