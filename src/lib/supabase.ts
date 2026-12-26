import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export type AttendanceStatus = 'hadir' | 'tidak_hadir'

export interface WishRow {
  id: string
  name: string
  attendance: AttendanceStatus
  message: string
  is_approved: boolean
  created_at: string
}

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || ''
const supabasePublicKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ||
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)?.trim() ||
  ''

export const isSupabaseConfigured: boolean = Boolean(
  supabaseUrl &&
    supabasePublicKey &&
    !supabaseUrl.includes('your-project-id') &&
    !supabasePublicKey.includes('your-anon-public-key') &&
    !supabasePublicKey.includes('your-publishable-key'),
)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublicKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null
