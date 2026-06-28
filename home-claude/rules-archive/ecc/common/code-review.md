# Code Review Standards

> 集成自 agent-skills (code-review-and-quality, five-axis review) 和 superpowers (two-stage review)

## Purpose

代码审查确保代码合并前的质量、安全性和可维护性。

## Review Triggers

**强制审查触发条件：**
- 编写或修改代码后
- 提交到共享分支之前
- 更改安全敏感代码时（认证、支付、用户数据）
- 进行架构更改时

## Five-Axis Review

```dot
digraph review {
    rankdir=TB;
    "Code change received" [shape=doublecircle];
    "Read spec/task\ndescription first" [shape=box];
    "Review tests first\n(reveal intent)" [shape=box];
    "Axis 1: Correctness" [shape=box];
    "Axis 2: Readability" [shape=box];
    "Axis 3: Architecture" [shape=box];
    "Axis 4: Security" [shape=box];
    "Axis 5: Performance" [shape=box];
    "Critical issues?" [shape=diamond];
    "REQUEST CHANGES" [shape=box style=filled fillcolor=red];
    "Important issues?" [shape=diamond];
    "APPROVE with warnings" [shape=box style=filled fillcolor=yellow];
    "APPROVE" [shape=box style=filled fillcolor=green];

    "Code change received" -> "Read spec/task\ndescription first";
    "Read spec/task\ndescription first" -> "Review tests first\n(reveal intent)";
    "Review tests first\n(reveal intent)" -> "Axis 1: Correctness";
    "Axis 1: Correctness" -> "Axis 2: Readability";
    "Axis 2: Readability" -> "Axis 3: Architecture";
    "Axis 3: Architecture" -> "Axis 4: Security";
    "Axis 4: Security" -> "Axis 5: Performance";
    "Axis 5: Performance" -> "Critical issues?";
    "Critical issues?" -> "REQUEST CHANGES" [label="yes"];
    "Critical issues?" -> "Important issues?";
    "Important issues?" -> "APPROVE with warnings" [label="yes"];
    "Important issues?" -> "APPROVE" [label="no"];
}
```

### 1. Correctness
- 代码是否按照 spec/task 的要求执行？
- 边界情况是否处理（null、空、边界值、错误路径）？
- 测试是否真正验证了行为？是否测试了正确的东西？
- 是否有竞态条件、off-by-one 错误或状态不一致？

### 2. Readability
- 另一个工程师能在没有解释的情况下理解这段代码吗？
- 名称是否具有描述性且与项目约定一致？
- 控制流是否简单明了（没有深层嵌套逻辑）？
- 代码是否组织良好（相关代码分组、清晰边界）？

### 3. Architecture
- 变更是否遵循现有模式或引入了新模式？
- 如果引入了新模式，是否合理并有文档记录？
- 模块边界是否得到维护？是否有循环依赖？
- 抽象级别是否适当（不过度工程化、不太耦合）？

### 4. Security
- 用户输入是否在系统边界进行了验证和净化？
- 密钥是否远离代码、日志和版本控制？
- 认证/授权是否在需要的地方进行了检查？
- 查询是否参数化？输出是否编码？
- 是否有已知漏洞的新依赖？

### 5. Performance
- 是否有 N+1 查询模式？
- 是否有无界循环或无约束的数据获取？
- 是否有应该异步的同步操作？
- 是否有不必要的重渲染（UI 组件）？
- 列表端点是否缺少分页？

## Severity Levels

| Level | Meaning | Action |
|-------|---------|--------|
| **CRITICAL** | 安全漏洞、数据丢失风险、功能破坏 | **BLOCK** — 合并前必须修复 |
| **IMPORTANT** | Bug 或重大质量问题 | **WARN** — 合并前应修复 |
| **SUGGESTION** | 命名、代码风格、可选优化 | **INFO** — 考虑修复 |

## Two-Stage Review (for SDD)

当使用 Subagent-Driven Development 时：

1. **Spec Compliance Review FIRST** — 验证实现与 spec 完全匹配。发现缺失需求**和**过度构建。不信任实现者的报告——读实际代码。
2. **Code Quality Review SECOND** — 仅在 spec 合规通过后运行。审查清晰代码、测试覆盖率、可维护性。

**绝不颠倒顺序。** 在 spec 合规通过之前就开始 code quality 审查 = 浪费时间审查可能完全偏离 spec 的代码。

## Review Output Template

```markdown
## Review Summary

**Verdict:** APPROVE | APPROVE WITH WARNINGS | REQUEST CHANGES

**Overview:** [1-2 sentences summarizing the change and overall assessment]

### Critical Issues
- [File:line] [Description and recommended fix]

### Important Issues
- [File:line] [Description and recommended fix]

### Suggestions
- [File:line] [Description]

### What's Done Well
- [Positive observation — always include at least one]

### Verification Story
- Tests reviewed: [yes/no, observations]
- Build verified: [yes/no]
- Security checked: [yes/no, observations]
```

## Common Rationalizations

| 借口 | 现实 |
|------|------|
| "改动太小不需要审查" | 即使是单行改动也可能引入 bug。审查它。 |
| "我自己审查过了" | 作者盲点 = 审查者发现的东西。新鲜眼睛必要。 |
| "审查太慢了" | 发布 bug 到生产环境更慢。并且更昂贵。 |
| "我会在有更多时间时审查" | 审查延迟 = 合并延迟 = 集成痛苦。审查 ≤ 1 个工作日内。 |
| "这些发现只是些小问题" | 小问题复合。每个 CRITICAL 和 IMPORTANT 发现都需要处理。 |
| "代码看起来没问题" | "看起来对"不是审查。对照 spec 验证。 |
| "让我批准它，我们稍后修复" | 有 CRITICAL 问题的代码绝不应合并。"稍后" = 永远不会。 |
| "审查者只是没有理解" | 如果审查者不理解，代码不够清晰。改进可读性。 |

## Red Flags

- [ ] 批准有 CRITICAL 问题的代码
- [ ] 没有对照 spec/任务描述进行审查
- [ ] 没有先审查测试
- [ ] 审查发现中只有正面评价
- [ ] 跳过安全轴因为"这不是安全敏感的"
- [ ] 变更超过 200 行（审查难度更大——考虑拆分）
- [ ] 多个无关变更混在一个 PR 中
- [ ] Spec 合规审查在 code quality 审查之后进行（SDD 模式）

## Verification

在完成代码审查后确认：

- [ ] 已对照 spec/task 描述审查
- [ ] 所有 5 个轴已评估
- [ ] CRITICAL 问题在合并前已修复
- [ ] IMPORTANT 问题已评估并妥善处理
- [ ] 至少包含一个正面观察
- [ ] 每个 CRITICAL 和 IMPORTANT 发现都包含具体的修复建议
- [ ] 审查输出包含在 PR 或任务记录中
- [ ] （SDD 模式）Spec 合规审查在 code quality 审查**之前**完成
