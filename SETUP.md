# 설정 가이드

## 빠른 시작

### 1. 패키지 설치
```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일 생성:
```bash
cp .env.example .env.local
```

### 3. Neon 데이터베이스 설정

1. [Neon Console](https://console.neon.tech)에 접속
2. "New Project" 클릭
3. 프로젝트 이름 입력 후 생성
4. Connection String 복사 (예: `postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require`)
5. `.env.local`에 추가:
   ```env
   DATABASE_URL=postgresql://...
   ```

### 4. 데이터베이스 마이그레이션

```bash
npm run db:migrate
```

**성공 시 출력:**
```
🔄 Connecting to database...
📋 Running migration...
✅ Migration completed successfully!
✅ Table "results" created successfully
✅ Created 4 indexes
👋 Database connection closed
```

### 5. Cloudflare R2 설정

1. [Cloudflare Dashboard](https://dash.cloudflare.com) > R2
2. "Create bucket" 클릭
3. 버킷 이름 입력 후 생성
4. "Manage R2 API Tokens" 클릭
5. "Create API Token" > "Read & Write" 권한 선택
6. 생성된 정보를 `.env.local`에 추가:
   ```env
   R2_ENDPOINT=https://<account_id>.r2.cloudflarestorage.com
   R2_ACCESS_KEY_ID=<your_key>
   R2_SECRET_ACCESS_KEY=<your_secret>
   R2_BUCKET_NAME=<your_bucket_name>
   ```

### 6. 인증 설정

```bash
# Session secret 생성
openssl rand -base64 32
```

`.env.local`에 추가:
```env
SESSION_SECRET=<generated_secret>
ADMIN_PASSWORD=your_password
```

### 7. 개발 서버 실행

```bash
npm run dev
```

http://localhost:3000 에서 확인!

## 환경 변수 전체 예시

```env
# Database (Neon)
DATABASE_URL=postgresql://user:password@ep-cool-tree-123456.us-east-2.aws.neon.tech/neondb?sslmode=require

# Cloudflare R2
R2_ENDPOINT=https://abc123.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=1a2b3c4d5e6f7g8h9i0j
R2_SECRET_ACCESS_KEY=SecretKey123456789
R2_BUCKET_NAME=my-photo-bucket

# Auth
SESSION_SECRET=xyzABC123randomSecret456
ADMIN_PASSWORD=admin1234

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Vercel 배포

### 1. GitHub 연동
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/photo-frame-app.git
git push -u origin main
```

### 2. Vercel에서 Import
1. [Vercel Dashboard](https://vercel.com)
2. "Add New Project"
3. GitHub repository 선택
4. 환경 변수 모두 추가
5. Deploy

### 3. 배포 후 마이그레이션
```bash
# Vercel 환경 변수 가져오기
vercel env pull .env.local

# 마이그레이션 실행
npm run db:migrate
```

## 문제 해결

### 데이터베이스 연결 실패
```bash
# 연결 테스트
psql $DATABASE_URL -c "SELECT 1"
```

### 마이그레이션 에러
- `.env.local` 파일이 존재하는지 확인
- `DATABASE_URL`이 올바른지 확인
- Neon 대시보드에서 데이터베이스가 활성 상태인지 확인

### R2 업로드 실패
- R2 API 토큰 권한 확인 (Read & Write)
- 버킷 이름이 정확한지 확인
- Account ID가 endpoint에 포함되어 있는지 확인
