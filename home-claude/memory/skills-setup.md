---
name: skills-setup
description: Installed Claude Code skills repos and key file-handling skill capabilities
metadata: 
  node_type: memory
  type: project
  originSessionId: 277ddc53-1057-4ef5-b685-8c3c9f9f374e
---

# Skills Setup

**Why:** Built up a comprehensive skills library for daily development work.

## Installed Repos

| Repo | Skills |
|---|---|
| anthropics/skills | 18 (office, design, API, mcp-builder, etc.) |
| mattpocock/skills | 14 (diagnose, tdd, code-review, triage, etc.) |
| obra/superpowers | 14 (brainstorming, systematic-debugging, subagent-driven-dev, etc.) |
| forrestchang/andrej-karpathy-skills | 1 (karpathy-guidelines) |
| garrytan/gstack | 28 (virtual engineering team) |
| wshobson/agents | 146 (comprehensive dev/ops/security) |
| ariadoss/superskills | bundled gstack + superpowers + custom |
| julianobarbosa/claude-code-skills | 55+ (Python/DevOps/K8s/Azure) |
| laolaoshiren/claude-code-skills-zh | 19 (Chinese dev tools) |
| FridrichMethod/awesome-skills | FAILED (repo too large, network reset) |

**Total: 435 skills** (2026-06-01 新增6个技能包 +89个技能: sdd, academic-research, correctless, claude-code-java, baoyu-skills, engineering-best-practices).

**Recent cleanup (2026-06-01):**
| 删除 | 原因 |
|------|------|
| git-advanced-workflows | 是 git 的裁剪版 |
| systematic-debugging | 与 debug 逐字相同 |
| test-driven-development | 与 tdd 逐字相同 |
| write-plan | 与 writing-plans 几乎相同 |
| finish-branch | 是 finishing-a-development-branch 的旧版 |
| gitops-workflow | 是 gitops-principles 的子集 |
| worktrees | 第3个 worktree 技能, 有 bug |
| python-code-style | writing-python 已替代 |
| python-type-safety | writing-python 已替代 |

**冲突修复:** commit 技能移除了 `--no-verify` 指令，与 block-no-verify-hook 保持一致。

## ⚠️ F Drive Sync Rule (每次学习新技能必须执行)

**每学习/安装一个新 skill 后，必须立即同步到 F 盘！**

```bash
# 同步到 F 盘（增量复制，跳过相同文件）
cp -ruv ~/.agents/skills/* /f/skills/

# 如果 skill 装在 .claude/skills/ 而非 .agents/skills/，也要复制
cp -ruv ~/.claude/skills/* ~/.agents/skills/
cp -ruv ~/.agents/skills/* /f/skills/
```

**为什么：** F:\skills\ 是权威备份，防止本地 skills 丢失后可快速恢复。

## F Drive Canonical Backup

**`F:\skills\` is the canonical backup location** for all skills. Contains a flat directory of all skill folders.

**Sync procedure:** When skills are added/updated via `npx skills add`, `/plugin install`, or equivalent:
1. If skill installed to `~/.claude/skills/`, copy to `~/.agents/skills/` first
2. Copy all from `~/.agents/skills/` to `F:\skills\`: `cp -ruv ~/.agents/skills/* /f/skills/`
3. Remove stale artifacts (zip files, temp dirs) from `F:\skills\`

**F Drive cleanup (2026-05-31):**
- Removed `F:\skills-temp\` (empty, redundant)
- Removed `F:\skills\skills-all.zip` (47MB archive, extracted skills already in place)
- Removed `F:\skills\temp\` (empty)
- Removed `F:\gsap-skills\` (stale git clone, GSAP skills already installed in main dir)
- F drive now clean: 12 items, with `skills/` as the primary data store

**How to apply:** When suggesting skills, reference installed ones first. When updating skills, sync to F drive. FridrichMethod is mostly bio/academic — not worth retrying for general dev work.

## Key File-Handling Skills (detailed knowledge learned)

- **docx**: docx-js for creation, pypandoc+XML for editing, tracked changes, TOC, tables
- **pdf**: pypdf for merge/split, pdfplumber for text/tables, reportlab for creation
- **pptx**: pptxgenjs for creation, python-pptx for editing, 10 color palettes, design anti-patterns
- **xlsx**: openpyxl with formulas (never hardcode), financial color coding, must run recalc.py
- **markitdown**: Microsoft file-to-markdown converter, supports 15+ formats
- **repomix**: codebase-to-AI packing, Tree-sitter compression (70% token savings), MCP server
- **notebooklm**: Google NotebookLM automation — podcasts, videos, slides, quizzes, flashcards
- **log-analyzer**: log format detection, error clustering, frequency analysis, root cause reports
- **env-manager**: .env scanning, dead config detection, framework prefix awareness
- **canvas-design**: design philosophy → visual artifacts pipeline
