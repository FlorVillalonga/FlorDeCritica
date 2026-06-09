create extension if not exists pgcrypto;

create type work_type as enum ('movie', 'series', 'book');
create type user_role as enum ('user', 'admin');

create table users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password_hash text not null,
  role user_role not null default 'user',
  created_at timestamptz not null default now()
);

create table works (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type work_type not null,
  genre text not null,
  description text not null,
  cover_url text,
  created_by uuid references users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table ratings (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null references works(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  value integer not null check (value between 1 and 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (work_id, user_id)
);

create table comments (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null references works(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table threads (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null references works(id) on delete cascade,
  title text not null,
  created_by uuid references users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table thread_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references threads(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create index works_type_idx on works(type);
create index comments_work_id_idx on comments(work_id);
create index ratings_work_id_idx on ratings(work_id);
create index thread_messages_thread_id_idx on thread_messages(thread_id);
