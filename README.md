# my_skill

老党的开源 Skill 仓库：把反复验证过的 Agent 工作方法，沉淀成可复用、可安装、可测试的 Skills。

[English](#english) · [GitHub](https://github.com/DwDestiny/my_skill) · [Issue #5](https://github.com/DwDestiny/my_skill/issues/5)

![GEB Project Doc System Architecture](docs/assets/geb-project-doc-system-architecture.svg)

## 为什么这个仓库存在

很多 Agent 配置最后都会变成一堆长提示词：看起来很完整，真正工作时却触发不稳、不可测试、不可复用。

这个仓库的目标更直接：把高价值工作流做成 Skill。Skill 本体保持轻，细节放 references，重复动作放 scripts，最后用测试和真实项目狗粮验证。

## Plugin 目录

| Plugin | 路径 | 状态 | 适用场景 |
|---|---|---|---|
| wxops | `plugins/wxops/` | v0.6.0 · 可 plugin 安装 | 公众号**多账号编辑部**：账号 / 数据分析 / 选题 / 写作 / 配图 / 发布（草稿箱止步）/ 复盘 八个工位全环节（详见该目录 [`README.md`](plugins/wxops/README.md)） |
| ui-delivery | `plugins/ui-delivery/` | v0.2.1 · 完整插件源码；便携包验证通过，托管更新及回读确认 | 总调度及八个独立阶段 Skill，贯通旅程、页面/状态/必需元素、视觉基线、实现映射与真实浏览器验收 |
| design-techniques | `plugins/design-techniques/` | v0.2.0 · 可 plugin 安装 | 设计**手法库**：只收真实项目里做出好效果的视觉手法（叠图晕染、手绘风格化），每个手法带效果图、适用场景、工具依赖和完整的风格化子 skill（详见该目录 [`README.md`](plugins/design-techniques/README.md)） |

## Skill 目录

| Skill | 路径 | 状态 | 适用场景 |
|---|---|---|---|
| product-expert | `skills/product-expert/` | 已入库 | 从一个产品想法出发，完成需求探知、产品定位、MVP 规划、评分和推荐 |
| visual-ppt-deck-builder | `skills/visual-ppt-deck-builder/` | 已入库 | 从主题、大纲和风格样张出发，生成高视觉质量且可编辑的 PPTX |
| geb-project-doc-system | `skills/geb-project-doc-system/` | v0.2 | 为大中型代码仓库建立 L1/L2/L3 AI 项目文档体系，减少 Agent 盲读和上下文浪费 |
| grok-cli | `skills/grok-cli/` | 已入库 · 可 plugin 安装 | 把 xAI 官方 Grok Build CLI 当外部子智能体用：headless 调用范式、`--json-schema` 结构化输出、模型 ID 与 reasoning-effort 的真实可用范围、静默 fallback 等实测坑（详见该目录 `README.md`） |
| ui-delivery | [`plugins/ui-delivery/skills/ui-delivery/`](plugins/ui-delivery/skills/ui-delivery/SKILL.md) | v0.2.1 · 插件总调度；`skills/ui-delivery/` 为兼容软链 | 选择独立 UI 阶段或串联完整交付，追踪旅程覆盖、元素映射、阻塞和真实验收证据 |
| ui-product-planning | [`plugins/ui-delivery/skills/ui-product-planning/`](plugins/ui-delivery/skills/ui-product-planning/SKILL.md) | v0.2.1 · UI 交付套件；`skills/ui-product-planning/` 为兼容软链 | 将 UI 目标整理成有序用户旅程、完整页面范围和可追溯关键元素 |
| ui-ux-architecture | [`plugins/ui-delivery/skills/ui-ux-architecture/`](plugins/ui-delivery/skills/ui-ux-architecture/SKILL.md) | v0.2.1 · UI 交付套件；`skills/ui-ux-architecture/` 为兼容软链 | 把旅程映射到页面、screen、state、交互和必需元素 |
| ui-visual-direction | [`plugins/ui-delivery/skills/ui-visual-direction/`](plugins/ui-delivery/skills/ui-visual-direction/SKILL.md) | v0.2.1 · UI 交付套件；`skills/ui-visual-direction/` 为兼容软链 | 比较视觉方向并记录授权选择，需要图片探索时交付真实图片 |
| ui-design-system | [`plugins/ui-delivery/skills/ui-design-system/`](plugins/ui-delivery/skills/ui-design-system/SKILL.md) | v0.2.1 · UI 交付套件；`skills/ui-design-system/` 为兼容软链 | 整理可核对的视觉令牌、组件母版、版本和使用规则 |
| ui-high-fidelity | [`plugins/ui-delivery/skills/ui-high-fidelity/`](plugins/ui-delivery/skills/ui-high-fidelity/SKILL.md) | v0.2.1 · UI 交付套件；`skills/ui-high-fidelity/` 为兼容软链 | 建立每页/视口完整视觉基线；可点击原型为独立可选产物 |
| ui-motion-design | [`plugins/ui-delivery/skills/ui-motion-design/`](plugins/ui-delivery/skills/ui-motion-design/SKILL.md) | v0.2.1 · UI 交付套件；`skills/ui-motion-design/` 为兼容软链 | 设计有目的、可降级并照顾 reduced-motion 的动效 |
| ui-frontend-implementation | [`plugins/ui-delivery/skills/ui-frontend-implementation/`](plugins/ui-delivery/skills/ui-frontend-implementation/SKILL.md) | v0.2.1 · UI 交付套件；`skills/ui-frontend-implementation/` 为兼容软链 | 将必需元素和组件映射到可核对的页面实现与运行版本 |
| ui-visual-qa | [`plugins/ui-delivery/skills/ui-visual-qa/`](plugins/ui-delivery/skills/ui-visual-qa/SKILL.md) | v0.2.1 · UI 交付套件；`skills/ui-visual-qa/` 为兼容软链 | 在真实浏览器逐步点击旅程，对照视觉基线并记录页面证据和结论 |
| ui-visual-walkthrough | `skills/ui-visual-walkthrough/` | 已入库 | 对真实运行站点做无基线逐屏视觉走查：双视口截图 + DOM/CSS 探针实证（容器边界/hover 死区/字号分布/截断溢出），产出每条内嵌截图的分级 issue 台账 |
| image-prompting | `skills/image-prompting/` | v1.0.0 | 作图提示词的写法和方法论：八部分框架、风格与构图写到多细、图上文字和参考图、各家模型差异、迭代与看图自评清单（不收固定风格和模板） |
| preview-annotate | [`skills/preview-annotate/`](skills/preview-annotate/README.md) | 已入库 | 把静态前端构建发成临时公开链接（Cloudflare 快速隧道，不用账号），评审人在页面上点选组件写批注，智能体读批注逐条修改 |
| seo-geo | [`skills/seo-geo/`](skills/seo-geo/README.md) | 已入库 | 给网站做 SEO 与 GEO：先量基线，按清单查抓取索引、结构化数据、内容写法，补找词筛词与先看 SERP 定页面形态，补外链与站外提及红线和从头到尾的 SOP，补 GSC 与 Bing 后台数据驱动的每周改页工作法，补程序化页质量闸门与借前排目录站流量，吸收开源项目 OpenAEO（MIT）的 AI 可见度测量方法（提示词研究、竞品发现、采集打分、复测）与引用打法，国内引擎补采集方式，度量含转化漏斗，体检分收入页与流量页并补页面性能和信任要素检查，出带证据等级和复核日的差距清单；国内外引擎分开写 |
| video-craft | [`skills/video-craft/`](skills/video-craft/README.md) | 已入库 | 视频制作工作手册：从卖点和 logline 出发，按核心与卖点、风格、故事线、关键帧分镜、脚本定稿、制作、剪辑踩点转场、审查、发布 9 个环节走，脚本不定稿不制作，试片和低清两道闸前不渲全片，每环节有带编号和数字的审查清单（共 154 项，含脚本定稿完成标准、好片构成、转场、节奏标准，3D 质感判据，Yonty 黑白线条加点缀规则，吉祥物主线片的叙事、角色、弹性标准；色彩分三条路线），附 3D 镜头制作、工具表与失败清单 |
| feishu-claude-bot | [`skills/feishu-claude-bot/`](skills/feishu-claude-bot/README.md) | v3.2.2 · 已入库 | 把本机 Claude Code 接进飞书和企业微信做群聊/私聊机器人，大活儿派成后台长任务（同事派的先找主人批；协调人按角色模板派活，每个项目有自己的兄弟智能体并接着上下文干；验证命令当闸门，检查点和额度提醒，GitHub 仓库可放到 Claude 云端跑）：先问运行位置、渠道和应用、人设、表达风格和边界，再生成实例；可按群开旁听（不 @ 也读，自己决定接不接话）；钩子硬拦身份和私密路径，附跨会话缓存验证 |
| content-blueprint | `skills/content-blueprint/` | v0.1 · 配对使用 | 把资料和目标拆成讲解蓝图：受众、可测结果、内容取舍、形式选择、断言来源与可信度；产物交给 design-techniques 的手法子 skill（详见该目录 `README.md`） |
| catalog | [`plugins/design-techniques/skills/catalog/`](plugins/design-techniques/skills/catalog/SKILL.md) | v0.2.0 · design-techniques 插件入口 | 手法索引：按内容选已验证的视觉手法，再交给对应子 skill |
| layered-reveal | [`plugins/design-techniques/skills/layered-reveal/`](plugins/design-techniques/skills/layered-reveal/SKILL.md) | v0.2.0 · design-techniques 手法 | 叠图晕染：构图对齐的多层画面，指针、灯或滚动推开水墨边揭示下一层（WebGL2 + 成对生图） |
| hand-drawn | [`plugins/design-techniques/skills/hand-drawn/`](plugins/design-techniques/skills/hand-drawn/SKILL.md) | v0.2.0 · design-techniques 手法 | 手绘风格化：用代码在颗粒纸上画钢笔线、彩铅与手写字；首屏是一整幅手绘画，讲解图图文同色对应（Canvas2D + OFL 手写字体） |

### 内容 + 手法配对

[`content-blueprint`](skills/content-blueprint/README.md) 负责“说什么、怎么讲”，输出 `blueprint.md`、证据索引和术语表。[`design-techniques`](plugins/design-techniques/README.md) 插件负责“怎么看”：它的 `catalog` 按内容选一个已验证手法，再由该手法的子 skill 搭建页面。建议一起安装。

## 重点：GEB Project Doc System

`geb-project-doc-system` 是给大项目用的 AI 项目地图 Skill。

它不试图让 Agent 一次读完整个仓库，而是让 Agent 按层读取：

```mermaid
flowchart LR
  L1["L1 根文档<br/>AGENTS.md / CLAUDE.md"] --> L2["L2 目录文档<br/>模块边界 / 文件清单"]
  L2 --> L3["L3 文件头<br/>Input / Output / Pos"]
  L3 --> Code["精确读取目标代码"]
  Code --> Sync["结构变更后<br/>L3 -> L2 -> L1 同步"]
```

适合这些场景：

- 中大型代码仓库，新会话经常重新摸项目。
- 多 Agent 协作，经常有人改结构但不更新项目说明。
- Claude Code、Codex、Grok Build、Gemini、OpenCode 等工具混用。
- 你希望减少盲读文件、重复解释和 token 浪费。

## 快速开始

## 写入侧契约

GEB 不只是读取顺序。新项目要创建或更新 L1 根文档；新增或扩展目录/模块要创建或更新 L2 目录文档；新增源文件、测试、重要配置或长期脚本要补短 L3 文件头。文档是变更的一部分，结构变更验收前必须按 L3 -> L2 -> L1 回写。

## 用户安装向导

第一次做整机接入时，不要静默装到所有目录。先用产品化入口检测本地标准 Agent、插件/能力运行区和项目候选，用户确认后再写入：

```bash
scripts/install_geb_project_doc_system.sh --json
scripts/install_geb_project_doc_system.sh --agents codex,claude --apply
scripts/install_geb_project_doc_system.sh --project /path/to/repo --install-hooks --apply
```

脚本只做机械发现和执行：发现 Agent 入口、建立 Skill 链接、写入受管理 snippet、安装已确认项目的 hook。已有全局提示词是否语义合格，应由智能体读取后判断，不由脚本猜。

向导交付的结果应包括：已检测的标准 Agent、单列的插件/能力运行区、用户选择的配置范围、项目候选清单、hook 安装状态、验收命令、剩余风险和 estimated token savings。

首次接入一个项目或一组本机 Agent 工作区时，先做初始化盘点，不要直接全量写文件头：

1. 列出目标：普通项目仓库、Agent 底座、活跃会话、历史归档分别归类。
2. 如果是混合工作台，先拆开内容工作流、产品子项目、引用代码、生成资产、运行态和活跃源码。
3. 如果是交易、部署、gateway 或运行时关键仓库，先建 issue 或 issue 草稿，冻结高风险运行路径。
4. 明确排除区：`secrets`、`.env`、`sessions`、`logs`、`cache`、`node_modules`、`venv`、`.claude/worktrees`、生成物、浏览器 profile、数据库。
5. 先解释 audit findings 属于源码、生成物、引用代码、产品子项目还是运行态，不要把 findings 当待办清单。
6. 先选一个小的样板项目跑通流程，再扩到 P0 项目。
7. 每个项目先补 L1/L2，最后才按模块 dry-run 并写入 L3。

审计一个项目：

```bash
python3 skills/geb-project-doc-system/scripts/audit_geb_docs.py /path/to/repo
```

先 dry-run 看会补哪些文件头：

```bash
python3 skills/geb-project-doc-system/scripts/update_file_headers.py /path/to/repo/safe-module --json
```

确认样板模块边界后再写入；不要对混合工作台根目录或运行态根目录直接 `--apply`：

```bash
python3 skills/geb-project-doc-system/scripts/update_file_headers.py /path/to/repo/safe-module --apply
```

安装 Git hook：

```bash
skills/geb-project-doc-system/scripts/install_git_hook.sh /path/to/repo
```

## 推荐安装方式

先运行安装向导做检测；默认只报告，不写入。确认标准 Agent 清单后，再显式选择要配置的 Agent，并用 `--apply` 写入 Skill 链接和全局短提示词。插件/能力运行区会单独列出，不计入标准 Agent。

```bash
scripts/install_geb_project_doc_system.sh --json
scripts/install_geb_project_doc_system.sh --agents codex,claude --apply
scripts/install_geb_project_doc_system.sh --project /path/to/repo --install-hooks --apply
```

也可以手动链接：

```bash
ln -sfn "$(pwd)/skills/geb-project-doc-system" ~/.codex/skills/geb-project-doc-system
ln -sfn "$(pwd)/skills/geb-project-doc-system" ~/.claude/skills/geb-project-doc-system
ln -sfn "$(pwd)/skills/geb-project-doc-system" ~/.grok/skills/geb-project-doc-system
```

再在全局 `AGENTS.md` / `CLAUDE.md` 放一段短声明：

```md
仓库工作默认遵守 GEB 项目文档规范。读文件前按 L1/L2/L3 渐进披露；
写文件时也按 GEB 记录：新项目更新 L1，新模块更新 L2，新文件补短 L3；
结构变更后同步更新 L3 -> L2 -> L1。初始化、审计或迁移时使用
`geb-project-doc-system` Skill。
```

全局文档只放短声明，不要把完整规范塞进去。完整规则按需从 Skill 加载。

## 验证

```bash
scripts/check_skill_structure.sh skills/geb-project-doc-system
python3 tests/test_geb_project_doc_system.py
tests/smoke_visual_ppt_deck_builder.sh
scripts/check_skill_structure.sh skills/preview-annotate
scripts/check_skill_structure.sh skills/seo-geo
scripts/check_skill_structure.sh skills/video-craft
python3 tests/test_preview_annotate.py
scripts/check_skill_structure.sh skills/feishu-claude-bot
python3 tests/test_feishu_claude_bot.py
```

## 一键安装（公众号运营）

本仓库根的 `.claude-plugin/marketplace.json` 把仓库声明为一个 plugin marketplace。在 Claude Code 里先加市场：

```
/plugin marketplace add DwDestiny/my_skill
```

`@` 后是 marketplace 名（`maizong-skills`），不是仓库名。

```
/plugin install wxops@maizong-skills
```

公众号运营只此一个产物。早期的单账号技能 `wechat-ops-performance-review` 已于 2026-08-05 退役（见 [#56](https://github.com/DwDestiny/my_skill/issues/56)），能力全部并入 `wxops`；历史版本仍可从 git 历史取回。

**首次使用**：装依赖后跑 demo 验证全链路，无需登录、零网络——

```bash
pip install -r requirements.txt && playwright install chromium
python3 scripts/wxops analyze --demo
```

插件目录是只读模板，所有运行态数据写入工作区 `~/.wxops`（按 `accounts/<slug>/` 分账号），看板由 `analyze` 自动构建，无需手动 `pnpm install`。

## 仓库结构

```text
.claude-plugin/
  marketplace.json          # 把本仓声明为 plugin marketplace
plugins/
  wxops/                         # 公众号多账号编辑部插件
    .claude-plugin/plugin.json
    README.md / AGENTS.md        # 产品 L1 / agent L1
    skills/                      # 八个工位 SKILL.md
    agents/                      # 写作产线四 agents
    scripts/                     # Python 引擎(cli/fetch/analyze/publish)
    niches/                      # 赛道数据包(知识层)
    templates/ dashboard/ tests/ fixtures/ references/
  ui-delivery/                   # 完整 UI Delivery 插件源码（manifest、LICENSE、README、skills/）
    .codex-plugin/plugin.json
    LICENSE
    README.md / AGENTS.md
    skills/                      # 九个 Skill 的唯一仓库维护真源
skills/
  product-expert/
  visual-ppt-deck-builder/
    SKILL.md
    agents/openai.yaml
    references/
    scripts/
  geb-project-doc-system/
  grok-cli/
    .claude-plugin/plugin.json   # 单 skill plugin 清单
    SKILL.md
    README.md                    # 手册门面 + 前置条件 + 最小可跑示例
    agents/openai.yaml
    references/cookbook.md       # 进阶配方与排障速查
  seo-geo/
    SKILL.md
    README.md                    # 门面：解决什么问题、内容、安装
    agents/openai.yaml
    references/                  # 01–09：抓取索引、引擎、结构化数据、内容、度量、案例、证据台账
  video-craft/
    SKILL.md
    README.md                    # 门面：解决什么问题、内容
    agents/openai.yaml
    references/                  # 01–06 环节、07 工具表、08 失败清单、yonty 专属
  preview-annotate/
    SKILL.md
    README.md                    # 门面：截图、前置条件、安装
    agents/openai.yaml
    scripts/                     # preview.sh 启停、server.mjs 服务、annot.js 批注层、list.py 读批注
    assets/overlay.png           # README 截图
  feishu-claude-bot/
    SKILL.md
    README.md                    # 门面：工作方式、可选项、前置条件、安装
    agents/openai.yaml
    references/                  # setup 安装、boundary 边界、cache 缓存、config 字段
    scripts/                     # scaffold.py 生成实例、ids.sh 查 open_id
    assets/templates/            # bridge.py、hooks/、rules/ 守则模板、config.example.json
  ui-delivery -> ../plugins/ui-delivery/skills/ui-delivery/  # 兼容软链，真源在 plugins/ui-delivery/skills/
  ui-product-planning -> ../plugins/ui-delivery/skills/ui-product-planning/
  ui-ux-architecture -> ../plugins/ui-delivery/skills/ui-ux-architecture/
  ui-visual-direction -> ../plugins/ui-delivery/skills/ui-visual-direction/
  ui-design-system -> ../plugins/ui-delivery/skills/ui-design-system/
  ui-high-fidelity -> ../plugins/ui-delivery/skills/ui-high-fidelity/
  ui-motion-design -> ../plugins/ui-delivery/skills/ui-motion-design/
  ui-frontend-implementation -> ../plugins/ui-delivery/skills/ui-frontend-implementation/
  ui-visual-qa -> ../plugins/ui-delivery/skills/ui-visual-qa/
packages/
  create-wechat-ops-skill/       # npx 一键安装包(create-* 约定)
docs/
  repository-architecture.md
  skill-intake-checklist.md
  wechat-content-ops-map.md  # 公众号运营主题的唯一索引页
  ui-delivery-map.md         # UI 交付 Skill 套件与插件入口
  assets/
scripts/
tests/
templates/
```

`docs/` 除仓库规范外，还承担**主题索引层**：跨目录的内容线在 `docs/<topic>-map.md` 建唯一索引页，便于外部读者和 agent 先定位再展开。

当前已有索引：

- [`docs/wechat-content-ops-map.md`](docs/wechat-content-ops-map.md) — 公众号运营主题的唯一入口，串联 skill 本体、npm 分发包、付费系列大纲、外部 wiki 概念页与治理 issue
- [`docs/ui-delivery-map.md`](docs/ui-delivery-map.md) — UI Delivery 总调度、八阶段 Skill、交接契约、来源与插件构建入口

接到公众号相关任务时，先读该索引页，再展开具体文件；新增公众号相关资产时须回填本页。

## 新增 Skill 的标准

- `SKILL.md` 必须有 `name` 和 `description`。
- description 只写触发条件，不总结完整流程。
- 长资料放 `references/`，可重复动作放 `scripts/`。
- 先写压力场景或测试，再写 Skill。
- README 的 Skill 目录必须同步更新。
- 不提交密钥、账号、令牌或私有日志。

## 已归档的旧仓库

2026-10-28 起，在用的 Skill 都放在本仓。下列旧仓库已在 GitHub 上归档：仓库只读，原链接仍能打开。

| 仓库 | 说明 |
|---|---|
| [`dw-skills`](https://github.com/DwDestiny/dw-skills) | 早期的 OpenClaw 与新闻证据截图 Skill，不再维护 |
| [`openclaw-personhood-system`](https://github.com/DwDestiny/openclaw-personhood-system) | 与 `dw-skills` 里的同名包重复，不再维护 |
| [`codex-visual-ppt-deck-builder`](https://github.com/DwDestiny/codex-visual-ppt-deck-builder) | Skill 本体以本仓 `skills/visual-ppt-deck-builder/` 为准；演示样张和效果测试留在归档仓库 |
| [`tacit-knowledge-lens-skill`](https://github.com/DwDestiny/tacit-knowledge-lens-skill) | 不再维护 |
| [`super-design`](https://github.com/DwDestiny/super-design) | 不再维护 |

[`codex-visual-asset-skills`](https://github.com/DwDestiny/codex-visual-asset-skills)（透明素材与精灵动画）星标较多，继续独立维护。

## 致谢与许可证边界

`geb-project-doc-system` 受赵纯想公开分享的 GEB 分形文档系统思路启发，尤其是 L1 根文档、L2 目录文档、L3 文件头 `Input / Output / Pos` 的分层项目地图思想。

开发过程中参考过这些开源项目的产品形态和落地经验：

- [`Claudate/project-multilevel-index`](https://github.com/Claudate/project-multilevel-index) — MIT License，提供完整 L1/L2/L3 自动化工具形态参考。
- [`longranger2/project-doc-bootstrap`](https://github.com/longranger2/project-doc-bootstrap) — MIT License，提供 `CLAUDE.md` / `AGENTS.md` 分层文档 Skill 形态参考。

本仓库首版 `geb-project-doc-system` 的 Skill 文档、审计脚本和文件头更新脚本为独立实现，不是上述项目的官方版本，也不代表赵纯想本人或相关项目背书。若未来复制、改编或合并第三方项目代码，应保留原项目版权声明和许可证文本，并在变更说明中明确标注来源。

## License

MIT. See [LICENSE](LICENSE).

---

## English

`my_skill` is an open-source skill repository for reusable, tested agent workflows.

Instead of growing one giant global prompt, each workflow becomes a focused Skill: light `SKILL.md`, deeper `references/`, deterministic `scripts/`, and real validation.

## Plugins

| Plugin | Path | Status | Use case |
|---|---|---|---|
| wxops | `plugins/wxops/` | v0.6.0 · plugin | WeChat Official Account **multi-account editorial desk**: accounts, analytics, topic selection, writing, illustration, publishing (stops at the draft box), and post-publish review — eight stations covering the full pipeline |
| ui-delivery | `plugins/ui-delivery/` | v0.2.1 · complete plugin source; portable package verified and hosted update/readback confirmed | Dispatcher and eight independent UI Skills linking journey coverage, required elements, visual baselines, implementation mapping, and real-browser QA |
| design-techniques | `plugins/design-techniques/` | v0.2.0 · plugin | Design **technique library**: only visual techniques proven in real projects (layered ink reveal, hand-drawn styling), each with showcase images, fit, tools and dependencies, and a complete style skill |

## Skills

| Skill | Path | Status | Use case |
|---|---|---|---|
| product-expert | `skills/product-expert/` | Available | Product discovery, positioning, MVP planning, scoring, and recommendation |
| visual-ppt-deck-builder | `skills/visual-ppt-deck-builder/` | Available | Build high-quality editable PPTX decks from a topic, outline, and visual direction |
| geb-project-doc-system | `skills/geb-project-doc-system/` | v0.2 | Maintain L1/L2/L3 AI-facing project documentation for medium and large code repositories |
| grok-cli | `skills/grok-cli/` | Available · plugin | Drive the official xAI Grok Build CLI as an external sub-agent: headless invocation, `--json-schema` structured output, which model IDs and reasoning-effort levels actually work, silent model fallback, cost and permission control |
| ui-delivery | [`plugins/ui-delivery/skills/ui-delivery/`](plugins/ui-delivery/skills/ui-delivery/SKILL.md) | v0.2.1 · plugin dispatcher; `skills/ui-delivery/` is a compatibility symlink | Route UI work or coordinate journeys, page/state/element traceability, implementation, and real-browser acceptance |
| ui-product-planning | [`plugins/ui-delivery/skills/ui-product-planning/`](plugins/ui-delivery/skills/ui-product-planning/SKILL.md) | v0.2.1 · UI Delivery suite; `skills/ui-product-planning/` is a compatibility symlink | Turn UI goals into ordered user journeys, complete page scope, and traceable required elements |
| ui-ux-architecture | [`plugins/ui-delivery/skills/ui-ux-architecture/`](plugins/ui-delivery/skills/ui-ux-architecture/SKILL.md) | v0.2.1 · UI Delivery suite; `skills/ui-ux-architecture/` is a compatibility symlink | Map journeys to pages, screens, states, interactions, and required elements |
| ui-visual-direction | [`plugins/ui-delivery/skills/ui-visual-direction/`](plugins/ui-delivery/skills/ui-visual-direction/SKILL.md) | v0.2.1 · UI Delivery suite; `skills/ui-visual-direction/` is a compatibility symlink | Compare visual directions and record an authorized choice |
| ui-design-system | [`plugins/ui-delivery/skills/ui-design-system/`](plugins/ui-delivery/skills/ui-design-system/SKILL.md) | v0.2.1 · UI Delivery suite; `skills/ui-design-system/` is a compatibility symlink | Define verifiable visual tokens, component masters, revisions, and usage rules |
| ui-high-fidelity | [`plugins/ui-delivery/skills/ui-high-fidelity/`](plugins/ui-delivery/skills/ui-high-fidelity/SKILL.md) | v0.2.1 · UI Delivery suite; `skills/ui-high-fidelity/` is a compatibility symlink | Produce full visual baselines per page and viewport; prototypes are optional and separate |
| ui-motion-design | [`plugins/ui-delivery/skills/ui-motion-design/`](plugins/ui-delivery/skills/ui-motion-design/SKILL.md) | v0.2.1 · UI Delivery suite; `skills/ui-motion-design/` is a compatibility symlink | Specify purposeful motion and reduced-motion behavior |
| ui-frontend-implementation | [`plugins/ui-delivery/skills/ui-frontend-implementation/`](plugins/ui-delivery/skills/ui-frontend-implementation/SKILL.md) | v0.2.1 · UI Delivery suite; `skills/ui-frontend-implementation/` is a compatibility symlink | Map required elements and components to implementation files and runtime revision |
| ui-visual-qa | [`plugins/ui-delivery/skills/ui-visual-qa/`](plugins/ui-delivery/skills/ui-visual-qa/SKILL.md) | v0.2.1 · UI Delivery suite; `skills/ui-visual-qa/` is a compatibility symlink | Click real user journeys, compare running pages to baselines, and record evidence and verdict |
| ui-visual-walkthrough | `skills/ui-visual-walkthrough/` | Available | Baseline-free screen-by-screen visual audit of a running site: dual-viewport screenshots plus DOM/CSS probes (container boundaries, hover dead zones, font-size census, truncation/overflow), producing a severity-graded issue ledger with inline screenshots |
| preview-annotate | [`skills/preview-annotate/`](skills/preview-annotate/README.md) | Available | Publish a static front-end build as a temporary public link (Cloudflare quick tunnel, no account); reviewers click components on the page to leave comments, and the agent reads and fixes each one |
| seo-geo | [`skills/seo-geo/`](skills/seo-geo/README.md) | Available | SEO and GEO playbook: measure a baseline, run crawl/index, schema and content checklists, research keywords and pick the page type from the SERP first, cover backlinks and off-site mentions plus an end-to-end SOP, a quality gate for programmatic pages and listing on top-ranking directories, the AI-visibility measurement method of the open-source OpenAEO project (MIT: prompt research, competitor discovery, collection, scoring, re-runs) with citation playbooks and per-engine collection notes for China engines, track the conversion funnel, split revenue pages from traffic pages and add performance and trust checks, deliver a ranked gap list with evidence grades and review dates; overseas and China engines kept separate |
| video-craft | [`skills/video-craft/`](skills/video-craft/README.md) | Available | Video production playbook: start from selling points and a logline, run 9 stages from core message to publish, with a script-lock gate before any production and two more gates before any full render, numbered and quantified review lists per stage (154 items, including script-lock criteria, structure, transition and pacing standards from benchmark films, 3D texture criteria and Yonty's line-art brand rules; colour split into three separate routes), a 3D shot guide, a tool table and a failure list |
| image-prompting | `skills/image-prompting/` | v1.0.0 | How to write image-generation prompts: an eight-part framework, how fine to write style and composition, on-image text and reference images, per-model differences, and a look-at-the-image review checklist (no fixed styles or templates) |
| feishu-claude-bot | [`skills/feishu-claude-bot/`](skills/feishu-claude-bot/README.md) | v3.2.2 · Available | Connect your local Claude Code to Feishu (Lark) and WeCom as a group and private chat bot that also runs long background tasks (colleague requests need owner approval; a coordinator dispatches by role templates, each project gets its own sibling agents that keep their context; a verify command gates completion, budget checkpoints and quota alerts, GitHub repos can run in Claude cloud): asks where it runs, which channels and app, persona, speaking style and boundaries, then scaffolds the instance; optional per-group listening mode (reads non-@ messages and decides itself whether to chime in); hooks enforce identity and private paths; includes a cross-session cache check |

## Topic Indexes

Beyond repository standards, `docs/` also serves as a **topic index layer**. Cross-directory content lines get a single index page at `docs/<topic>-map.md`.

Current indexes:

- [`docs/wechat-content-ops-map.md`](docs/wechat-content-ops-map.md) — sole entry point for WeChat Official Account ops, linking the skill, npm package, paid series outline, external wiki concept pages, and governance issues
- [`docs/ui-delivery-map.md`](docs/ui-delivery-map.md) — entry point for the UI Delivery dispatcher, eight stage Skills, handoff contract, sources, and portable plugin build

For WeChat-related tasks, read this index first, then open the concrete files it points to. When adding WeChat-related assets, update the index page.

## GEB Project Doc System

`geb-project-doc-system` helps AI coding agents understand a repository progressively:

- **L1 root guide**: `AGENTS.md` / `CLAUDE.md`
- **L2 folder guide**: module boundaries, files, dependencies, local rules
- **L3 file header**: short `Input / Output / Pos` coordinates for source files

The goal is simple: read the map before reading the whole world.

## Quick Start

## Write-side Contract

GEB is not only a reading order. For a new project, create or update the L1 root guide. For a new or expanded module, create or update the L2 folder guide. For a new source file, test file, important config file, or durable script, add a short L3 header. Documentation is part of the change, so structure changes update L3 -> L2 -> L1 before acceptance.

## User Onboarding Flow

For a first machine-wide rollout, do not install everywhere silently.

Use `scripts/onboard_geb_project_doc_system.py` as the productized entrypoint. It has no writes without --apply. It configures standard agents only, lists plugin runtimes separately, can install a pre-commit hook for confirmed Git projects, and finishes with an acceptance report.

1. First detect local agents and show a detected agent list.
2. Ask the user to choose which agents to configure.
3. Install the Skill and short global prompt only for the selected agents.
4. Build a project candidate list from owned, active repositories.
5. Ask the user to confirm the project candidate list before bulk changes.
6. Produce a digitalization plan, then migrate L1/L2/L3 module by module.
7. Finish with an acceptance report that lists configured agents, upgraded projects, exclusions, validation commands, residual risks, and estimated token savings.

## First-time Bootstrap

For the first use in a project or local agent workspace, start with a read-only inventory instead of writing headers immediately:

1. Classify targets as project repositories, Agent runtime, active sessions, or archives.
2. For mixed workspaces, split content workflows, product subprojects, reference code, generated assets, runtime state, and active source code.
3. For trading, deployment, gateway, or other high-risk runtime paths, create an issue or issue draft before writing docs.
4. Exclude `secrets`, `.env`, `sessions`, `logs`, `cache`, `node_modules`, `venv`, `.claude/worktrees`, generated outputs, browser profiles, and databases.
5. Classify audit findings before action; do not treat them as a to-do list.
6. Pick one small sample project first, then expand to P0 projects.
7. Add or trim L1/L2 before dry-running and applying L3 headers module by module.

Audit a repository:

```bash
python3 skills/geb-project-doc-system/scripts/audit_geb_docs.py /path/to/repo
```

Preview missing file headers:

```bash
python3 skills/geb-project-doc-system/scripts/update_file_headers.py /path/to/repo/safe-module --json
```

Apply headers only after reviewing the sample module boundary; do not run `--apply` directly on a mixed workspace root or runtime root:

```bash
python3 skills/geb-project-doc-system/scripts/update_file_headers.py /path/to/repo/safe-module --apply
```

Install the pre-commit hook:

```bash
skills/geb-project-doc-system/scripts/install_git_hook.sh /path/to/repo
```

## Installation

Run the onboarding wrapper first. It reports by default and writes nothing until the user selects standard agents or projects and passes `--apply`. Plugin/capability runtimes are listed separately and are not treated as standard agents.

```bash
scripts/install_geb_project_doc_system.sh --json
scripts/install_geb_project_doc_system.sh --agents codex,claude --apply
scripts/install_geb_project_doc_system.sh --project /path/to/repo --install-hooks --apply
```

The script handles mechanical work only: detecting entries, linking the Skill, writing the managed snippet, and installing confirmed project hooks. Existing global prompt quality is a semantic review task for the agent, not a script heuristic.

Or link the Skill manually:

```bash
ln -sfn "$(pwd)/skills/geb-project-doc-system" ~/.codex/skills/geb-project-doc-system
ln -sfn "$(pwd)/skills/geb-project-doc-system" ~/.claude/skills/geb-project-doc-system
ln -sfn "$(pwd)/skills/geb-project-doc-system" ~/.grok/skills/geb-project-doc-system
```

Then add a short global rule to `AGENTS.md` / `CLAUDE.md`:

```md
Repository work follows the GEB project documentation standard by default.
Before reading files, load L1/L2/L3 progressively. When writing files,
create or update L1 for new projects, L2 for new modules, and short L3
headers for new source/test/config/script files. After structural changes,
update L3 -> L2 -> L1. Use the `geb-project-doc-system` Skill for
initialization, audit, or migration.
```

Keep global prompts short. Load the Skill when detail is needed.

## Validation

```bash
scripts/check_skill_structure.sh skills/geb-project-doc-system
python3 tests/test_geb_project_doc_system.py
tests/smoke_visual_ppt_deck_builder.sh
scripts/check_skill_structure.sh skills/preview-annotate
scripts/check_skill_structure.sh skills/seo-geo
scripts/check_skill_structure.sh skills/video-craft
python3 tests/test_preview_annotate.py
scripts/check_skill_structure.sh skills/feishu-claude-bot
python3 tests/test_feishu_claude_bot.py
```

## Archived Repositories

Since 2026-10-28, all maintained Skills live in this repository. The old repositories below are archived on GitHub: they are read-only, and their links still work.

| Repository | Note |
|---|---|
| [`dw-skills`](https://github.com/DwDestiny/dw-skills) | Early OpenClaw and news-evidence-screenshot Skills; no longer maintained |
| [`openclaw-personhood-system`](https://github.com/DwDestiny/openclaw-personhood-system) | Duplicate of the package in `dw-skills`; no longer maintained |
| [`codex-visual-ppt-deck-builder`](https://github.com/DwDestiny/codex-visual-ppt-deck-builder) | The Skill itself is maintained here in `skills/visual-ppt-deck-builder/`; demo decks and effect tests stay in the archive |
| [`tacit-knowledge-lens-skill`](https://github.com/DwDestiny/tacit-knowledge-lens-skill) | No longer maintained |
| [`super-design`](https://github.com/DwDestiny/super-design) | No longer maintained |

[`codex-visual-asset-skills`](https://github.com/DwDestiny/codex-visual-asset-skills) (transparent assets and sprite animation) remains a separately maintained repository.

## Acknowledgements and License Boundaries

`geb-project-doc-system` is inspired by Zhao Chunxiang's public discussion of the GEB fractal documentation idea, especially the layered map of L1 root guides, L2 folder guides, and L3 `Input / Output / Pos` file headers.

The implementation also learned from these open-source projects:

- [`Claudate/project-multilevel-index`](https://github.com/Claudate/project-multilevel-index) — MIT License, useful as a reference for full L1/L2/L3 automation.
- [`longranger2/project-doc-bootstrap`](https://github.com/longranger2/project-doc-bootstrap) — MIT License, useful as a reference for `CLAUDE.md` / `AGENTS.md` skill packaging.

The first version of `geb-project-doc-system` is an independent implementation. It is not an official release from those projects and is not endorsed by Zhao Chunxiang or the referenced repositories. If future versions copy, adapt, or merge third-party code, the original copyright notices and license texts must be preserved and the source must be documented in the changelog or release notes.

## License

MIT. See [LICENSE](LICENSE).
