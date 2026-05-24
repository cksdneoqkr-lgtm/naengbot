# Node.js API Server (pnpm Monorepo)

Express 5 + TypeScript + PostgreSQL 기반의 REST API 서버 모노레포입니다.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — API 서버 실행 (포트 5000)
- `pnpm run typecheck` — 전체 타입 검사
- `pnpm run build` — 타입 검사 + 전체 빌드
- `pnpm --filter @workspace/api-spec run codegen` — OpenAPI 스펙으로부터 React Query 훅 및 Zod 스키마 재생성
- `pnpm --filter @workspace/db run push` — DB 스키마 반영 (개발 전용)
- 필수 환경변수: `DATABASE_URL` — PostgreSQL 연결 문자열, `SESSION_SECRET` — 세션 시크릿

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- API 서버 소스: `artifacts/api-server/src/`
- 라우터: `artifacts/api-server/src/routes/`
- DB 스키마: `lib/db/src/schema/index.ts` (소스 오브 트루스)
- OpenAPI 스펙: `lib/api-spec/openapi.yaml` (소스 오브 트루스)
- 자동생성 React Query 훅: `lib/api-client-react/src/generated/`
- 자동생성 Zod 스키마: `lib/api-zod/src/generated/`

## Architecture decisions

- OpenAPI 우선 설계: 스펙을 먼저 작성하고 훅·스키마를 코드젠으로 생성
- 로깅은 `console.log` 대신 pino 사용 (라우트 핸들러: `req.log`, 나머지: `logger`)
- 모노레포에서 `lib/*`은 복합(composite) TS 패키지, `artifacts/*`은 리프 패키지
- Drizzle 테이블, insertSchema, 타입을 같은 파일에 정의

## Product

Express 기반 REST API 서버. `/api/healthz` 헬스체크 엔드포인트 제공.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `pnpm run dev`를 루트에서 실행하지 말 것 — 개별 워크스페이스 필터로 실행할 것
- OpenAPI 스펙 수정 후 반드시 codegen 재실행
- `lib/*` 타입 변경 후 `pnpm run typecheck:libs` 먼저 실행
- `.env` 파일은 절대 커밋하지 말 것

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
