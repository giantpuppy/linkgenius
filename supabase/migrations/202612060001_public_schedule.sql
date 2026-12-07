create table public.public_shows (
  source_show_key text primary key,
  name text not null,
  theater text not null,
  source_url text not null
);
create table public.public_performances (
  source_perf_key text primary key,
  public_show_id text not null references public.public_shows,
  date date not null,
  time time not null
);
create index on public.public_performances(public_show_id,date,time);
create table public.public_cast_members (
  public_performance_id text not null references public.public_performances,
  position integer not null,
  actor_name text not null,
  primary key(public_performance_id,position)
);
alter table public.public_shows enable row level security;
alter table public.public_performances enable row level security;
alter table public.public_cast_members enable row level security;
revoke all on public.public_shows,public.public_performances,public.public_cast_members from public,anon,authenticated;
grant select on public.public_shows,public.public_performances,public.public_cast_members to anon,authenticated;
create policy read_catalog on public.public_shows for select to anon,authenticated using (true);
create policy read_sessions on public.public_performances for select to anon,authenticated using (true);
create policy read_cast on public.public_cast_members for select to anon,authenticated using (true);
