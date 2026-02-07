import { NextRequest, NextResponse } from 'next/server';
import { createAdminSession, verifyAdminPassword } from '@/lib/auth/session';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const password = formData.get('password') as string;

    if (!password) {
      return NextResponse.json(
        { ok: false, error: '비밀번호를 입력해주세요.' },
        { status: 400 }
      );
    }

    // Verify password
    if (!verifyAdminPassword(password)) {
      return NextResponse.json(
        { ok: false, error: '비밀번호가 일치하지 않습니다.' },
        { status: 401 }
      );
    }

    // Create session
    await createAdminSession();

    // Redirect to admin dashboard
    return NextResponse.redirect(new URL('/admin', request.url));
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { ok: false, error: '로그인 실패' },
      { status: 500 }
    );
  }
}
