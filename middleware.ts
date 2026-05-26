import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  const token = request.cookies.get('token')?.value
  
  
  const allowedOrigins = [
    'https://medical-app-usermsc-python.onrender.com',
    'https://medical-app-front-end-eta.vercel.app',
    'https://medical-app-core-python-msc.onrender.com',
    'https://medical-app-exams.onrender.com',
    "https://medical-app-payments-usa.onrender.com"
  ]
  
  
  const origin = request.headers.get('origin')
  
  
  if (origin && !allowedOrigins.includes(origin)) {
    return new NextResponse(null, {
      status: 403,
      statusText: 'Forbidden - Origin not allowed',
      headers: {
        'Content-Type': 'application/json',
      }
    })
  }

  
  const response = NextResponse.next()
  
  if (origin && allowedOrigins.includes(origin)) {
    response.headers.set('Access-Control-Allow-Origin', origin)
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    response.headers.set('Access-Control-Allow-Credentials', 'true')
  }

  
  const protectedRoutes = [
    '/infirmary',
    '/doctors',
    '/admin',
    '/patient'
  ]
  
  if (protectedRoutes.includes(path) && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return response
}

export const config = {
  matcher: [
    '/infirmary',
    '/doctors',
    '/admin',
    '/patient',
    '/api/:path*' 
  ]
}