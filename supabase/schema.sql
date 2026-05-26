-- phonebook 테이블 생성
create table if not exists phonebook (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  created_at timestamptz default now()
);

-- RLS 활성화
alter table phonebook enable row level security;

-- 인증 없이 전체 읽기 허용
create policy "Allow public read"
  on phonebook for select
  using (true);

-- 인증 없이 삽입 허용
create policy "Allow public insert"
  on phonebook for insert
  with check (true);

-- 인증 없이 삭제 허용
create policy "Allow public delete"
  on phonebook for delete
  using (true);
