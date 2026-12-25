---
title: 把多机 AI 配置从 1555 行精简到单源明文同步
subtitle: 一次做减法的重构记录：去掉 backup.zip、理顺 CC-Switch 与 Skills 的边界
description: 拆解旧版跨电脑 AI 配置备份工具的 6 个硬伤，改用 CC-Switch 单源 + 明文 Git 同步后，扫描耗时从 18 秒降到 4 秒内。
date: 2026-12-26
tags:
  - 工具链
  - 工程重构
---

之前为了在几台电脑之间同步 Claude Code、Codex、omp 和 CC-Switch 的配置，写过一个 1555 行的 Python Tkinter 小工具：把 5 个目录打包进单个 `backup.zip`，再推到私有 Git 仓库。

用了一阵子，总觉得哪里别扭。仔细排查了一次，才发现问题全出在「补丁叠补丁」的架构上。

## 旧方案查出的几个硬伤

- **二进制压缩包进 Git**：单个 `backup.zip` 涨到 23.8 MB，几次提交下来 `.git` 目录直接膨胀到 137 MB，还完全没法 `git diff` 看改动。
- **删除同步的幽灵文件**：打包时会把旧 ZIP 里的历史成员原样拷回去，本机删掉的旧 Skill 和历史 SQL 导出永远清不掉。
- **核心配置反而漏备**：规则里漏掉了 `claude/settings.json`、`codex/config.toml`、`codex/rules` 和 `~/.cc-switch/skills`。
- **Skills 链接源分裂**：同一批 Skill 同时在 `.agents`、`.codex`、`.claude` 出现实体副本，一次健康检查爆出上千条差异，耗时 18 秒。

## 换一种思路：先厘清 CC-Switch 的真实边界

直接查完 CC-Switch 导出的 `.sql` 才彻底明白一件事：

- **`.sql` 里有**：全部模型供应商与 Key、代理配置、全局提示词、MCP 配置，以及 Skills 的元数据登记表（来源与各端启用开关）。
- **`.sql` 里没有**：Skill 的文件本体（`SKILL.md` 和脚本），以及 Tern、Codex rules、hooks、插件清单等客户端外围配置。

## 做减法后的新结构

旧版打上 Git 标签 `legacy-zip-v1` 留档后，整个仓库只留下一个不到 500 行的纯标准库 `sync.py`、一份声明式 `manifest.json` 和一个 4 选项交互菜单入口 `AI配置同步.cmd`：

```text
AI_CONFIG/
├── cc-switch/export.sql   # 自动抓取最新 1 份导出覆盖保存
├── skills/                # 单源镜像 ~/.cc-switch/skills（零幽灵文件）
├── configs/               # Tern / Codex / Claude / omp 散装明文配置
└── plugins-lock.json      # 新电脑插件重装命令清单
```

去掉压缩包和 GUI 历史包袱后，全量备份、差异对比和健康检查加起来不到 4 秒，每次提交也只剩几 KB 的纯文本 diff。

---

**反思**：工具越写越重的时候，往往不是缺功能，而是没把「谁是唯一数据源（SSOT）」先想清楚。
