# Node.js API Server (pnpm Monorepo)

Express 5 + TypeScript + PostgreSQL 기반의 REST API 서버 프로젝트입니다.  
pnpm 워크스페이스 모노레포 구조로 API 서버, DB 스키마, API 스펙, 클라이언트 라이브러리를 분리 관리합니다.

---

## 기술 스택

| 영역 | 기술 |
|---|---|
| 런타임 | Node.js 24 |
| 언어 | TypeScript 5.9 |
| 웹 프레임워크 | Express 5 |
| 데이터베이스 | PostgreSQL + Drizzle ORM |
| 유효성 검사 | Zod v4, drizzle-zod |
| API 스펙 | OpenAPI 3.1 (Orval 코드젠) |
| 빌드 | esbuild (CJS 번들) |
| 패키지 매니저 | pnpm 워크스페이스 |

---

## 프로젝트 구조

```
.
├── artifacts/
│   └── api-server/          # Express API 서버 (포트 5000)
│       └── src/
│           ├── app.ts        # Express 앱 설정
│           ├── index.ts      # 서버 엔트리포인트
│           ├── lib/          # logger 등 공통 유틸
│           ├── middlewares/  # 커스텀 미들웨어
│           └── routes/       # API 라우터
├── lib/
│   ├── api-spec/             # OpenAPI 스펙 (openapi.yaml) + Orval 설정
│   ├── api-client-react/     # 자동 생성된 React Query 훅
│   ├── api-zod/              # 자동 생성된 Zod 스키마
│   └── db/                   # Drizzle ORM 스키마 & 마이그레이션 설정
├── scripts/                  # 유틸리티 스크립트
├── pnpm-workspace.yaml       # 워크스페이스 설정 및 카탈로그
├── tsconfig.base.json        # 공통 TypeScript 설정
└── tsconfig.json             # 루트 솔루션 파일 (lib 전용)
```

---

## 시작하기

### 필수 조건

- Node.js 24+
- pnpm 9+
- PostgreSQL 인스턴스

### 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하세요:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
SESSION_SECRET=your-secret-key-here
```

### 설치

```bash
pnpm install
```

### DB 스키마 반영 (개발용)

```bash
pnpm --filter @workspace/db run push
```

### API 코드 자동 생성

OpenAPI 스펙(`lib/api-spec/openapi.yaml`)을 수정한 후 실행:

```bash
pnpm --filter @workspace/api-spec run codegen
```

React Query 훅과 Zod 스키마가 자동 생성됩니다.

### 개발 서버 실행

```bash
pnpm --filter @workspace/api-server run dev
```

서버가 `http://localhost:5000`에서 실행됩니다.

### 타입 검사

```bash
pnpm run typecheck
```

### 빌드

```bash
pnpm run build
```

---

## API 엔드포인트

| 메서드 | 경로 | 설명 |
|---|---|---|
| GET | `/api/healthz` | 서버 상태 확인 |

> 전체 API 스펙은 `lib/api-spec/openapi.yaml`을 참고하세요.

---

## 새 API 라우트 추가하기

1. `lib/api-spec/openapi.yaml`에 엔드포인트 정의
2. `pnpm --filter @workspace/api-spec run codegen` 실행
3. `lib/db/src/schema/`에 Drizzle 테이블 정의
4. `pnpm --filter @workspace/db run push`로 DB 반영
5. `artifacts/api-server/src/routes/`에 라우터 파일 추가
6. `artifacts/api-server/src/routes/index.ts`에 라우터 등록

---

## 로깅

서버 코드에서 `console.log` 대신 아래를 사용하세요:

- **라우트 핸들러 내부**: `req.log.info(...)` — pino-http 요청 로거
- **그 외 위치**: `import { logger } from "./lib/logger"` 후 `logger.info(...)`

---

## 라이선스

MIT
