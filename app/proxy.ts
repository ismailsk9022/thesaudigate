import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const authToken = request.cookies.get('auth-token')

  // Add paths that should be protected
  const protectedPaths = ['/dashboard', '/profile']

  const path = request.nextUrl.pathname

  if (protectedPaths.some(prefix => path.startsWith(prefix))) {
    if (!authToken) {
      return NextResponse.redirect(new URL('/sign-in', request.url))
    }
  }

  return NextResponse.next()
}

// See https://nextjs.org/docs/app/building-your-application/routing/middleware#matcher
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*'
  ]
}