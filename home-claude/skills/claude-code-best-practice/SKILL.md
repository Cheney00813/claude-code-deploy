---
name: claude-code-best-practice
description: |
  Claude Code 最佳实践权威参考。当用户询问 Claude Code 的用法、最佳实践、配置优化、
  skills/agents/commands/hooks/memory 怎么用、settings.json 配置、MCP 服务器设置、
  工作流编排、如何"用好" Claude Code 时使用此 skill。也适用于需要查 Claude Code
  功能边界、最新特性、性能调优等场景。
allowed-tools:
  - Read
  - Bash
---

# Claude Code Best Practice

来自 [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) 的精华汇编。

> GitHub trending #1 · from vibe coding to agentic engineering

## 结构

```
claude-code-best-practice/
├── SKILL.md                         ← 你在这里
└── references/
    ├── claude-skills.md             ← Skills 设计最佳实践
    ├── claude-subagents.md          ← 子代理设计最佳实践
    ├── claude-commands.md           ← 命令设计最佳实践
    ├── claude-memory.md             ← Memory/CLAUDE.md 最佳实践
    ├── claude-settings.md           ← settings.json 完整配置指南
    ├── claude-mcp.md                ← MCP 服务器配置最佳实践
    ├── claude-power-ups.md          ← Power-ups / 增强功能
    └── claude-cli-startup-flags.md  ← CLI 启动参数完整参考
```

## 快速索引

根据用户问题，读取对应的参考文件：

| 问题领域 | 读取文件 |
|----------|----------|
| Skill 怎么写、如何触发、目录结构 | `references/claude-skills.md` |
| 子代理如何分工、何时用 agent | `references/claude-subagents.md` |
| 命令设计、slash command 怎么写 | `references/claude-commands.md` |
| CLAUDE.md、memory、rules 怎么组织 | `references/claude-memory.md` |
| settings.json 权限/模型/hooks/样式 | `references/claude-settings.md` |
| MCP 服务器添加、调试、安全 | `references/claude-mcp.md` |
| Power-ups、增强功能有哪些 | `references/claude-power-ups.md` |
| 启动参数、环境变量、CLI flag | `references/claude-cli-startup-flags.md` |

## 核心理念

### 1. Skills（技能）
- 每个 skill 目录必须包含 `SKILL.md`，含 YAML frontmatter（name + description）
- description 是唯一触发机制——要包含"何时使用"的完整描述
- 资源按需加载（scripts/ 不加载到上下文，references/ 按需加载）
- SKILL.md 控制在 500 行以内

### 2. Subagents（子代理）
- 用于独立任务、并行执行、多视角分析
- 每种 agent 类型有专门的工具集和系统提示
- 适合 code review、security audit、探索代码库等场景

### 3. Commands（命令）
- 放在 `.claude/commands/<name>.md` 下
- 用 `/name` 调用
- 可以有参数、可以调用 workflow

### 4. Memory（记忆）
- 层级：CLAUDE.md → `.claude/rules/` → `~/.claude/rules/` → project memory
- Auto memory 自动记录非显而易见的事实
- Rules 定义标准、Skills 教做法

### 5. Settings
- 权限管理：`allowedTools`、`permissions`
- 模型配置：`model`、各子代理的 model override
- Hooks：PreToolUse / PostToolUse / Stop / SessionStart
- Output styles、keybindings、statusline

### 6. MCP
- 支持 stdio / SSE / HTTP / WebSocket 传输
- 可配置项目级 `.mcp.json` 或全局 `settings.json`
- 第三方 MCP 需权限审批

## 相关资源

- 官方文档: https://code.claude.com/docs
- 源仓库: https://github.com/shanraisshan/claude-code-best-practice
- Prompt Engineering 教程: https://github.com/anthropics/prompt-eng-interactive-tutorial
- 官方 Skills: https://github.com/anthropics/skills
