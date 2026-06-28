# Feature Requests

Tooling, capability, and workflow gaps discovered during autonomous work.

## Entry Format

```yaml
---
id: feat-NNN
priority: P0 | P1 | P2 | P3
status: proposed | accepted | implemented | rejected | wont_fix
area: hooks | skills | memory | tools | workflow | observability
pattern_keys: [key1]
recurrence_count: N
first_seen: YYYY-MM-DD
last_seen: YYYY-MM-DD
source_sessions: [session-id-1]
---

# Title

## Motivation
## Proposed Solution
## Alternatives Considered
## Implementation Notes
```

## Acceptance Rules
- P0-P1: immediately evaluate after session
- P2-P3: evaluate when recurrence >= 3
- Rejected features: document why (wont_fix with reasoning)

---
