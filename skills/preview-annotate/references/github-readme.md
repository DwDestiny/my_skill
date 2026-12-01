# 预览 GitHub 上的 README

> 2026-11-26 · yonty-bot 仓库 README 改版时补

目的：发给用户的 trycloudflare 预览页，要跟 GitHub 仓库首页的 README 渲染一致，包括提示框、折叠块、深色换图和页内跳转。

## 步骤

1. 用 GitHub 的接口渲染：`gh api markdown -F text=@README.md -f mode=gfm`。`mode=markdown` 不渲染 `> [!NOTE]` 这类提示框，所以用 `gfm`。
2. `gfm` 是评论区的渲染方式，跟 README 有两处不同，要改回来：
   1. 软换行变成 `<br>`。删掉 `<br>`（例：三个徽章分三行写，会被排成竖的一列）。
   2. `@名字` 变成 GitHub 用户链接，大小写换成那个账号的写法（例：`@assistant` 变成指向真实用户的 `@Assistant`）。把 `class="user-mention"` 的链接换回原文。
3. 接口输出的标题没有 `id`。按 GitHub 的规则补：小写，去掉标点和符号（保留字母、数字、汉字、`-`、`_`、空格），空格换成 `-`，重名的加 `-1`、`-2`。补完核对每个 `href="#…"` 都有对应的 `id`。
4. 套 `github-markdown-css`（jsDelivr 上的 `github-markdown-css@5.8.1`）。`github-markdown.css` 跟随系统配色，`github-markdown-light.css`、`github-markdown-dark.css` 固定配色。页面写成 `<article class="markdown-body">`，最大宽度约 900px。
5. `<picture>` 里的深色 `<source media="(prefers-color-scheme: dark)">` 只跟系统走，页面上的开关切不动。要出固定配色的页面：浅色页删掉这个 `<source>`，深色页把 `media` 改成 `all`。
6. 相对路径的图片把仓库里的素材目录复制到站点目录；文档链接改成 GitHub 上 `blob/main/…` 的地址。
7. 发之前对一遍：用 agent-browser 打开 GitHub 上分支的页面和预览页，展开全部 `<details>`，比较 `article.markdown-body` 的 `innerText` 和链接列表。文字逐字一致、链接只差语言切换这类自己改过的，再发。

## 截图

- GitHub 深色用 `agent-browser --color-scheme dark`。无头 Chrome 的 `--force-dark-mode` 在 GitHub 上不起作用。
- 手机宽度截 390px，桌面截 1280px，中英文各一遍。
