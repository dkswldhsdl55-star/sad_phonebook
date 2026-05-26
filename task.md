# Task: 전화번호 관리 시스템 구현

## Phase 1. 프로젝트 초기화

- [ ] 1.1 Next.js 프로젝트 생성 (`create-next-app`)
- [ ] 1.2 필요 패키지 설치 (`@supabase/supabase-js`)
- [ ] 1.3 `.env.local` 파일 생성 및 Supabase 환경변수 설정
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] 1.4 Supabase 클라이언트 모듈 작성 (`lib/supabase.ts`)

---

## Phase 2. Supabase 설정

- [ ] 2.1 Supabase 프로젝트 생성
- [ ] 2.2 `phonebook` 테이블 생성

  ```sql
  create table phonebook (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null,
    created_at timestamptz default now()
  );
  ```

- [ ] 2.3 RLS(Row Level Security) 정책 설정 — 인증 없이 전체 읽기/쓰기/삭제 허용

---

## Phase 3. API Routes 구현

- [ ] 3.1 `GET /api/phonebook` — 전체 목록 조회
- [ ] 3.2 `POST /api/phonebook` — 새 항목 등록 (name, phone 검증 포함)
- [ ] 3.3 `DELETE /api/phonebook/[id]` — 항목 삭제

---

## Phase 4. 프론트엔드 구현

- [ ] 4.1 메인 페이지 레이아웃 작성 (`app/page.tsx`)
- [ ] 4.2 입력 폼 컴포넌트 구현
  - 이름 입력 필드
  - 전화번호 입력 필드 (숫자·하이픈만 허용)
  - 등록 버튼
- [ ] 4.3 전화번호 목록 컴포넌트 구현
  - 이름 / 전화번호 / 등록일시 / 삭제 버튼 표시
- [ ] 4.4 등록 후 목록 자동 갱신 처리
- [ ] 4.5 삭제 후 목록 자동 갱신 처리
- [ ] 4.6 기본 반응형 스타일 적용 (Tailwind CSS)

---

## Phase 5. 배포

- [ ] 5.1 GitHub 저장소 생성 및 코드 푸시
- [ ] 5.2 Vercel 프로젝트 연결
- [ ] 5.3 Vercel 환경변수 설정 (Supabase URL, ANON KEY)
- [ ] 5.4 배포 확인 및 동작 테스트

---

## 완료 기준

- 브라우저에서 전화번호 등록 → 목록에 즉시 반영
- 삭제 버튼 클릭 → 목록에서 즉시 제거
- 모바일/데스크톱 레이아웃 정상 동작
- Vercel 배포 URL로 접근 가능
