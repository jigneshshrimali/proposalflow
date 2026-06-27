// app/auth/callback/route.ts
// Supabase calls this URL after email confirmation or OAuth flows.
// Required even if you only use email/password — Supabase uses it internally.

import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/dashboard'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // If something went wrong, send them to login with an error param
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`)
}
