create table if not exists users (
  id serial primary key,
  email varchar(255) unique not null,
  phone varchar(20) not null,
  full_name varchar(255) not null,
  nickname varchar(100) unique not null,
  password_hash varchar(255) not null,
  high_score integer not null default 0 check (high_score >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_users_email on users (email);
create index if not exists idx_users_nickname on users (nickname);
create index if not exists idx_users_high_score on users (high_score desc, updated_at asc);
