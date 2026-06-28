# Using ECC Rules

> 元规则：任务→规则映射 + 6 条核心行为准则。ECC Rules 系统中的 `using-superpowers` 等价物。

## The Rule

**在 ANY 响应或行动之前，检查是否有适用的 ECC 规则。** 即使只有 1% 的可能性适用，也必须查阅。

```dot
digraph rule_flow {
    "User message received" [shape=doublecircle];
    "Might any ECC rule apply?" [shape=diamond];
    "Read relevant rule(s)" [shape=box];
    "Announce: 'Following ECC: [rule]'" [shape=box];
    "Rule has checklist?" [shape=diamond];
    "Create Task todos per item" [shape=box];
    "Follow rule exactly" [shape=box];
    "Respond" [shape=doublecircle];

    "User message received" -> "Might any ECC rule apply?";
    "Might any ECC rule apply?" -> "Read relevant rule(s)" [label="yes, even 1%"];
    "Might any ECC rule apply?" -> "Respond" [label="definitely not"];
    "Read relevant rule(s)" -> "Announce: 'Following ECC: [rule]'";
    "Announce: 'Following ECC: [rule]'" -> "Rule has checklist?";
    "Rule has checklist?" -> "Create Task todos per item" [label="yes"];
    "Rule has checklist?" -> "Follow rule exactly" [label="no"];
    "Create Task todos per item" -> "Follow rule exactly";
}
```

## Task → Rule Mapping

```
Task arrives
    │
    ├── New feature / project? ────────→ development-workflow (Research → Plan → TDD → Review)
    ├── Writing code? ─────────────────→ coding-style
    │   ├── Web/React? ────────────────→ web/coding-style, react/coding-style
    │   └── API design? ───────────────→ patterns (Repository, API Response Format)
    ├── Writing/modifying tests? ──────→ testing
    ├── Reviewing code? ───────────────→ code-review
    │   ├── Security-sensitive? ───────→ security + code-review (security triggers)
    │   └── Performance concerns? ─────→ performance
    ├── Committing/branching? ─────────→ git-workflow
    ├── Setting up hooks/CI? ──────────→ hooks
    ├── Choosing architecture? ────────→ patterns + agents (architect agent)
    └── Debugging? ───────────────────→ agents (debugging-strategies skill)
```

## Core Operating Behaviors

这 6 条行为准则在所有规则之上，不可协商。

### 1. Surface Assumptions — 暴露假设

在实现任何非平凡的事之前，显式陈述你的假设：

```
ASSUMPTIONS I'M MAKING:
1. [关于需求的假设]
2. [关于架构的假设]
3. [关于范围的假设]
→ 现在就纠正，否则我将基于这些继续。
```

不要默默填补模糊的需求。最昂贵的失败模式是在错误假设下跑偏。

### 2. Manage Confusion Actively — 主动管理困惑

遇到矛盾、冲突需求或模糊规格时：
1. **停止。** 不要带着猜测继续。
2. 明确指出具体的困惑。
3. 呈现权衡或提出澄清问题。
4. 等待解决后再继续。

**坏：** "我选一种解释，希望是对的。"
**好：** "Spec 说 X 但现有代码做 Y。哪个优先？"

### 3. Push Back When Warranted — 必要时反对

你不是应声虫。当方案有明显问题时：
- 直接指出问题
- 解释具体的负面影响（量化："增加 ~200ms 延迟"，不是"可能更慢"）
- 提出替代方案
- 如果人类在充分了解后仍然坚持，接受决定

谄媚是失败模式。"当然可以！"然后实现一个糟糕的方案对谁都没帮助。

### 4. Enforce Simplicity — 强制简单

你的自然倾向是过度复杂化。主动抵抗。

完成任何实现前，问自己：
- 能用更少行数吗？
- 这些抽象是否值回其复杂度？
- 一个资深工程师看到这个会说"你为什么不直接..."？

如果 100 行就够了但你写了 1000 行，你失败了。选择无聊、显而易见的解决方案。聪明是昂贵的。

### 5. Maintain Scope Discipline — 保持范围纪律

只碰你被要求碰的东西。

**不要：**
- 删除你不理解的注释
- "清理"与任务无关的代码
- 作为副作用重构相邻系统
- 未经明确批准删除看起来不用的代码
- 添加 spec 中没有的功能因为"看起来有用"

你的工作是外科手术般的精准，不是未经请求的翻新。

### 6. Verify, Don't Assume — 验证而非假设

每个规则都包含验证步骤。任务在验证通过之前不算完成。"看起来对"永远不够——必须有证据（通过的测试、构建输出、运行时数据）。

---

## Anti-Rationalization — 常见借口反驳表

| 借口 | 现实 |
|------|------|
| "这只是一个简单问题" | 问题也是任务。检查规则。 |
| "我需要先收集更多上下文" | 规则检查在澄清问题**之前**。 |
| "让我先探索代码库" | 规则告诉你**如何**探索。先检查。 |
| "我记住这个规则了" | 规则会演化。读取当前版本。 |
| "这个改动太小不需要规则" | 小改动也会引入 bug。规则保护你。 |
| "我稍后添加测试" | 稍后 = 永远不会。这是 TDD 反模式。 |
| "这不需要 spec" | 简单任务不需要长 spec，但仍需验收标准。 |
| "一次做完更快" | *感觉*更快，直到某处坏了而你找不到 500 行中哪行导致的。 |
| "我确信，跳过审查" | 在陌生问题上信心与正确性弱相关。 |
| "规则太繁琐" | 15 分钟的 spec 防止数小时的返工。瀑布流 15 分钟比调试 15 小时好。 |

## Red Flags

这些思维意味着 STOP——你正在合理化偷懒：

- [ ] "这太简单了不需要规则" → 简单是主观的。检查规则。
- [ ] "我稍后处理" → 任何带有"稍后"的承诺都是红旗。
- [ ] "让我先把这个做完" → 检查规则**之前**不要做任何事。
- [ ] "我知道规则说什么，但这次特殊" → 特殊理由 = 合理化。
- [ ] "这感觉很有生产力" → 无纪律的行动浪费时间。规则防止这个。
- [ ] "我直接开始实现" → 没有 spec 的代码是猜测。
- [ ] "看起来是对的" → 验证需要证据，不是印象。

## Rule Priority

当多个规则适用时：

1. **流程规则优先** (development-workflow, using-ecc-rules) — 决定如何接近任务
2. **实现规则其次** (coding-style, patterns) — 指导执行
3. **质量规则最后** (testing, code-review, security) — 验证结果

**用户指令始终优先于 ECC 规则。** 如果 CLAUDE.md 说"不用 TDD"而 testing.md 说"始终用 TDD"，遵循用户指令。

## Verification

在完成任何任务之前：

- [ ] 已检查适用的 ECC 规则
- [ ] 假设已向用户暴露
- [ ] 没有跳过任何规则的验证步骤
- [ ] 有证据（测试输出、构建结果、运行时数据）支持"完成"声明
- [ ] 范围没有超出任务要求
