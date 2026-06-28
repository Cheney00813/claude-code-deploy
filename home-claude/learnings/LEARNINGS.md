# Learnings

Structured, queryable log of patterns, corrections, and insights extracted from autonomous evolution.

## Entry Format

```yaml
---
id: learn-NNN
priority: P0 | P1 | P2 | P3
status: proposed | accepted | rejected | promoted
area: code-style | testing | git | security | architecture | tooling | workflow | docs | config
pattern_keys: [key1, key2]
recurrence_count: N
confidence: 0.0 - 1.0
first_seen: YYYY-MM-DD
last_seen: YYYY-MM-DD
source_sessions: [session-id-1, session-id-2]
---

# Title

## Context
## Evidence
## Action
```

## Promotion Rules
- **proposed → accepted**: confidence >= 0.5 AND supported by evidence
- **accepted → promoted**: recurrence >= 3 across 2+ distinct sessions in 30 days, confidence >= 0.8
- **accepted → extracted skill**: recurrence >= 5, stable for 60+ days, broadly applicable

---
