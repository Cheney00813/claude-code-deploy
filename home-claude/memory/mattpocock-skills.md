---
name: mattpocock-skills
description: Matt Pocock 的 AI 代理日常工程技能集 — 小而可组合，Ubiquitous Language
metadata: 
  node_type: memory
  type: reference
  originSessionId: 03d7a2d4-b530-424f-afb4-f26a46b544fe
---

# Matt Pocock Skills

- 仓库: https://github.com/mattpocock/skills
- 作者: Matt Pocock (TypeScript 社区大牛，Total TypeScript 创始人)
- 安装: `npx skills add mattpocock/skills --all -y`
- 本地学习: F:/Projects/learned/mattpocock-skills

## 核心理念

**"小、易适配、可组合"** — 直接反对 heavy process（BMAD、Spec-Kit、superpowers）。不拥有流程，而是提供工具。

## 四大失败模式修复

1. **代理没做我要的** → /grill-me /grill-with-docs（对齐会话）
2. **代理太啰嗦** → CONTEXT.md 统一语言（3-4x 效率提升）
3. **代码不能运行** → /tdd + /diagnose（反馈循环）
4. **代码变成泥球** → /improve-codebase-architecture（每天深度改进）

## 最独特的技术: Ubiquitous Language (CONTEXT.md)

这是 Matt 认为"最酷的技术"。每个项目维护一个 CONTEXT.md 术语表：

```
CONTEXT.md = 纯术语表，无实现细节
"materialization cascade" vs "a lesson inside a section is made real"
→ 代理消耗更少 token，生成更一致的命名
```

## 关键 Skills

| Skill | 功能 |
|-------|------|
| grill-with-docs | 挑战计划、锐化术语、更新 CONTEXT.md + ADR |
| improve-codebase-architecture | Deletion test、深度/局部性/杠杆分析、HTML报告 |
| tdd | RED-GREEN-REFACTOR，一次一个垂直切片 |
| diagnose | 复现→最小化→假设→验证→修复→回归测试 |
| to-issues | 将 spec/PRD 分解为可独立获取的 issue |
| zoom-out | 让代理在系统上下文中解释代码 |

## 对我们的影响

- 添加了 CONTEXT.md 统一语言概念到 ECC coding-style
- 添加了 Deletion Test + Module Depth 到 ECC coding-style
- 提供了 "grilling" 作为 spec-driven 之外的对齐替代方案
