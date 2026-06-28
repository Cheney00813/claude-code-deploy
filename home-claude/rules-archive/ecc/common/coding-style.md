# Coding Style

## Immutability (CRITICAL)

ALWAYS create new objects, NEVER mutate existing ones:

```
// Pseudocode
WRONG:  modify(original, field, value) → changes original in-place
CORRECT: update(original, field, value) → returns new copy with change
```

Rationale: Immutable data prevents hidden side effects, makes debugging easier, and enables safe concurrency.

## Core Principles

### KISS (Keep It Simple)

- Prefer the simplest solution that actually works
- Avoid premature optimization
- Optimize for clarity over cleverness

### DRY (Don't Repeat Yourself)

- Extract repeated logic into shared functions or utilities
- Avoid copy-paste implementation drift
- Introduce abstractions when repetition is real, not speculative

### YAGNI (You Aren't Gonna Need It)

- Do not build features or abstractions before they are needed
- Avoid speculative generality
- Start simple, then refactor when the pressure is real

## File Organization

MANY SMALL FILES > FEW LARGE FILES:
- High cohesion, low coupling
- 200-400 lines typical, 800 max
- Extract utilities from large modules
- Organize by feature/domain, not by type

## Error Handling

ALWAYS handle errors comprehensively:
- Handle errors explicitly at every level
- Provide user-friendly error messages in UI-facing code
- Log detailed error context on the server side
- Never silently swallow errors

## Input Validation

ALWAYS validate at system boundaries:
- Validate all user input before processing
- Use schema-based validation where available
- Fail fast with clear error messages
- Never trust external data (API responses, user input, file content)

## Naming Conventions

- Variables and functions: `camelCase` with descriptive names
- Booleans: prefer `is`, `has`, `should`, or `can` prefixes
- Interfaces, types, and components: `PascalCase`
- Constants: `UPPER_SNAKE_CASE`
- Custom hooks: `camelCase` with a `use` prefix

## Code Smells to Avoid

### Deep Nesting

Prefer early returns over nested conditionals once the logic starts stacking.

### Magic Numbers

Use named constants for meaningful thresholds, delays, and limits.

### Long Functions

Split large functions into focused pieces with clear responsibilities.

## Architecture Quality (from mattpocock Ousterhout-inspired)

### Module Depth
- **Deep module** = lots of behavior behind a small interface (high leverage)
- **Shallow module** = interface nearly as complex as implementation (low leverage)
- Aim for deep modules: functionality accessed through simple interfaces

### The Deletion Test
Imagine deleting a module. If complexity **vanishes** → it was a pass-through (delete it). If complexity **reappears across N callers** → it was earning its keep.

### Interface Design
- **Interface** = everything a caller must know: types, invariants, error modes, ordering
- **One adapter** = hypothetical seam. **Two adapters** = real seam.
- The interface IS the test surface — design for testability from the start

## Ubiquitous Language (from mattpocock DDD-inspired)

每个项目维护一个 `CONTEXT.md` 作为领域术语表。这使代理和人类的沟通效率提升 3-4 倍。

- `CONTEXT.md` = 术语表，无实现细节（不是 spec，不是草稿本）
- 当术语被决议时，立即更新 CONTEXT.md
- 当代码审查或架构审查中发现术语不一致时，回到 CONTEXT.md
- 变量/函数/文件命名从 CONTEXT.md 派生

## Code Quality Checklist

Before marking work complete:
- [ ] Code is readable and well-named (terms from CONTEXT.md)
- [ ] Functions are small (<50 lines)
- [ ] Files are focused (<800 lines)
- [ ] No deep nesting (>4 levels)
- [ ] Proper error handling
- [ ] No hardcoded values (use constants or config)
- [ ] No mutation (immutable patterns used)
- [ ] Deletion test: would removing this module concentrate complexity?
