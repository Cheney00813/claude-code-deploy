---
name: trending-projects-june-2026
description: 2026年6月 GitHub Trending 4 项目深度学习：agent-skills、system-prompts、mattpocock/skills、SkillSpector
metadata: 
  node_type: memory
  type: reference
  date: 2026-06-13
  projects: 
    - addyosmani/agent-skills (57k★)
    - x1xhlol/system-prompts-and-models-of-ai-tools (140k★)
    - mattpocock/skills (127k★)
    - NVIDIA/SkillSpector (3.8k★)
  originSessionId: 1e1ac1ae-5821-4fd6-8c5f-cc94814e5c2a
---

# 2026年6月 GitHub Trending 4 项目学习笔记

## 1. addyosmani/agent-skills (57k★) — 生产级工程技能

**作者:** Addy Osmani (Google Chrome 工程总监)

### 核心架构

六阶段开发流水线：

```
DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP
/spec    /plan   /build   /test    /review   /ship
```

### 24 个技能

| 阶段 | 技能 | 亮点 |
|------|------|------|
| Define | interview-me, idea-refine, spec-driven-development | 规格驱动：spec→plan→tasks→implement 四门控 |
| Plan | planning-and-task-breakdown | 任务 ≤5 文件，可在一个 session 完成 |
| Build | incremental-implementation, TDD, context-engineering, source-driven, doubt-driven, frontend-ui, api-design | 上下文工程五层模型；怀疑驱动 = 对抗性审查 |
| Verify | browser-testing-with-devtools, debugging-and-error-recovery | Chrome DevTools MCP 深度集成 |
| Review | code-review-and-quality, code-simplification, security-and-hardening, performance-optimization | `/code-simplify` 独立于 review |
| Ship | git-workflow, ci-cd, deprecation, docs, observability, shipping | `/ship` 一键发布 |

### 三个核心创新

**A. Spec-Driven Development (规格驱动开发)**
- 四阶段门控：SPECIFY → PLAN → TASKS → IMPLEMENT
- 每个阶段人类审查后才能进入下一阶段
- 假定立即浮现："ASSUMPTIONS I'M MAKING: 1. 这是 Web 应用…→ 现在就纠正我"
- 模糊需求翻译为具体成功标准："Make the dashboard faster" → "LCP < 2.5s"

**B. Context Engineering (上下文工程)**
- 五层模型：Rules Files → Specs → Source Files → Error Output → History
- "Context starvation"（饥饿）和 "Context flooding"（洪水）都要避免
- 每任务目标 <2000 行聚焦上下文
- MCP 集成表：Context7、Chrome DevTools、PostgreSQL、GitHub

**C. Doubt-Driven Development (怀疑驱动开发)**
- 5 步循环：CLAIM → EXTRACT → DOUBT → RECONCILE → STOP
- 生成"新鲜上下文审查者"，偏向"证伪"而非"验证"
- 跨模型升级：让 Gemini CLI 或 Codex CLI 做第二意见审查
- 最多 3 轮循环，否则升级给人

### 关键设计模式

每个技能统一格式：
```
Overview → When to Use → Process → Common Rationalizations → Red Flags → Verification
```

"Rationalizations"表特别有价值——预判用户会说的借口。

---

## 2. x1xhlol/system-prompts (140k★) — 系统提示词合集

收集了 30+ AI 工具的**实际系统提示词**，包括：
- Claude Code 完整 prompt
- Cursor Agent 多版本 prompt
- Codex CLI prompt
- Devin, Junie, Kiro, Lovable, Manus, NotionAI
- Perplexity, Replit, v0, Windsurf, Xcode

### Claude Code 的核心发现

**Claude Code 原生就是"caveman"！** 其系统提示词明确要求：

```
Tone and style: You should be concise, direct, and to the point.
You MUST answer concisely with fewer than 4 lines of text.
IMPORTANT: You should minimize output tokens as much as possible.
IMPORTANT: You should NOT answer with unnecessary preamble or postamble.
Answer the user's question directly, without elaboration.
One word answers are best. Avoid introductions, conclusions, and explanations.
```

