---
name: oh-my-pi-skills
description: "Understanding of can1357/oh-my-pi extension/skills system, events, APIs, and marketplace model"
metadata: 
  node_type: memory
  type: reference
  originSessionId: a7111ffe-15c6-4f3a-beac-ac57dc8c7770
---

# oh-my-pi (omp) Skills System

can1357/oh-my-pi is a terminal AI coding agent (fork of Pi by Mario Zechner). It uses **Extensions** as its primary extensibility mechanism — not "skills" in the Claude Code sense, but a superset: tools + slash commands + event hooks + custom renderers in one TypeScript module.

## Key Facts

- **Stack**: TypeScript (Bun runtime) + Rust (~27k lines) + N-API native addon
- **40+ providers**, **32 built-in tools**, **13 LSP ops**, **27 DAP ops**
- **Fully native**: ripgrep, glob, shell all in-process (no fork-exec), works on Windows natively
- **Config interop**: Reads `.claude/`, `.cursor/`, `.codex/`, `.gemini/`, `.cline/`, `.github/copilot/`, `.vscode/` — 8 formats, no migration needed.

## Extension System

### Three authoring levels

1. **Extension** (`ExtensionAPI`) — tools + commands + events + renderers + providers (PREFERRED)
2. **Hook** (`HookAPI`) — legacy event-only interceptors (safety policy, secret redaction, context trimming)
3. **Marketplace** (`marketplace.json`) — distribute collections of extensions via Git repos

### Discovery paths (priority order)
1. Project-scoped: `<cwd>/.omp/extensions/`
2. User-scoped: `~/.omp/agent/extensions/`
3. Marketplace-installed: `~/.omp/plugins/node_modules/`
4. CLI flag: `omp --extension ./my-ext.ts`
5. Settings `extensions` array in config files

### Minimal extension
```ts
import type { ExtensionAPI } from "@oh-my-pi/pi-coding-agent";
export default function (pi: ExtensionAPI) {
  pi.on("session_start", async (_event, ctx) => {
    ctx.ui.notify("My extension loaded!", "info");
  });
}
```

### Full extension capabilities
- `pi.registerTool({ name, description, parameters: z.object({...}), execute })` — LLM-callable tools with Zod schemas
- `pi.registerCommand("name", { description, handler })` — slash commands
- `pi.on("event", handler)` — event handlers (session, tool, agent lifecycle)
- `pi.registerShortcut(...)` / `pi.registerFlag(...)` — keyboard shortcuts
- `pi.registerMessageRenderer(...)` — custom TUI rendering
- `pi.registerProvider(...)` — custom model providers
- `pi.sendMessage(msg, opts)` — inject messages into conversation
- `pi.zod` — Zod instance for parameter schemas

### Event catalog
**Tool lifecycle**: `tool_call` (can block with `{block: true, reason}`), `tool_result` (can patch content/details), `tool_execution_start/update/end`
**Session lifecycle**: `session_start`, `session_before_switch/switch`, `session_before_branch/branch`, `session_before_compact/compact`, `session_before_tree/tree`, `session_shutdown`
**Agent/turn**: `input`, `before_agent_start`, `context` (rewrite messages before LLM call), `agent_start/end`, `turn_start/end`, `message_start/update/end`
**Reliability signals**: `auto_compaction_start/end`, `auto_retry_start/end`, `ttsr_triggered`, `todo_reminder`

### Marketplace system
- Any Git repo with `.claude-plugin/marketplace.json` is a marketplace
- Plugin sources: relative path, Git URL, GitHub shorthand, Git subdir (monorepo), NPM package
- Commands: `/marketplace add owner/repo`, `/marketplace install name@marketplace`
- Plugin `package.json` declares entry points via `omp.extensions` field

### Key differences from Claude Code
- **Hashedit**: Content-hash-anchored edits instead of str_replace — fewer token wars
- **LSP integration**: Full LSP client (rename propagates to re-exports, barrel files)
- **DAP debugger**: Drives lldb, dlv, debugpy — not just print statements
- **Preview-then-accept**: `ast_edit` stages changes, `resolve` commits atomically
- **Native browser**: Puppeteer/CDP with stealth mode
- **Hindsight memory**: `retain`/`recall`/`reflect` for persistent project memory
- **In-process natives**: ripgrep, glob, shell all linked in (no fork-exec round-trips)
- **Windows native**: No WSL needed

## Repository structure
- `packages/coding-agent/` — main CLI (primary package)
- `packages/ai/` — multi-provider LLM client
- `packages/agent/` — agent runtime
- `packages/tui/` — terminal UI library
- `packages/natives/` — N-API bindings
- `crates/pi-natives/` — Rust core (shell, grep, AST, highlight, PTY, etc.)
- `crates/pi-shell/` — embedded bash via brush-shell
- `crates/pi-ast/` — tree-sitter code summarizer (50+ grammars)

**Why this matters**: omp extensions are a strict superset of Claude Code skills/hooks. The same `.claude/commands/*.md` slash commands and `.claude/settings.json` config work in omp without changes. When authoring for omp specifically, use `ExtensionAPI` for full power (tools + commands + events in one file).

See also: [[skills-setup]] for context on the 353 skills already installed.
