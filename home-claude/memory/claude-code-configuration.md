---
name: claude-code-configuration
description: "Claude Code global configuration setup — CLAUDE.md, .claudeignore, hooks status"
metadata: 
  node_type: memory
  type: project
  originSessionId: 2cfe702f-f555-4bc2-982f-34a1f3ae852f
---

# Claude Code Configuration

**Why:** Built Claude Code best practice configuration for a consistent, efficient development environment. Created 2026-05-31.

## Files Created

| File | Purpose |
|------|---------|
| `~/.claude/CLAUDE.md` | Global preferences: coding style, workflow, communication, IMPORTANT rules |
| `~/.claudeignore` | Excludes node_modules, build artifacts, media, secrets, logs from context |

## Hooks Status

Hooks are **fully managed by the ECC plugin system** (`~/.claude/hooks/hooks.json` — 30+ hooks across all lifecycle events):

| Event | Hooks Active |
|-------|-------------|
| PreToolUse | bash-dispatcher, doc-file-warning, suggest-compact, config-protection, mcp-health-check, gateguard-fact-force, continuous-learning, governance-capture |
| PostToolUse | bash-postflight, quality-gate, design-quality-check, accumulator, console-warn, governance-capture, session-tracker, observe, metrics-bridge, context-monitor |
| Stop | format+typecheck batch, check-console-log, session-end, evaluate-session, cost-tracker, desktop-notify |
| SessionStart | context loader + package manager detection |
| PreCompact | state preservation |
| SessionEnd | lifecycle marker |

**No additional hooks needed** — ECC covers dangerous command blocking, auto-format, quality gates, security checks, and cleanup.

**How to apply:** `~/.claude/CLAUDE.md` is auto-loaded every session. `.claudeignore` filters context. When working on a new project, run `/init` to generate project-level CLAUDE.md then refine it. After adding skills, sync to F drive.

Related: [[skills-setup]] [[f-drive-organization]]
