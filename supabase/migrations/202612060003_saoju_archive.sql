-- 资料原文独立保存。小程序继续从 public_shows 读取已选出的演出轮次。
create schema saoju;
revoke all on schema saoju from public,anon,authenticated;
create table saoju.performances (
  source_year int not null,
  row_number int not null,
  starts_at timestamp without time zone not null,
  city text not null,
  musical text not null,
  theatre text not null,
  actors_text text not null,
  roles_text text not null,
  primary key (source_year,row_number)
);
create index performances_city_time on saoju.performances(city,starts_at);
create index performances_title_time on saoju.performances(musical,starts_at);
create table saoju.musicals (
  row_number int primary key, title text not null, originality text not null,
  progress text not null, premiere_text text not null, notes text not null,
  companies text not null, credits text not null
);
create table saoju.api_performances (
  city text not null, musical text not null, theatre text not null, starts_at timestamp not null,
  cast_members jsonb not null check (jsonb_typeof(cast_members)='array'),
  source_url text not null, fetched_at timestamptz not null,
  primary key(city,musical,theatre,starts_at)
);
