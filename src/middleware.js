import { NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET)

export async function middleware(request) {
  const { pathname } = request.nextUrl

  // Protect /admin routes
  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get('token')?.value

    if (!token) {
      console.log('🔒 [Middleware] No token, redirecting to /login')
      return NextResponse.redirect(new URL('/login', request.url))
    }

    try {
      const { payload } = await jwtVerify(token, JWT_SECRET)

      console.log('🔍 [Middleware] Token decoded, role:', payload.role)

      if (payload.role !== 'admin') {
        console.log('❌ [Middleware] Not admin, redirecting to /')
        return NextResponse.redirect(new URL('/', request.url))
      }

      console.log('✅ [Middleware] Admin verified, allowing access')
    } catch (err) {
      console.log('❌ [Middleware] Token invalid:', err.message)
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}