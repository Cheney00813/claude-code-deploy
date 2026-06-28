# Development Workflow

> This file extends [common/git-workflow.md](./git-workflow.md) with the full feature development process.
> Inspired by agent-skills lifecycle and superpowers SDD methodology.

## Feature Implementation Lifecycle

```
DEFINE          PLAN           BUILD          VERIFY         REVIEW          SHIP
┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐
│ Idea │ ───▶ │ Spec │ ───▶ │ Code │ ───▶ │ Test │ ───▶ │  QA  │ ───▶ │  Go  │
│Refine│      │ Tasks│      │ Impl │      │Debug │      │ Gate │      │ Live │
└──────┘      └──────┘      └──────┘      └──────┘      └──────┘      └──────┘
```

## Decision Flow

```dot
digraph workflow {
    rankdir=TB;
    "Task received" [shape=doublecircle];
    "New feature or\nsignificant change?" [shape=diamond];
    "Spec exists?" [shape=diamond];
    "Run Spec-Driven Development\n(PRD → Plan → Tasks)" [shape=box];
    "Research & Reuse\n(gh search, Context7, registries)" [shape=box];
    "Multi-file change?" [shape=diamond];
    "Subagent-Driven\nDevelopment (SDD)" [shape=box style=filled fillcolor=lightblue];
    "Incremental Implementation\n(vertical slices)" [shape=box];
    "TDD (RED→GREEN→REFACTOR)" [shape=box];
    "Code Review\n(code-reviewer agent)" [shape=box];
    "Commit & Push" [shape=doublecircle];

    "Task received" -> "New feature or\nsignificant change?";
    "New feature or\nsignificant change?" -> "Spec exists?" [label="yes"];
    "New feature or\nsignificant change?" -> "Research & Reuse" [label="no - bug/small fix"];
    "Spec exists?" -> "Run Spec-Driven Development\n(PRD → Plan → Tasks)" [label="no"];
    "Spec exists?" -> "Research & Reuse" [label="yes"];
    "Run Spec-Driven Development\n(PRD → Plan → Tasks)" -> "Research & Reuse";
    "Research & Reuse" -> "Multi-file change?";
    "Multi-file change?" -> "Subagent-Driven\nDevelopment (SDD)" [label="yes (3+ files)"];
    "Multi-file change?" -> "Incremental Implementation\n(vertical slices)" [label="yes (2-3 files)"];
    "Multi-file change?" -> "TDD (RED→GREEN→REFACTOR)" [label="no (1 file)"];
    "Subagent-Driven\nDevelopment (SDD)" -> "TDD (RED→GREEN→REFACTOR)";
    "Incremental Implementation\n(vertical slices)" -> "TDD (RED→GREEN→REFACTOR)";
    "TDD (RED→GREEN→REFACTOR)" -> "Code Review\n(code-reviewer agent)";
    "Code Review\n(code-reviewer agent)" -> "Commit & Push";
}
```

## Phase 0: Research & Reuse (MANDATORY)

在任何新实现之前：

- **GitHub 代码搜索优先:** `gh search repos` 和 `gh search code` 查找已有实现
- **库文档其次:** Context7 或主要供应商文档确认 API 行为
- **检查包注册表:** npm、PyPI、crates.io — 优先久经考验的库
- **搜索可适配的实现:** 开源项目解决 80%+ 问题的可 fork/port/wrap
- 优先采用经验证的方法而非从头写新代码

## Phase 1: Spec-Driven Development

**在写代码之前，先写 spec。** Spec 是共享真相源。

Spec 覆盖 6 个核心领域：
1. **Objective** — 构建什么、为什么、用户是谁、成功标准
2. **Commands** — 完整可执行命令（build、test、lint、dev）
3. **Project Structure** — 源码/测试/文档位置
4. **Code Style** — 一个真实代码片段胜过三段描述
5. **Testing Strategy** — 框架、位置、覆盖率、测试层级
6. **Boundaries** — Always/Ask First/Never 三层系统

**保持 Spec 活跃:** Spec 是活文档——决策变更时更新、范围变更时更新、提交到版本控制、PR 中引用。

## Phase 2: Subagent-Driven Development (SDD)

**当实现涉及 3+ 文件时，使用 SDD 模式。**

