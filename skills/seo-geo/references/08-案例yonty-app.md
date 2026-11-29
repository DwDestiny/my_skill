# 案例：yonty.app（2026-11-29，依据 yonty.app 官网 SEO 实施记录，已抹掉密钥、账号、内部路径）

站点：Astro 静态输出，英日中三语，开发者工具官网。

## 已做（可当正面样例）
静态 HTML、robots 放行训练/检索/用户触发三类、Cloudflare 边缘不拦 AI 爬虫（用 curl -A 验证）、sitemap+hreflang+x-default、每页 canonical、三语 title/description、JSON-LD（Organization、WebSite、SoftwareApplication+价格、BreadcrumbList、FAQPage）、构建时对账价格、不写无依据的评分、www 301、llms.txt、GSC 域名资源+Bing 导入、IndexNow、Search for Agents（含限流与费用兜底）、Web Analytics。

## 差距清单（按影响×成本；每条 = 现状 → 动作 → 验收）
1. **无 GEO 基线** → 做 15–30 题×各引擎登出各 2 次的自测，记提及/推荐/引用；看 GSC 生成式 AI 报告、Bing AI Performance → 有基线表，每月复测。[判断]
2. **决策页/教程/对比页未发布**（内容计划仍是计划） → 先发 3 页：Claude Code 远程开发工具对比（5–8 项，不把自己排第一）、SSH+tmux 对比、服务器跑 Claude Code 教程；开头 40–80 词直答、价格标日期 → GSC 出现对应查询。[判断]
3. **第三方提及空白**（AI 引用多落第三方） → 建带日期的品牌事实表；在 GitHub README、HN/Reddit 相关讨论、评测站做真实提及；不灌水 → 抽样问答里出现第三方来源。[传闻→判断]
4. **AI 爬虫日志未监测**（Web Analytics 只看真人） → 用官方 IP 清单+UA 在 CF 日志里统计 → 周报有 AI 爬虫访问页清单。[判断]
5. **收录未完成**：Bing 尚无网址被抓取；/ja/windows/ 未被 Google 发现 → 查内链与 sitemap、等待并复查 → 21 个网址全收录。[已核实 2026-11-29 SEO.md]
6. **实体一致性未核** → 核对品牌名写法；Organization 加 sameAs（GitHub、商店、社交） → Rich Results Test 无错。[判断]
7. **sitemap 无 lastmod** → 仅在真实更新时写，别为刷新改日期 → [判断；Google 官方：无实质改动勿改日期]
8. **首页重复 H2、移动端 LCP**（本地 astro preview 的 Lighthouse 3.9–4.2s，线上未测） → 影响小，排在最后。[已核实 2026-11-29 SEO.md 已知问题]
9. **Search for Agents 费用无硬上限**（已有兜底脚本）→ 保持监控，2026-12-01 起计费前再确认。[已核实 2026-11-29]
10. **不做项（有意）**：百度站长平台（首发市场非中国大陆）；FAQ 不指望 Google 富结果；不加 aggregateRating。
