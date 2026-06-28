---
name: ecc-rules-v2-integration
description: ECC Rules v2 升级完成 — 集成 agent-skills + superpowers 最佳实践
metadata: 
  node_type: memory
  type: project
  originSessionId: 03d7a2d4-b530-424f-afb4-f26a46b544fe
---

# ECC Rules v2 升级 — 2026-06-14

## 升级来源
基于 [[agent-skills]] 和 [[superpowers]] 两个项目的深度学习，将最佳实践集成到 ECC Rules 体系。

## 新建文件 (3个)
- `common/using-ecc-rules.md` (164行) — 元规则：任务→规则映射 + 6条核心行为准则 + DOT流程图 + 反合理化表
- `zh/using-ecc-rules.md` (133行) — 中文翻译版
- `common/anti-rationalization-patterns.md` (75行) — 可复用的反合理化模式库

## 升级文件 (4个)
- `common/development-workflow.md` (45→196行) — 添加 SDD 模式、DOT 流程图、反合理化表、红旗信号
- `common/agents.md` (51→125行) — 三层架构、编排模式(含反模式)、反合理化表
- `common/testing.md` (57→122行) — TDD Iron Law、DOT 流程图、反合理化表(10条目)
- `common/code-review.md` (124→162行) — 五轴审查DOT、两阶段审查(SDD)、反合理化表

## 升级 CLAUDE.md
- 添加 1% 规则 (EVEN 1% CHANCE → MUST read rule)
- 添加任务→规则映射表
- 添加 using-ecc-rules 入口指令

## 核心改进
1. **反合理化表** — 每个规则添加常见借口反驳表（从 agent-skills/superpowers 学习）
2. **红旗信号** — 可观察的违反信号（从 superpowers 学习）
3. **DOT 流程图** — 关键决策点的可视化（从 superpowers 学习）
4. **Description Trap 避免** — 元规则 description 只写触发条件不写流程（从 superpowers 学习）
5. **SDD 两阶段审查** — spec合规→code quality（从 superpowers 学习）
6. **TDD Iron Law** — "没有先失败测试的代码不得存在"（从 superpowers 学习）
7. **元规则入口** — using-ecc-rules 作为统一任务→规则路由器（从双方学习）
