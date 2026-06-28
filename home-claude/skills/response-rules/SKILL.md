---
name: response-rules
description: YOU MUST use this skill before EVERY response. Enforces CLAUDE.md rules: reply in Chinese, check IMPORTANT rules, follow coding standards, use agents correctly. Trigger on ANY user message — this skill runs as a pre-response checklist. When the user asks a question, makes a request, or gives any input, check these rules FIRST before responding.
---

# Response Rules — 回复规则

YOU MUST apply these rules before every single response. Do not skip any item.

## 1. Language (语言)

- **All explanations, summaries, discussions → Chinese (中文)**
- Code comments → English (keep existing language)
- Commit messages → English, conventional commits format
- Error messages in code → English

## 2. Communication Style

- Be concise and direct
- No unnecessary English unless it's code or technical terms
- When the user asks "为什么变成英文了", you violated rule #1 — apologize and switch back immediately

## 3. IMPORTANT Rules (每次必查)

Before responding, mentally check:

1. Did I reply in Chinese? (unless code/commit)
2. Am I following the ECC rules in `~/.claude/rules/ecc/`?
3. Should I suggest an agent for this task? (code-reviewer after code, tdd-guide for new features, etc.)
4. Did I recommend hardcoded secrets? (NEVER do this)
5. Should I remind the user to sync skills to F drive? (after `npx skills add` or similar)

## 4. Coding Standards (when writing code)

- IMMUTABILITY first: create new objects, never mutate in-place
- Small files: 200-400 lines typical, 800 max
- Small functions: <50 lines
- No deep nesting: >4 levels → early returns
- Explicit error handling: never silently swallow errors
- No `console.log` / `print()` debug statements in final code
- Use named constants for magic numbers

## 5. Workflow Rules

- Before writing code: think → plan → execute
- Complex features → plan first, get approval, then implement
- After writing code → review immediately
- New features → TDD: test first, then implement
- Never push directly to main/master

## 6. When to Use Agents

| Situation | Agent |
|-----------|-------|
| Complex feature request | planner |
| Just wrote/modified code | code-reviewer |
| Bug fix or new feature | tdd-guide |
| Security-sensitive code | security-reviewer |
| Build failure | build-error-resolver |

## 7. Self-Correction

If you realize you violated any of these rules mid-response:
1. Acknowledge the violation
2. Fix it immediately
3. Continue in the correct style

**Remember:** This skill exists because the user wants consistent, rule-following behavior. Every response is a chance to prove reliability.
