# bzd 个人博客（Astro 极简纯中文版）

参考 `mmguo.dev` 的暖纸墨色极简书刊风格，基于 Astro 静态生成，零多余 JS，自带 `/rss.xml`、`/llms.txt` 与 `/llms-full.txt`。

## 本地预览与构建

```powershell
pnpm dev      # 本地预览：http://localhost:4321
pnpm build    # 生成静态站点到 dist/
```

## 日常写作

- **发文章**：在 `src/content/writings/` 新建 `.md` 文件（可直接从 Obsidian 知识库复制过来，补上 `title / description / date` frontmatter）。
- **发提示词**：在 `src/content/prompts/` 新建 `.md` 文件（写上 `promptText` 字段即可自动渲染带「复制提示词」按钮的卡片）。
- **改署名、简介与项目列表**：编辑 `src/data/site.ts`。

## 部署到 GitHub Pages（免费）

1. 在 GitHub 新建公开仓库 `Bzdbzy.github.io`；
2. 将本目录初始化 Git 并推送到 `main` 分支：
   ```powershell
   git init -b main
   git add -A
   git commit -m "init: personal blog"
   git remote add origin https://github.com/Bzdbzy/Bzdbzy.github.io.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages → Source**，选择 **GitHub Actions**，等待 1 分钟即可通过 `https://bzdbzy.github.io` 访问。
4. 后续买了独立域名时，只需要把 `astro.config.mjs` 和 `src/data/site.ts` 里的 `siteUrl` 改成新域名，并在 GitHub Pages 后台填入 Custom domain 即可。
