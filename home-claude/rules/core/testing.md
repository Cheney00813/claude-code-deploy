# Testing — The Iron Law

## NO CODE WITHOUT A FAILING TEST FIRST

```
RED → GREEN → REFACTOR → Verify 80%+
```

## Workflow
1. Write failing test (RED)
2. Write minimal implementation (GREEN)
3. Refactor (IMPROVE) — keep green
4. Verify coverage ≥ 80%

## Test Types (all required)
1. Unit Tests — individual functions/components
2. Integration Tests — API endpoints, database
3. E2E Tests — critical user flows

## Structure (AAA)
```typescript
test('describes behavior under test', () => {
  // Arrange
  // Act
  // Assert
})
```

## Anti-Patterns
- ❌ Testing implementation details
- ❌ Shared mutable state between tests
- ❌ Testing third-party code
- ❌ `test.skip` without tracking issue
- ❌ Code before test (violates TDD)

> Detail: use `tdd` or `agent-skills:test-driven-development` skill