**这意味着：** caveman 技能对 Claude Code 的增益比预期小（模型本身已被要求简洁）。但对我使用的 deepseek 后端来说，deepseek 没有这个原生系统提示词，所以 `/concise` 技能的价值更大。

### 其他有价值发现
- Cursor Agent Prompt 长达数千字，v2.0 引入了"Plan Mode First"
- Devin 的 prompt 强调"read-before-write"模式
- Gemini CLI 的 prompt 包含复杂的权限系统
- Manus 的 Agent Loop 提示词揭示了其多模块架构

---

## 3. mattpocock/skills (127k★) — 实战工程师技能

**作者:** Matt Pocock (全球最知名 TypeScript 教育家)

### 核心理念

"不是 vibe coding——是真正的工程。" 技能小而可组合，不与 GSD/BMAD/Spec-Kit 绑定。

### 关键技能

| 技能 | 用途 |
|------|------|
| grill-me / grill-with-docs | 编码前深度对齐——Agent 主动提问澄清需求 |
| ubiquitous-language | 消除项目术语歧义，建立共享语言 |
| diagnose | 诊断问题，HITL (human-in-the-loop) 模式 |
| tdd | TDD 深度模块：接口设计、mocking、重构 |
| prototype | 快速原型：逻辑 + UI 分离 |
| improve-codebase-architecture | 架构改善：HTML 报告、接口设计、语言特定 |
| design-an-interface | 接口设计（已弃用，合并到 grill-with-docs） |

### 与 agent-skills 的对比

| 维度 | agent-skills | mattpocock/skills |
|------|-------------|-------------------|
| 风格 | 全面、系统化 | 小而精、可组合 |
| 哲学 | 规格驱动、门控流程 | 工程师自主、技能即工具 |
| 强项 | 全生命周期覆盖 | 对齐（grill）+ 诊断（diagnose）|
| 适用场景 | 大型团队、严格流程 | 个人开发、灵活适应 |

---

## 4. NVIDIA/SkillSpector (3.8k★) — AI 技能安全扫描器

### 核心能力

- **64 个漏洞模式**，16 个类别
- 双阶段分析：快速静态分析 + 可选 LLM 语义评估
- OSV.dev 实时 CVE 查询
- 多输出格式：Terminal, JSON, Markdown, SARIF

### 16 个漏洞类别

prompt injection, data exfiltration, privilege escalation, supply chain, excessive agency, output handling, system prompt leakage, memory poisoning, tool misuse, rogue agent, trigger abuse, dangerous code (AST), taint tracking, YARA signatures, MCP least privilege, MCP tool poisoning

### 关键洞察

研究显示：**26.1% 的技能包含漏洞，5.2% 显示可能的恶意意图**。这对我的 353 个技能来说是个警钟。

### 检测流程

```
输入(SKILL.md) → 静态分析(64 patterns) → LLM 语义评估(可选) → 风险评分(0-100) → 报告
```

---

## 学到的新能力总结

| 能力 | 来源 | 描述 |
|------|------|------|
| **规格驱动开发** | agent-skills | spec→plan→tasks→implement 四门控 |
| **假设浮现** | agent-skills | 编码前列出所有隐含假设，让用户纠正 |
| **上下文工程五层模型** | agent-skills | Rules→Spec→Source→Error→History |
| **怀疑驱动开发** | agent-skills | 对抗性审查，偏"证伪"而非"验证" |
| **Gated Workflow** | agent-skills | 每阶段人类审查门控 |
| **Claude 原生简洁提示词** | system-prompts | 发现 Claude Code 已被要求简洁输出 |
| **对齐优先** | mattpocock | grill-me: 编码前深度提问，消除误解 |
| **共享语言** | mattpocock | CONTEXT.md 消除项目术语歧义 |
| **技能安全审计** | SkillSpector | 64 模式扫描，26% 技能有漏洞 |
