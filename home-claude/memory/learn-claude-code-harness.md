---
name: learn-claude-code-harness
description: shareAI-lab/learn-claude-code 20课 Agent Harness 架构总结，Claude Code 内部机制解析
metadata: 
  node_type: memory
  type: reference
  originSessionId: 112503c5-ec8a-423b-aabe-fcbca5d15d93
---

# learn-claude-code — Agent Harness 架构完全解析

**仓库**: `shareAI-lab/learn-claude-code` | **协议**: MIT | **20课渐进式教程**

## 核心哲学

**Agent = Model (智能) + Harness (环境)**。Agency 来自模型训练，Harness 提供工具/知识/权限/上下文管理。

**Agent Loop 是永恒不变的核心**:
```
User → messages[] → LLM → response
                        ├─ tool_use? → 执行工具 → append → 循环
                        └─ end_turn? → 停止
```

## 20课架构全景

### 阶段1: 让 Agent 行动 (s01-s04)
- **s01 Agent Loop**: `while stop_reason=="tool_use"` — 一个循环+一个bash=一个Agent
- **s02 Tool Use**: TOOL_HANDLERS 字典分发 — 循环不变，工具可插拔
- **s03 Permission**: 三层权限管道 — DenyList → RuleEngine → UserApproval
- **s04 Hooks**: 事件驱动 — trigger_hooks 短路约定，非None=阻止

### 阶段2: 处理复杂工作 (s05-s08)
- **s05 TodoWrite**: rounds_since_todo 计数器 — 连续3轮不更新就提醒
- **s06 Subagent**: spawn_subagent 全新 messages[] — 上下文隔离，只返摘要
- **s07 Skill Loading**: 双层注入 — 目录在SYSTEM，内容按需load_skill
- **s08 Context Compact**: 四层级联 — Budget→Snip(L1)→Micro(L2)→Auto(L4)，先廉价后昂贵

### 阶段3: 记忆与恢复 (s09-s11)
- **s09 Memory**: pre_compress 快照 — 压缩前提取记忆，Dream整合去重
- **s10 System Prompt**: json.dumps(sort_keys) 确定性缓存 — 运行时状态驱动组装
- **s11 Error Recovery**: RecoveryState 有状态恢复 — max_tokens升级/429退避/529切换模型

### 阶段4: 长运行任务 (s12-s14)
- **s12 Task System**: Task dataclass + blockedBy DAG — can_start/claim/complete 状态机
- **s13 Background Tasks**: 线程daemon + notification注入 — fire-and-forget，结果找回
- **s14 Cron Scheduler**: 四层架构 — Scheduler→Queue→Processor→Consumer，minute_marker防重复

### 阶段5: 多Agent协作 (s15-s18)
- **s15 Agent Teams**: MessageBus (JSONL+unlink消费) — 文件系统即消息总线
- **s16 Team Protocols**: ProtocolState + request_id 关联 — 请求-响应-匹配三层握手
- **s17 Autonomous Agents**: WORK/IDLE/SHUTDOWN 生命周期 — 自己看板自己认领
- **s18 Worktree Isolation**: wt_ctx 透明路由 — 任务绑worktree，claim绑定/complete解除

### 阶段6: 扩展与集成 (s19-s20)
- **s19 MCP Plugin**: assemble_tool_pool 动态合并 — mcp__server__tool 命名空间
- **s20 Comprehensive**: 所有机制挂一个 while True — 注入→压缩→LLM→HOOK管道→执行→协议

## 关键设计模式

1. **循环不变原则**: agent_loop 结构永远不变，所有扩展通过外部注册
2. **HOOK 短路约定**: trigger_hooks 返回非None = 阻止执行
3. **消费即删除**: MessageBus read_inbox → unlink()，最简单确定性投递
4. **先廉价后昂贵**: SnipCompact(0 API) → MicroCompact(0 API) → AutoCompact(1 API)
5. **快照在压缩前**: pre_compress 保存原始messages再压缩，用于记忆提取
6. **状态驱动组装**: System Prompt / Tool Pool 都从实时状态派生，非硬编码

## 姊妹项目

- **Kode-Agent**: `npm i -g @shareai-lab/kode` — 开源 Coding Agent CLI，支持国产模型
- **kode-agent-sdk**: 嵌入式 Agent SDK
- **claw0**: 常驻型 AI 助手教程（心跳+Cron+IM+记忆+Soul）

See also: [[claude-code-configuration]], [[headroom-context-compression]], [[oh-my-pi-skills]]
