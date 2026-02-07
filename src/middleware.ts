import NextAuth from 'next-auth';
import { authConfig } from '@/lib/auth/auth.config';
import { NextResponse } from 'next/server';

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth;

  // /admin/* routes: require login (admin check done server-side)
  if (pathname.startsWith('/admin')) {
    if (pathname === '/admin/login') {
      if (session?.user) {
        return NextResponse.redirect(new URL('/admin', req.url));
      }
      return NextResponse.next();
    }

    if (!session?.user) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    return NextResponse.next();
  }

  // /mypage: require login
  if (pathname.startsWith('/mypage')) {
    if (!session?.user) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
    return NextResponse.next();
  }

  // /api/upload: require login
  if (pathname === '/api/upload') {
    if (!session?.user) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.next();
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/admin/:path*', '/mypage/:path*', '/api/upload'],
};
