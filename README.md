# linkgenius

这是「排期天菜」新产品的开发仓库。我们在探索两个场景：一个人临时改计划时，仍能找到想看的卡司和场次；两位剧友想交换物料时，能自愿确认有没有同场。

## 从哪里开始看

目前仓库处于产品设计阶段，只有协作文档。旧项目中的小程序原型尚未迁入，这里暂时没有可以运行的应用。

| 想了解什么 | 去哪里看 |
| --- | --- |
| 现在做到哪里，怎样试用 | 本页。首个可运行版本加入后，会在这里写明启动步骤和体验路径 |
| 你和 AI 分别负责什么，什么时候上传 | [协作约定](AGENTS.md) |
| 一次改动解决什么问题，你怎样验收 | GitHub 的 Pull requests 页面。每次改动会按[这份模板](.github/pull_request_template.md)说明 |

## 你如何参与一次改动

1. 你描述想完成的事。例如「原定周六去不了，我想找同一组卡司的其他场次」。
2. AI 在本地完成一项可检查的改动，用中文给出效果、关键文件、验证结果和仍需你判断的问题。
3. 你可以直接提修改意见。你对这批改动回复 **ok** 后，AI 将它上传到本仓库的工作分支，并提供 GitHub 链接。PR（拉取请求）是查看这批改动、逐行留言和讨论的页面。
4. 你可以先看 PR 的说明，再打开 Files changed 看具体文件。需要调整时，用产品语言留言即可，例如「换日期后，我还想保留刚选的演员」。合并到 main 会把改动纳入项目主版本。

## 参考资料

- 学习如何在分支上提交、讨论和合并改动。[GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)
- 练习查看代码差异、留下审阅意见。[GitHub Skills 互动课程](https://github.com/skills/review-pull-requests)
- 参考 AI 如何整理 PR 评论、说明每条反馈需要改什么。[OpenAI 审阅反馈技能](https://github.com/openai/skills/blob/main/skills/.curated/gh-address-comments/SKILL.md)
