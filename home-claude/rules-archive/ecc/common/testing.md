# Testing Requirements

> 集成自 agent-skills (test-driven-development, testing-patterns) 和 superpowers (TDD Iron Law)

## Minimum Test Coverage: 80%

测试类型（全部必需）：
1. **Unit Tests** — 单个函数、工具、组件
2. **Integration Tests** — API 端点、数据库操作
3. **E2E Tests** — 关键用户流程

## Test-Driven Development — The Iron Law

```
NO CODE WITHOUT A FAILING TEST FIRST
```

```dot
digraph tdd {
    rankdir=LR;
    "Write failing test" [shape=box];
    "Run test — FAILS" [shape=box];
    "Write minimal\nimplementation" [shape=box];
    "Run test — PASSES" [shape=box];
    "Refactor\n(keep green)" [shape=box];
    "Verify coverage\n≥ 80%" [shape=diamond];
    "Commit" [shape=doublecircle];

    "Write failing test" -> "Run test — FAILS";
    "Run test — FAILS" -> "Write minimal\nimplementation";
    "Write minimal\nimplementation" -> "Run test — PASSES";
    "Run test — PASSES" -> "Refactor\n(keep green)";
    "Refactor\n(keep green)" -> "Verify coverage\n≥ 80%";
    "Verify coverage\n≥ 80%" -> "Commit" [label="yes"];
    "Verify coverage\n≥ 80%" -> "Write failing test" [label="no — add tests"];
}
```

### 强制工作流：
1. **先写测试（RED）** — 运行 → 应该失败
2. **写最小实现（GREEN）** — 运行 → 应该通过。写刚好够通过测试的代码，不多写
3. **重构（IMPROVE）** — 保持测试绿色。只在测试通过后改进代码
4. **验证覆盖率（80%+）** — 不够就加测试

## Test Structure (AAA Pattern)

```typescript
test('calculates similarity correctly', () => {
  // Arrange
  const vector1 = [1, 0, 0]
  const vector2 = [0, 1, 0]

  // Act
  const similarity = calculateCosineSimilarity(vector1, vector2)

  // Assert
  expect(similarity).toBe(0)
})
```

### Test Naming

使用描述行为的名词：

```typescript
test('returns empty array when no markets match query', () => {})
test('throws ValidationError when title is empty', () => {})
test('falls back to substring search when Redis is unavailable', () => {})
```

## Test Anti-Patterns

| Anti-Pattern | Problem | Better Approach |
|---|---|---|
| Testing implementation details | Breaks on refactor | Test inputs/outputs |
| Snapshot everything | No one reviews snapshot diffs | Assert specific values |
| Shared mutable state | Tests pollute each other | Setup/teardown per test |
| Testing third-party code | Wastes time, not your bug | Mock the boundary |
| Skipping tests to pass CI | Hides real bugs | Fix or delete the test |
| Using `test.skip` permanently | Dead code | Remove or fix it |
| Overly broad assertions | Doesn't catch regressions | Be specific |
| No async error handling | Swallowed errors, false passes | Always `await` async tests |

## Common Rationalizations

| 借口 | 现实 |
|------|------|
| "这太简单了不需要测试" | 简单的代码也会出错。30 秒写一个测试。 |
| "我写完代码再加测试" | 测试写在代码之后只是验证"代码做了什么"而非"代码应该做什么"。 |
| "我手动测试过了" | 手动测试不可重复。机器不会忘记步骤。 |
| "测试会拖慢开发" | 测试加速开发——你花更少时间调试。 |
| "覆盖率 80% 太严格" | 80% 是最低标准，不是目标。目标是足够的信心。 |
| "这个测试太难写了" | 难写的测试 = 设计有问题的代码。重构。 |
| "重构时我会加测试" | 没有测试的重构不是重构——是赌博。 |
| "测试之后加能达到同样目的" | 测试之后 = "代码做了什么？" 测试之前 = "代码应该做什么？" |
| "我不需要看它失败" | 如果你没看到测试失败，你不知道它是否测试了正确的东西。 |
| "先写测试是形式主义" | 违反 TDD 规则的字面意思就是违反其精神。 |

## Red Flags

- [ ] 在测试之前写实现代码
- [ ] "我已经手动测试过了"
- [ ] "测试在之后加能达到同样目的"
- [ ] "这是关于精神而非仪式"
- [ ] "这次不一样因为..."
- [ ] 任何带有"稍后"的测试承诺
- [ ] `test.skip` 没有对应的 issue 追踪

**所有这些都意味着：删除代码。用 TDD 重新开始。**

## Verification

在标记任务完成之前：

- [ ] 每个新功能/行为都先写了失败的测试
- [ ] 所有测试通过（单元 + 集成 + E2E）
- [ ] 覆盖率 ≥ 80%
- [ ] 测试遵循 AAA 模式
- [ ] 测试名称描述了被测试的行为
- [ ] 没有 `test.skip` 除非有对应的 issue 追踪
- [ ] Mock 只在系统边界使用（数据库、HTTP、文件系统、外部 API）
- [ ] 没有测试实现细节——只测试输入/输出
