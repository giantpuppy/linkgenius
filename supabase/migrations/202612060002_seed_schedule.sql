insert into public.public_shows (source_show_key,name,theater,source_url) values
('last5-sh-westbund','过去五年','上海西岸大剧院 · 一方剧场','https://huodong.com/event/detail/ejesab')
on conflict do nothing;
insert into public.public_performances (source_perf_key,public_show_id,date,time) values
('last5-sh-westbund-2026-12-24-1930','last5-sh-westbund','2026-12-24','19:30'),
('last5-sh-westbund-2026-12-25-1930','last5-sh-westbund','2026-12-25','19:30'),
('last5-sh-westbund-2026-12-26-1430','last5-sh-westbund','2026-12-26','14:30'),
('last5-sh-westbund-2026-12-27-1930','last5-sh-westbund','2026-12-27','19:30'),
('last5-sh-westbund-2026-12-31-1930','last5-sh-westbund','2026-12-31','19:30'),
('last5-sh-westbund-2026-12-31-2230','last5-sh-westbund','2026-12-31','22:30'),
('last5-sh-westbund-2027-01-01-1930','last5-sh-westbund','2027-01-01','19:30'),
('last5-sh-westbund-2027-01-02-1930','last5-sh-westbund','2027-01-02','19:30'),
('last5-sh-westbund-2027-01-03-1430','last5-sh-westbund','2027-01-03','14:30'),
('last5-sh-westbund-2027-01-03-1930','last5-sh-westbund','2027-01-03','19:30')
on conflict do nothing;
insert into public.public_cast_members (public_performance_id,position,actor_name) values
('last5-sh-westbund-2026-12-24-1930','0','杨舒妍'),
('last5-sh-westbund-2026-12-24-1930','1','王浩楠'),
('last5-sh-westbund-2026-12-25-1930','0','陈恬'),
('last5-sh-westbund-2026-12-25-1930','1','史博伟'),
('last5-sh-westbund-2026-12-26-1430','0','陈玉婷'),
('last5-sh-westbund-2026-12-26-1430','1','胡楚浩'),
('last5-sh-westbund-2026-12-27-1930','0','陈玉婷'),
('last5-sh-westbund-2026-12-27-1930','1','胡楚浩'),
('last5-sh-westbund-2026-12-31-1930','0','杨舒妍'),
('last5-sh-westbund-2026-12-31-1930','1','王浩楠'),
('last5-sh-westbund-2026-12-31-2230','0','陈玉婷'),
('last5-sh-westbund-2026-12-31-2230','1','胡楚浩'),
('last5-sh-westbund-2027-01-01-1930','0','陈恬'),
('last5-sh-westbund-2027-01-01-1930','1','史博伟'),
('last5-sh-westbund-2027-01-02-1930','0','杨舒妍'),
('last5-sh-westbund-2027-01-02-1930','1','王浩楠'),
('last5-sh-westbund-2027-01-03-1430','0','陈恬'),
('last5-sh-westbund-2027-01-03-1430','1','史博伟'),
('last5-sh-westbund-2027-01-03-1930','0','陈玉婷'),
('last5-sh-westbund-2027-01-03-1930','1','胡楚浩')
on conflict do nothing;
