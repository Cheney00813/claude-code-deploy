---
name: rules-v3-skill-routed
description: 规则体系 v3——精简铁律 + Skill 按需路由，107→5 文件，CLAUDE.md 144→52 行
metadata: 
  node_type: memory
  type: project
  activated: 2026-06-15
  originSessionId: d6f598f8-17f8-404e-a280-f8e9200bb74e
---

# Rules v3: 精简核心 + Skill 路由

## 架构

```
CLAUDE.md (52 行) ── 原则总结 + Skill 路由表
    │
    ├── rules/core/ (5 文件, ~80 行总计) ── 始终加载的铁律
    │   ├── communication.md
    │   ├── code-standards.md
    │   ├── security.md
    │   ├── git.md
    │   └── testing.md
    │
    ├── rules-archive/ecc/ (107 文件) ── 按需查阅，不自动加载
    │
    └── Skills (按任务触发) ── 详细 HOW-TO，运行时加载
```

## 核心改动

| 维度 | v2（旧） | v3（新） |
|------|---------|---------|
| 自动加载规则文件 | 107 | 5 |
| CLAUDE.md 行数 | 144 | 52 |
| 规则冲突处理 | 无明确机制 | 内核 > CLAUDE.md > core > memory |
| 语言规则 | 全部加载 | 按需从 archive 读取 |
| 详细指导 | 规则文件内 | Skill 按任务触发 |
| 降级策略 | 无 | 上下文不够时只执行铁律 |

## 优先级链

```
内核协议 (autonomous-evolution-kernel)
  ↓ 覆盖
CLAUDE.md
  ↓ 覆盖
rules/core/ (5 铁律)
  ↓ 覆盖
memory/ (持久事实)
  ↓ 覆盖
rules-archive/ (按需参考)
```

**Why:** 107 个规则文件塞满上下文，导致真正任务空间不足。精简到 5 条铁律 + Skill 按需路由，让模型用更多 token 做实际工作而非读规则。
