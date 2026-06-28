# Error Patterns

Structured log of errors encountered during autonomous work, with root causes and resolution patterns.

## Entry Format

```yaml
---
id: err-NNN
priority: P0 | P1 | P2 | P3
status: pending | resolved | wont_fix
error_type: syntax | logic | config | permission | API | network | timeout | build | test
area: code-style | testing | git | security | architecture | tooling | workflow | docs | config
pattern_keys: [key1, key2]
recurrence_count: N
root_cause: "concise description"
resolution_pattern: "proven fix pattern"
first_seen: YYYY-MM-DD
last_seen: YYYY-MM-DD
source_sessions: [session-id-1, session-id-2]
---

# Title

## Root Cause
## Symptoms
## Resolution Pattern
## Prevention
```

## Recurrence Thresholds
- P0 errors: immediate alert, fix within same session
- P1 errors: resolve within 3 sessions
- 3+ recurrences of same pattern_key: auto-promote to CLAUDE.md prevention rule

---
