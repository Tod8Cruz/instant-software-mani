import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getIronSession } from 'iron-session';
import { SessionData } from './lib/auth/session';

export async function middleware(request: NextRequest) {
  // Only protect /admin routes (except /admin/login)
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Allow access to login page
    if (request.nextUrl.pathname === '/admin/login') {
      return NextResponse.next();
    }

    // Check session
    try {
      const response = NextResponse.next();
      const session = await getIronSession<SessionData>(
        request,
        response,
        {
          password: process.env.SESSION_SECRET!,
          cookieName: 'admin_session',
        }
      );

      // If not authenticated, redirect to login
      if (!session.isAdmin) {
        return NextResponse.redirect(new URL('/admin/login', request.url));
      }

      return response;
    } catch (error) {
      console.error('Middleware error:', error);
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
