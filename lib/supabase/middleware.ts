// lib/supabase/middleware.ts
// Called by the root middleware.ts to refresh the user session on every request.

import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'


export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
       setAll(
  cookiesToSet: Array<{
    name: string
    value: string
    options?: any
  }>
) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )
console.log('===== COOKIES =====')
console.log(request.cookies.getAll())
console.log('===================')
  // Refresh session — do not remove this call.
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  console.log('====================')
  console.log('PATH:', request.nextUrl.pathname)
  console.log('USER:', user?.email)
  console.log('ERROR:', error)
  console.log('====================')

  // ─── Route Protection Rules ───────────────────────────────────────────────
  const { pathname } = request.nextUrl

  const protectedPaths = ['/dashboard', '/proposals', '/settings']
  const authPaths = ['/login', '/signup']

  const isProtected = protectedPaths.some((path) =>
    pathname.startsWith(path)
  )
  const isAuthPage = authPaths.some((path) => pathname.startsWith(path))

  // No session + trying to access protected route → redirect to login
  if (!user && isProtected) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = '/login'
    redirectUrl.searchParams.set('redirectedFrom', pathname)
    return NextResponse.redirect(redirectUrl)
  }

  // Has session + trying to access auth pages → redirect to dashboard
  if (user && isAuthPage) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.pathname = '/dashboard'
    return NextResponse.redirect(redirectUrl)
  }

  return supabaseResponse
}
