---
name: knowledge-map
description: Obsidian知识库使用指南 — 如何高效导航和扩展
metadata: 
  node_type: memory
  type: reference
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# 🗺️ 知识图谱导航

## 如何使用这个知识库

### 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+O` | 快速打开文件 |
| `Ctrl+E` | 切换图谱视图 |
| `Ctrl+P` | 命令面板 |
| `Ctrl+N` | 新建笔记 |
| `[[` | 插入内部链接 |

### 核心链接结构

```
[[Home]]
├── [[Projects]]          ← 所有项目
│   ├── [[douban-spider]]
│   ├── [[github-trending-sticky]]
│   ├── [[desk-cleaner]]
│   ├── [[personal-dashboard]]
│   └── [[policy-watch]]
├── [[Dev-Environment]]   ← 开发环境
│   ├── [[Dev-Tools]]
│   ├── [[ECC-Rules]]
│   ├── [[claude-code-configuration]]
│   └── [[skills-setup]]
├── [[Workflow]]          ← 工作流
│   ├── [[superpowers-workflow]]
│   ├── [[learn-claude-code-harness]]
│   └── [[headroom-context-compression]]
└── [[Knowledge-Map]]     ← 本页
```

### 添加新笔记

1. `Ctrl+N` 新建
2. 复制 `Templates/Project.md` 或 `Templates/Daily.md`
3. 用 `[[链接]]` 把它连接到现有笔记
4. 更新 [[Home|首页]] 的导航

### 图谱视图

按 `Ctrl+E` → 选"本地图谱"，你会看到所有笔记之间的链接关系。节点越大 = 被引用越多。

### 与 Claude Code 联动

这个 vault 的目录就是 `~/.claude/projects/.../memory/`，Claude Code 每次启动会自动读取。你在 Obsidian 里写的笔记，Claude Code 在下次会话中就能引用。

### 扩展建议

- **每日笔记**：每天写一条 `Daily-YYYY-MM-DD.md`，记录工作进展
- **项目深潜**：给每个活跃项目建详细页面（架构、API、决策记录）
- **学习笔记**：RAG 教程、新技术的阅读笔记
- **政策追踪**：[[policy-watch]] 发现的新文件解读