```dot
digraph sdd {
    rankdir=TB;
    "Read plan, extract tasks,\ncreate TodoWrite" [shape=box];
    "Dispatch implementer\nsubagent per task" [shape=box];
    "Implementer: implement,\ntest, self-review, commit" [shape=box];
    "Dispatch spec compliance\nreviewer subagent" [shape=box];
    "Spec compliant?" [shape=diamond];
    "Fix spec gaps" [shape=box];
    "Dispatch code quality\nreviewer subagent" [shape=box];
    "Code quality approved?" [shape=diamond];
    "Fix quality issues" [shape=box];
    "Mark task complete" [shape=box];
    "More tasks?" [shape=diamond];
    "Final review + finish branch" [shape=doublecircle];

    "Read plan, extract tasks,\ncreate TodoWrite" -> "Dispatch implementer\nsubagent per task";
    "Dispatch implementer\nsubagent per task" -> "Implementer: implement,\ntest, self-review, commit";
    "Implementer: implement,\ntest, self-review, commit" -> "Dispatch spec compliance\nreviewer subagent";
    "Dispatch spec compliance\nreviewer subagent" -> "Spec compliant?";
    "Spec compliant?" -> "Fix spec gaps" [label="no"];
    "Fix spec gaps" -> "Dispatch spec compliance\nreviewer subagent" [label="re-review"];
    "Spec compliant?" -> "Dispatch code quality\nreviewer subagent" [label="yes"];
    "Dispatch code quality\nreviewer subagent" -> "Code quality approved?";
    "Code quality approved?" -> "Fix quality issues" [label="no"];
    "Fix quality issues" -> "Dispatch code quality\nreviewer subagent" [label="re-review"];
    "Code quality approved?" -> "Mark task complete" [label="yes"];
    "Mark task complete" -> "More tasks?";
    "More tasks?" -> "Dispatch implementer\nsubagent per task" [label="yes"];
    "More tasks?" -> "Final review + finish branch" [label="no"];
}
```

**SDD 核心原则:**
- 每个任务分派一个新的子代理（隔离上下文 → 防止上下文污染）
- 两阶段审查：spec 合规 → code quality（先确保做对了，再确保做得好）
- 连续执行，不检查人类进度（除非遇到 BLOCKED）
- 每个任务独立提交（干净的 rollback 点）

**子代理状态处理:**
- `DONE` → 进入 spec 审查
- `DONE_WITH_CONCERNS` → 先读担忧再决定
- `NEEDS_CONTEXT` → 补充上下文后重新分派
- `BLOCKED` → 升级：更多上下文/更强模型/拆分任务/升级给人类

**模型选择:**
- 机械实现（1-2 文件，清晰 spec）→ 便宜模型
- 集成/判断（多文件协调）→ 标准模型
- 架构/设计/审查 → 最强模型

## Phase 3: TDD (Test-Driven Development)

```
RED → GREEN → REFACTOR → Verify 80%+ coverage
```

强制工作流：
1. 先写测试（RED）— 运行 → 应该失败
2. 写最小实现（GREEN）— 运行 → 应该通过
3. 重构（IMPROVE）— 保持测试绿色
4. 验证覆盖率 ≥ 80%

见 [testing.md](./testing.md) 获取完整 TDD 规则。

## Phase 4: Code Review

编写代码后立即使用 **code-reviewer** agent：
- 解决 CRITICAL 和 HIGH 问题
- 尽可能修复 MEDIUM 问题
- 见 [code-review.md](./code-review.md)

## Phase 5: Commit & Push

- 约定式提交格式：`feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:`, `perf:`, `ci:`
- 见 [git-workflow.md](./git-workflow.md)

---

## Common Rationalizations

| 借口 | 现实 |
|------|------|
| "这很简单，不需要 spec" | 简单任务不需要**长** spec。两行 spec 也行。 |
| "我先写代码再写 spec" | 那是文档，不是规格。spec 的价值在于编码**前**强制清晰。 |
| "spec 会拖慢我们" | 15 分钟的 spec 防止数小时的返工。 |
| "需求反正会变" | 这就是 spec 是活文档的原因。过时的 spec 仍比没有好。 |
| "我一次测试完" | Bug 会复合。Slice 1 的 bug 让 Slice 2-5 全错。 |
| "一次做完更快" | *感觉*快直到 500 行中找不到哪行导致的。 |
| "这个重构很小，一起做了" | 重构混入功能让两者都更难审查。分离。 |
| "我稍后添加测试" | 稍后 = 永远不会。写代码之前先写测试。 |
| "我不需要子代理审查" | 新鲜上下文能发现你上下文窗口中看不到的问题。 |
| "代码看起来没问题" | "看起来对"不是验证。需要证据。 |

## Red Flags

- [ ] 开始写代码但没有书面需求
- [ ] 超过 100 行代码未运行测试
- [ ] 在单个 commit 中混合了多个不相关的变更
- [ ] "让我快速加这个"范围蔓延
- [ ] 跳过测试/验证步骤以求更快
- [ ] 各步骤之间构建或测试被破坏
- [ ] 大量未提交的变更积累
- [ ] 在第三个用例要求之前就构建抽象
- [ ] 碰了任务范围之外的文件

## Verification

在完成所有阶段后，确认：

- [ ] Research & Reuse 已完成（GitHub、Context7、注册表已检查）
- [ ] Spec 已写并获人类审核批准（对于新功能/重大变更）
- [ ] 计划已分解为独立可验证的任务
- [ ] 每个任务（如使用 SDD）经历了 spec 合规 + code quality 两阶段审查
- [ ] 所有测试通过（单元 + 集成 + E2E）
- [ ] 构建干净
- [ ] 覆盖率 ≥ 80%
- [ ] Code review 已完成，CRITICAL/HIGH 问题已解决
- [ ] 每个增量都独立测试和提交
- [ ] Commit 消息遵循约定式提交格式
