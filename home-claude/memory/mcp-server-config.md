---
name: mcp-server-config
description: MCP 服务器配置记录 — 当前激活、推荐新增、Figma 工作流集成
metadata: 
  node_type: memory
  type: reference
  updated: 2026-06-14
  originSessionId: 1e1ac1ae-5821-4fd6-8c5f-cc94814e5c2a
---

# MCP 服务器配置

## 当前激活 (9 个)

| MCP | 传输 | 工具数 | 用途 |
|-----|------|--------|------|
| **codegraph** | stdio | 8 | 代码智能索引 — 符号搜索、调用图、影响分析 |
| **headroom** | stdio | 2 | 上下文压缩 — 60-95% token 节省 |
| **context7** | stdio | 2 | 实时库文档查询 |
| **playwright** | stdio | 25 | 浏览器自动化 — 截图、交互、测试 |
| **sequential-thinking** | stdio | 1 | 结构化链式推理 |
| **google-workspace** | plugin | 50+ | Gmail/Drive/Docs/Sheets/Calendar |
| **github** 🆕 | stdio | ~20 | GitHub 操作 — PR/Issue/代码搜索 |
| **memory** 🆕 | stdio | ~9 | 知识图谱记忆 — 实体-关系-观察 |
| **figma** 🆕 | HTTP | ~15 | Figma 设计文件读取 |

总工具数：~130。关闭 google-workspace 可减少 50 个工具。

## Figma 工作流

**Skill:** `~/.claude/skills/figma-workflow/SKILL.md`

**流程:** Figma 链接 → 提取设计令牌 → 生成代码 → 审查对齐

**关键调用:**
- `mcp__figma__get_figma_file` — 文件结构
- `mcp__figma__get_figma_file_nodes` — 节点详情
- `mcp__figma__get_figma_file_styles` — 颜色/排版/间距
- `mcp__figma__get_figma_file_components` — 组件库

## 安全注意

- ✅ GitHub PAT 已从 `.claude.json` 移除，改为 Windows 系统环境变量（`setx`）+ `~/.bashrc` 自动注入
- Figma MCP 使用 OAuth HTTP 传输，密钥由浏览器认证
- ⚠️ 当前会话中 token 在工具输出中暴露过，建议 `gh auth refresh` 轮换
