# Photo Frame App - Next.js Migration

Cloudflare Workers에서 Next.js 14+ App Router로 마이그레이션한 사진 프레임 편집 애플리케이션입니다.

## 기능

- 📸 **사진 편집기**: Fabric.js 기반 캔버스 편집
- 🎨 **8가지 제품 템플릿**: 4컷, 3컷, 2컷, 증명사진, 폴라로이드 등
- 🎭 **편집 도구**: 좌우반전, 흑백모드, 45도 회전, 드래그/리사이즈
- 🎨 **프레임 색상**: 8가지 색상 선택
- 🌗 **다크모드**: 라이트/다크 테마 토글
- 🌍 **다국어**: 한국어, 영어, 일본어 지원
- 👨‍💼 **관리자 대시보드**: 주문 관리, 상태 변경, 필터링, 검색
- ☁️ **클라우드 스토리지**: Cloudflare R2
- 🗄️ **데이터베이스**: PostgreSQL (Vercel Postgres)

## 기술 스택

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Canvas**: Fabric.js
- **Storage**: Cloudflare R2 (S3-compatible)
- **Database**: PostgreSQL (Vercel Postgres)
- **Auth**: Iron Session (cookie-based)
- **Deployment**: Vercel

## 프로젝트 구조

```
photo-frame-app/
├── src/
│   ├── app/                    # Next.js App Router pages & API routes
│   ├── components/             # React components
│   ├── lib/                    # Core libraries (DB, storage, auth, canvas)
│   ├── types/                  # TypeScript type definitions
│   └── constants/              # Constants (products, translations, colors)
├── public/                     # Static assets
└── README.md
```

## 시작하기

### 1. 환경 변수 설정

`.env.example`을 복사해서 `.env.local` 파일을 생성하세요:

```bash
cp .env.example .env.local
```

다음 환경 변수를 설정하세요:

#### PostgreSQL (Vercel Postgres)

1. [Vercel Dashboard](https://vercel.com/dashboard)에서 프로젝트 생성
2. Storage > Postgres 클릭
3. 데이터베이스 생성 후 `.env.local`에 연결 정보 복사

```env
POSTGRES_URL=
POSTGRES_PRISMA_URL=
POSTGRES_URL_NON_POOLING=
```

#### Cloudflare R2

1. [Cloudflare Dashboard](https://dash.cloudflare.com) > R2로 이동
2. 버킷 생성
3. "Manage R2 API Tokens" 클릭 > API 토큰 생성

```env
R2_ENDPOINT=https://<account_id>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=<your_access_key>
R2_SECRET_ACCESS_KEY=<your_secret_key>
R2_BUCKET_NAME=<your_bucket_name>
```

#### 인증

```env
# Session secret 생성 (터미널에서 실행)
openssl rand -base64 32

SESSION_SECRET=<generated_secret>
ADMIN_PASSWORD=<your_admin_password>
```

### 2. 데이터베이스 스키마 실행

PostgreSQL 데이터베이스에 스키마를 적용하세요:

```bash
# Vercel Postgres CLI를 사용하는 경우
psql $POSTGRES_URL < src/lib/db/schema.sql

# 또는 Vercel Dashboard의 SQL 에디터에서 직접 실행
```

### 3. 패키지 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어보세요.

## 배포

### Vercel 배포

1. GitHub에 코드 푸시
2. [Vercel Dashboard](https://vercel.com/dashboard)에서 Import Project
3. 환경 변수 설정
4. Deploy 클릭

```bash
# 또는 Vercel CLI 사용
npm i -g vercel
vercel
```

### 환경 변수 설정 (Vercel)

Vercel Dashboard > Settings > Environment Variables에서 모든 환경 변수 추가:

- `POSTGRES_URL`
- `R2_ENDPOINT`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_BUCKET_NAME`
- `SESSION_SECRET`
- `ADMIN_PASSWORD`
- `NEXT_PUBLIC_APP_URL`

## 주요 파일

### 인프라

- [src/lib/db/queries.ts](src/lib/db/queries.ts) - 데이터베이스 쿼리
- [src/lib/storage/r2.ts](src/lib/storage/r2.ts) - R2 스토리지 클라이언트
- [src/lib/auth/session.ts](src/lib/auth/session.ts) - 인증 세션 관리
- [src/lib/canvas/exportCanvas.ts](src/lib/canvas/exportCanvas.ts) - 캔버스 내보내기

### 상수 & 타입

- [src/constants/products.ts](src/constants/products.ts) - 제품 템플릿 정의
- [src/constants/translations.ts](src/constants/translations.ts) - 다국어 번역
- [src/types/product.ts](src/types/product.ts) - Product 타입
- [src/types/order.ts](src/types/order.ts) - Order 타입

## 개발 가이드

### 새로운 제품 추가

`src/constants/products.ts`에 새 제품 정의 추가:

```typescript
export const PRODUCTS: ProductMap = {
  // ... 기존 제품들
  new_product: {
    name: '새 제품',
    name_en: 'New Product',
    name_ja: '新製品',
    image: 'https://example.com/image.png',
    width: 200,
    height: 300,
    defaultColor: '#000000',
    type: 'repeat',
    slotConfig: {
      count: 2,
      width: 150,
      height: 120,
      direction: 'col',
      manualGap: 10,
      isCentered: true,
    },
  },
};
```

### 새로운 언어 추가

`src/constants/translations.ts`에 번역 추가:

```typescript
export const TRANSLATIONS: Record<Language, Translation> = {
  // ... 기존 언어들
  zh: {
    orderInfo: '订单信息',
    // ... 모든 키 번역
  },
};
```

## 문제 해결

### Fabric.js SSR 오류

Fabric.js는 DOM이 필요하므로 클라이언트 컴포넌트에서만 사용:

```typescript
'use client';
import { fabric } from 'fabric';
```

### 이미지 업로드 크기 제한

`next.config.js`에서 크기 제한 조정:

```javascript
api: {
  bodyParser: {
    sizeLimit: '10mb',
  },
}
```

## 라이선스

MIT

## 문의

- 이슈: [GitHub Issues](https://github.com/your-repo/issues)
- 이메일: your-email@example.com
