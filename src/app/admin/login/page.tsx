export default function AdminLoginPage() {
  return (
    <html lang="ko">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width" />
        <title>Admin Login</title>
      </head>
      <body style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', margin: 0, fontFamily: 'sans-serif', background: '#f4f4f4' }}>
        <form method="POST" action="/api/auth/login" style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', width: '300px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h3 style={{ margin: 0 }}>관리자 로그인</h3>
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            required
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <button type="submit" style={{ width: '100%', padding: '10px', background: '#000', color: '#fff', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
            로그인
          </button>
        </form>
      </body>
    </html>
  );
}
