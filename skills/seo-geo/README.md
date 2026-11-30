# seo-geo

**给一个网站做 SEO（搜索排名）和 GEO/AEO（让 AI 搜索引用你）的工作手册。** 读者是接到任务的智能体：先量基线，再按清单逐项查，最后交一张按影响和成本排序的差距清单。

## 解决什么问题

| 以前 | 用这个 skill |
|---|---|
| 只看排名，不知道 ChatGPT、Perplexity、豆包等有没有引用你 | 被提及、被推荐、带来访问三个指标分开量 |
| robots 一刀切，误挡了检索类 AI 爬虫 | 爬虫分训练、检索、用户触发三类，逐类核对 |
| 国内外规则混用 | 海外与国内引擎分开写，国内加备案和百度资源平台 |
| 结论没有出处，过半年没人敢信 | 每条结论带证据等级和日期，过期先复核 |

## 内容

| 文件 | 内容 |
|---|---|
| `SKILL.md` | 触发后六步、日常 SOP 八步、核心原则、证据等级、站点类型入口 |
| `references/01`–`07` | 抓取与索引、海外与国内引擎、结构化数据、内容写法、度量、争议做法 |
| `references/08-案例yonty-app.md` | yonty.app 官网案例与差距清单样例 |
| `references/09-证据台账.md` | 公开来源、访问日期、已更正条目 |
| `references/10`–`13` | SERP 与页面形态、找词与筛词、外链与站外提及、GSC 与 Bing 后台工作法 |

## 安装

```bash
cp -r skills/seo-geo ~/.claude/skills/
```

## 检查

```bash
scripts/check_skill_structure.sh skills/seo-geo
```
