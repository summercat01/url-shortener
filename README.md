# 🔗 URL Shortener

Redis를 활용한 URL 단축 서비스입니다. Next.js와 Redis를 사용하여 빠르고 효율적인 URL 단축 기능을 제공합니다.

## ✨ 주요 기능

- **URL 단축**: 긴 URL을 짧은 코드로 변환
- **자동 리다이렉트**: 짧은 URL 클릭 시 원본 URL로 자동 이동
- **통계 추적**: 각 단축 URL의 클릭 수와 생성 시간 추적
- **빠른 성능**: Redis를 활용한 고속 데이터 처리

## 🛠️ 기술 스택

- **프레임워크**: Next.js 16 (App Router)
- **언어**: TypeScript
- **데이터베이스**: Redis
- **스타일링**: Tailwind CSS
- **ID 생성**: nanoid

## 📋 필수 요구사항

- Node.js 18 이상
- Redis 서버 (로컬 또는 원격)

## 🚀 시작하기

### 1. 저장소 클론

```bash
git clone https://github.com/summercat01/url-shortener.git
cd url-shortener
```

### 2. 의존성 설치

```bash
npm install
```

### 3. Redis 설정

#### Docker를 사용하는 경우:

```bash
docker run -d -p 6379:6379 --name redis-practice redis
```

#### 로컬 Redis가 있는 경우:

기본적으로 `redis://localhost:6379`에 연결됩니다.

#### 원격 Redis를 사용하는 경우:

`.env.local` 파일을 생성하고 Redis URL을 설정하세요:

```env
REDIS_URL=redis://your-redis-host:6379
```

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 📁 프로젝트 구조

```
url-shortener/
├── app/
│   ├── [shortCode]/          # 동적 라우팅 - 리다이렉트 페이지
│   │   └── page.tsx
│   ├── api/
│   │   ├── shorten/          # URL 단축 API
│   │   │   └── route.ts
│   │   └── stats/            # 통계 조회 API
│   │       └── [shortCode]/
│   │           └── route.ts
│   ├── page.tsx              # 메인 페이지
│   ├── layout.tsx
│   └── globals.css
├── lib/
│   └── redis.ts              # Redis 클라이언트 설정
└── package.json
```

## 🔌 API 엔드포인트

### POST `/api/shorten`

URL을 단축합니다.

**요청:**
```json
{
  "url": "https://example.com/very-long-url"
}
```

**응답:**
```json
{
  "shortCode": "abc123",
  "shortUrl": "http://localhost:3000/abc123",
  "originalUrl": "https://example.com/very-long-url"
}
```

### GET `/api/stats/[shortCode]`

단축 URL의 통계를 조회합니다.

**응답:**
```json
{
  "shortCode": "abc123",
  "originalUrl": "https://example.com/very-long-url",
  "clicks": 5,
  "createdAt": "2025-12-02T09:17:07.000Z"
}
```

## 💡 사용 방법

1. 메인 페이지에서 단축하고 싶은 URL을 입력합니다.
2. "단축하기" 버튼을 클릭합니다.
3. 생성된 짧은 URL을 복사하여 사용합니다.
4. 짧은 URL을 클릭하면 원본 URL로 자동 리다이렉트됩니다.
5. "통계 보기" 버튼으로 클릭 수와 생성 시간을 확인할 수 있습니다.

## 🏗️ 빌드

프로덕션 빌드:

```bash
npm run build
npm start
```

## 📝 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.

## 🤝 기여

이슈와 Pull Request를 환영합니다!
