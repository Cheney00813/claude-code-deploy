# Agent Orchestration

> 集成自 agent-skills (Persona+Skill+Command 三层) 和 superpowers (SDD + 两阶段审查)

## Available Agents

位于 `~/.claude/agents/`：

| Agent | Role | When to Use |
|-------|------|-------------|
| planner | Implementation planning | Complex features, refactoring |
| architect | System design | Architectural decisions |
| tdd-guide | Test-driven development | New features, bug fixes |
| code-reviewer | Code review | After writing code |
| security-reviewer | Security analysis | Before commits, auth/payment code |
| build-error-resolver | Fix build errors | When build fails |
| e2e-runner | E2E testing | Critical user flows |
| refactor-cleaner | Dead code cleanup | Code maintenance |
| doc-updater | Documentation | Updating docs |

## Three-Layer Architecture

```
┌─────────────────────────────────────────────┐
│  ECC Rules (common/)  → 用户入口 / 编排层    │  The WHEN
│  using-ecc-rules → development-workflow     │
├─────────────────────────────────────────────┤
│  Agents              → 角色 + 视角 + 输出    │  The WHO
│  code-reviewer / security-reviewer / ...    │
├─────────────────────────────────────────────┤
│  Language Rules      → 工作流 + 步骤         │  The HOW
│  testing.md / coding-style.md / ...         │
└─────────────────────────────────────────────┘
```

**组合规则:** ECC 规则是编排者。Agent 只负责单一视角。Agent 不调用其他 Agent。

## Orchestration Patterns

```dot
digraph orchestration {
    "Task received" [shape=doublecircle];
    "Single perspective\non single artifact?" [shape=diamond];
    "Direct agent invocation" [shape=box];
    "Independent sub-tasks?" [shape=diamond];
    "Parallel fan-out\n(multiple agents concurrently)" [shape=box style=filled fillcolor=lightblue];
    "Sequential agents\n(user-driven pipeline)" [shape=box];

    "Task received" -> "Single perspective\non single artifact?";
    "Single perspective\non single artifact?" -> "Direct agent invocation" [label="yes"];
    "Single perspective\non single artifact?" -> "Independent sub-tasks?" [label="no"];
    "Independent sub-tasks?" -> "Parallel fan-out\n(multiple agents concurrently)" [label="yes"];
    "Independent sub-tasks?" -> "Sequential agents\n(user-driven pipeline)" [label="no"];
}
```

### Pattern 1: Direct Invocation (default)
```
user → code-reviewer → report → user
```
适用：单个视角、单个产物。例如："Review this PR"

### Pattern 2: Parallel Fan-Out
```
                    ┌─→ code-reviewer    ─┐
/ship → fan out  ───┼─→ security-reviewer ─┤→ merge → go/no-go
                    └─→ tdd-guide        ─┘
```
适用：独立子任务、需要并行加速。在单个消息中发出**多个 Agent tool call**以实现真正的并行。

### Pattern 3: Sequential Pipeline
```
user runs:  spec → plan → build → test → review → ship
```
适用：有依赖关系的步骤，人类判断在步骤之间增加价值。

### ANTI-PATTERNS (禁止)
- ❌ **Router Agent** — 决定调用哪个 Agent 的 Agent（路由层无价值）
- ❌ **Agent 调用 Agent** — 一个 Agent 内部调用另一个（失去上下文）
- ❌ **深层 Agent 树** — 多层嵌套的 Agent 调用链

## Immediate Agent Usage

无需用户提示：
1. 复杂功能请求 → 使用 **planner** agent
2. 刚编写/修改的代码 → 使用 **code-reviewer** agent
3. Bug 修复或新功能 → 使用 **tdd-guide** agent
4. 架构决策 → 使用 **architect** agent

## Subagent-Driven Development Agents

当使用 SDD 模式时，每个任务分派两阶段审查：
1. **Spec Compliance Reviewer** — 验证实现与 spec 完全匹配（先审查）
2. **Code Quality Reviewer** — 验证代码质量、测试覆盖率、可维护性（后审查）

每个审查者使用 `general-purpose` agent + 特定 prompt template。

## Anti-Rationalization

| 借口 | 现实 |
|------|------|
| "这个改动很小，不需要审查" | 即使是单行改动也可能引入 bug。审查它。 |
| "让我先把这些全改了再审查" | 堆积审查债务。每次增量后审查。 |
| "我一个人能审查" | 新鲜上下文能发现你盲区中的问题。 |
| "审查者只会挑小毛病" | 只有在审查范围不明确时才会。使用具体的 prompt。 |
| "太贵了/太慢了" | 在生产中调试一个错误的 commit 更贵。审查是受控的；bug 不是。 |
| "我先让审查者看看，然后让另一个审查者再看看" | 并行 fan-out，不要顺序。让它们同时运行。 |

## Red Flags

- [ ] 跳过对多文件变更的审查
- [ ] 在没有 spec 的情况下分派实现 agent
- [ ] 让一个 agent 的输出直接作为另一个 agent 的输入而没有人类检查
- [ ] Agent 调用另一个 agent（违反编排规则）
- [ ] 审查发现 CRITICAL 问题而不修复就继续

## Verification

在完成 agent 编排后确认：

- [ ] 为任务选择了正确的 agent(s)
- [ ] 如果使用了多个 agent，它们并行运行（独立任务）或正确排序（有依赖的任务）
- [ ] 没有 agent 调用另一个 agent
- [ ] 审查输出得到了适当处理（CRITICAL 已修复，HIGH 已评估）
- [ ] 最终结果已向人类综合呈现
