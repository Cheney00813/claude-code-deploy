---
name: claude-code-config
description: Claude Code最佳实践配置 — CLAUDE.md + ECC Rules + Settings
metadata: 
  node_type: memory
  tags: 
    - claude-code
    - config
    - best-practices
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# Claude Code Config

**GitHub**: [Cheney00813/claude-code-config](https://github.com/Cheney00813/claude-code-config)
**Local**: `C:/Users/Administrator/claude-code-config/`
**Status**: ✅ Published

## Contents

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Global preferences, language rules, workflow |
| `.claudeignore` | Files excluded from context |
| `rules/` | ECC rule system (20 languages) |
| `settings.json` | Hook configs, marketplace, plugins |

## Key Config Decisions

- DeepSeek v4-pro as primary model (via `ANTHROPIC_BASE_URL`)
- ECC common + zh + web + python + typescript rules
- 458 skills from 9 marketplaces
- 30+ lifecycle hooks (Clawd on Desk integration)
- Auto-memory enabled with 9 persistent memories

## Related

- [[claude-code-configuration|Config Details (Memory)]]
- [[Dev-Environment|Dev Environment]]
- [[Skills/Skills-Hub|Skills Graph]]
- [[Workflow|Workflow]]
- [[Projects|All Projects]]
