-- ARFF Knowledge Base - Initial schema
-- Tables: questions, user_progress, quiz_attempts, bookmarks

create extension if not exists "pgcrypto";

-- ============================================================
-- questions: MCQ bank
-- ============================================================
create type public.question_difficulty as enum ('easy', 'medium', 'hard');

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  section text not null,
  difficulty public.question_difficulty not null default 'medium',
  question_text text not null,
  options jsonb not null,
  correct_index integer not null check (correct_index between 0 and 3),
  explanation text not null,
  icao_reference text,
  caan_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  is_active boolean not null default true
);

create index questions_topic_idx on public.questions (topic);
create index questions_section_idx on public.questions (section);
create index questions_is_active_idx on public.questions (is_active);

-- ============================================================
-- user_progress: per-user reading progress on docs
-- ============================================================
create table public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  doc_path text not null,
  completed boolean not null default false,
  last_visited timestamptz not null default now(),
  time_spent_seconds integer not null default 0,
  unique (user_id, doc_path)
);

create index user_progress_user_id_idx on public.user_progress (user_id);

-- ============================================================
-- quiz_attempts: scored quiz attempts (auth or anonymous)
-- ============================================================
create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,
  session_id uuid not null,
  topic text not null,
  questions_attempted integer not null,
  correct_answers integer not null,
  score_percentage numeric(5, 2) not null,
  attempted_at timestamptz not null default now(),
  penalty_applied boolean not null default false
);

create index quiz_attempts_user_id_idx on public.quiz_attempts (user_id);
create index quiz_attempts_session_id_idx on public.quiz_attempts (session_id);
create index quiz_attempts_topic_idx on public.quiz_attempts (topic);

-- ============================================================
-- bookmarks: saved doc pages per user
-- ============================================================
create table public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  doc_path text not null,
  created_at timestamptz not null default now(),
  unique (user_id, doc_path)
);

create index bookmarks_user_id_idx on public.bookmarks (user_id);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table public.questions enable row level security;
alter table public.user_progress enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.bookmarks enable row level security;

-- questions: public read for active rows only
create policy "Active questions are publicly readable"
  on public.questions for select
  using (is_active = true);

-- user_progress: users manage only their own rows
create policy "Users can read own progress"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Users can insert own progress"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.user_progress for update
  using (auth.uid() = user_id);

create policy "Users can delete own progress"
  on public.user_progress for delete
  using (auth.uid() = user_id);

-- quiz_attempts: users can insert and read their own; anonymous inserts allowed (user_id null)
create policy "Users can insert own quiz attempts"
  on public.quiz_attempts for insert
  with check (auth.uid() = user_id or user_id is null);

create policy "Users can read own quiz attempts"
  on public.quiz_attempts for select
  using (auth.uid() = user_id);

-- bookmarks: full CRUD on own rows
create policy "Users can read own bookmarks"
  on public.bookmarks for select
  using (auth.uid() = user_id);

create policy "Users can insert own bookmarks"
  on public.bookmarks for insert
  with check (auth.uid() = user_id);

create policy "Users can update own bookmarks"
  on public.bookmarks for update
  using (auth.uid() = user_id);

create policy "Users can delete own bookmarks"
  on public.bookmarks for delete
  using (auth.uid() = user_id);
