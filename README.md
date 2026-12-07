# linkgenius

这是「排期天菜」新产品的开发仓库。我们在探索两个场景：一个人临时改计划时，仍能找到想看的卡司和场次；两位剧友想交换物料时，能自愿确认有没有同场。

## 从哪里开始看

首页是个人观演月历。圈过的场次会出现在对应日期，点「同轮改场」就能重新摊开整轮卡司表。公共资料放在 Supabase，个人选择保存在本机。首轮沿用之前整理的[《过去五年》上海站排期](https://huodong.com/event/detail/ejesab)，演出调整以剧方公告为准。

## 本地体验

1. 下载本功能分支，解压，在微信开发者工具「小程序 → 导入」选择直接包含 `project.config.json` 和 `miniprogram/` 的那一层目录，编译即可体验内置排期。
2. 点「＋ 找戏圈场」，搜「过去五年」，把 12 月 24 日 19:30 圈为「确定去」。回到日历，点这条记录的「同轮改场」，对照演员，换到同卡司的 1 月 2 日。日历会翻到一月，原来的标记会移走，其他已圈场次保留。
3. 在「剧友名片」编辑昵称和选填内容，保存后检查预览，分享给微信好友。接收方可以收藏。名片可转发，已有快照独立保存。
4. 同场邀请需要微信云开发。选择该小程序的云环境（使用默认环境，若有多个环境请在 app.js 显式设置 env），创建集合 match_invites，权限设为「所有用户不可读写」（仅云函数访问），将 cloudfunctions/match 上传并部署，选择云端安装依赖。先在测试环境操作。
5. 用两个体验账号各标记至少一场「确定去」。甲从「剧友名片 → 选择场次与查看邀请」勾选愿意比对的场次，生成邀请并私发给乙。乙勾选并同意后看到交集，甲从邀请列表刷新查看结果。测试零重合、第三人再次领取、撤销和过期。邀请为持链接领取，先确认者占用，不能认定收到链接的人就是指定微信好友。
6. 本地检查命令为 `node --test`（Node.js 18 或更新版本）。

## 公共排期数据库

新 Supabase 项目为 `linkgenius`。沿用旧仓库的剧目、场次、卡司三层关系和稳定来源标识。当前每条剧目资料代表特定剧场的一轮演出。数据库只向普通客户端开放已整理排期的读取，示例演出共十场。维护者可在后台修正卡司，编辑时保留场次标识。个人日历与资料共建审核是不同的功能，本版只实现个人圈场和公共资料读取。

在微信云开发环境中上传并部署 `cloudfunctions/catalog`，选择支持全局 fetch 的 Node.js 18 或更新运行时。云函数环境变量 `SUPABASE_URL` 填 `https://xpmdmeskmiliziobdity.supabase.co`，`SUPABASE_PUBLISHABLE_KEY` 填同一项目 Settings → API Keys 中的 publishable key。打开小程序点页面底部「刷新」，显示「排期已同步」才表示已读到在线数据。未连通时，页面标明正在显示上次同步的数据或内置资料。

新建空测试库可按文件名顺序执行 [建表与权限](supabase/migrations/202612060001_public_schedule.sql) 和 [示例排期](supabase/migrations/202612060002_seed_schedule.sql)。当前线上项目已应用这两项迁移。

## 代码地图

| 想了解什么 | 从哪里开始 |
| --- | --- |
| 日历首页与云端读取 | [首页](miniprogram/pages/schedule/schedule.js)、[日历逻辑](miniprogram/data/calendar.js)、[排期云函数](cloudfunctions/catalog/index.js) |
| 场次来源、选场与改场 | [本轮数据](miniprogram/data/run.js)、[排期规则](miniprogram/data/plans.js) |
| 名片上哪些字段会被分享 | [名片字段](miniprogram/data/card.js) |
| 同场邀请的展示与授权 | [邀请页面](miniprogram/pages/match/match.js)、[服务端比对](cloudfunctions/match/service.js) |
| 你与 AI 的协作分工 | [协作约定](AGENTS.md)、[PR 模板](.github/pull_request_template.md) |

邀请 24 小时后拒绝访问；成功匹配时清空发起人的原始选择。到期文档目前仍保存在云数据库中，试用结束后由环境管理员清理。跨账号收发需要使用同一云环境的微信体验版验证。

## 你如何参与一次改动

1. 你描述想完成的事。例如「原定周六去不了，我想找同一组卡司的其他场次」。
2. AI 在本地完成一项可检查的改动，用中文给出效果、关键文件、验证结果和仍需你判断的问题。
3. 你可以直接提修改意见。你对这批改动回复 **ok** 后，AI 将它上传到本仓库的工作分支，并提供 GitHub 链接。PR（拉取请求）是查看这批改动、逐行留言和讨论的页面。
4. 你可以先看 PR 的说明，再打开 Files changed 看具体文件。需要调整时，用产品语言留言即可，例如「换日期后，我还想保留刚选的演员」。合并到 main 会把改动纳入项目主版本。

## 参考资料

- 学习如何在分支上提交、讨论和合并改动。[GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)
- 练习查看代码差异、留下审阅意见。[GitHub Skills 互动课程](https://github.com/skills/review-pull-requests)
- 参考 AI 如何整理 PR 评论、说明每条反馈需要改什么。[OpenAI 审阅反馈技能](https://github.com/openai/skills/blob/main/skills/.curated/gh-address-comments/SKILL.md)

## 扫剧资料库

在 Supabase 的 Schema 选择器中选 `saoju`，可以查看历史演出、剧目资料和近期接口返回的场次。历史资料用于查询和对照，小程序首页继续只请求已整理的轮次。

| 表 | 可以查什么 | 如何追溯 |
| --- | --- | --- |
| performances | 时间、城市、剧名、剧院、演员原文、角色与演员原文 | source_year 对应两份年度 CSV，row_number 为去除表头后的记录序号 |
| musicals | 剧名、原创性、进度、首演日期原文、制作公司和主创 | 对应下载页的 musical.csv；这是该文件的快照 |
| api_performances | 指定城市和剧目的场次、角色与演员 | source_url 和 fetched_at 标明查询地址和抓取时间 |

例如在 SQL Editor 查询北京的历史卡司：

```sql
select starts_at, musical, theatre, roles_text
from saoju.performances
where city = '北京' and musical = '最美的一天'
order by starts_at;
```

[扫剧数据下载](https://y.saoju.net/yyj/download/) · [扫剧查询接口](https://y.saoju.net/yyj/api/)

[导入脚本](scripts/saoju_import.py) 使用 Python 3.10+ 标准库，校验同年两个文件的场次字段后才生成 SQL。历史文件保留同场异卡司与空白卡司。时间按来源的当地时间存储。剧目资料与演出资料保留各自原文，剧名可能有多个版本，同名不自动合并。

下面的命令适用于已经执行资料库迁移的项目。先使用管理员连接，设置环境变量 DATABASE_URL。将生成的 SQL 交给 psql 执行，出错时整个批次回滚。重复执行同一批文件会更新对应记录。年度记录序号仅适用于当前下载版本，换版前要对照旧快照。近期接口按需运行，来源撤场需要人工复核。

```sh
python scripts/saoju_import.py history ./downloads 2025 > history.sql
python scripts/saoju_import.py musicals ./downloads/musical.csv > musicals.sql
python scripts/saoju_import.py api 雌雄 2026-12-11 2026-12-13 北京 > beijing.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f history.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f musicals.sql
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f beijing.sql
```
