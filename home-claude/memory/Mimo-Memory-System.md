---
name: mimo-memory-system
description: MiMo Code 四层记忆体系已部署到 Claude Code 项目目录
metadata: 
  node_type: memory
  type: project
  originSessionId: c445d2bd-a5c3-413b-ac46-4d2ee12778d9
---

## 4-Layer Memory System (inspired by MiMo Code)

- **checkpoints/** — 会话状态快照，上下文溢出时自动写入
- **notes/** — 中途草稿笔记，checkpoint 时整合
- **tasks/** — 单任务追踪（progress.md + spec）
- **memory/** — 跨会话持久事实（已存在）

**规则已写入 CLAUDE.md Memory System 部分。** Checkpoint 触发：上下文 80%、长任务每 30 步、会话结束、每 7 天合并。

[[MiMo-Code]] [[headroom]] [[Claude Code Configuration]]

**Why:** MiMo Code 的记忆外包架构证明：不要让模型"记得"记笔记——用工程层面强制执行。
**How to apply:** 长会话时主动创建 `checkpoints/<date>-<topic>.md`，长任务时创建 `tasks/<id>/progress.md`。
