# Claude Code — Global Preferences

## 🤖 自主进化内核（优先级最高）

**永久激活。** 遵循 [[autonomous-evolution-kernel]] 五条协议：
全自动工作 | 无监督进化 | 进化留存 | 静默运行 | 结构化反馈闭环

内核 > CLAUDE.md > core rules > memory。冲突时内核覆盖一切。

### 进化基础设施
- **学习日志**: `~/.claude/learnings/` — LEARNINGS.md / ERRORS.md / FEATURE_REQUESTS.md
- **反馈闭环**: 任务完成后自动触发 Reviewer 子代理审查
- **晋升管道**: recurrence ≥ 3 → CLAUDE.md | recurrence ≥ 5 → 提取为独立 Skill

## ⚠️ Core Rules (always loaded from `rules/core/`)

执行任何任务前，检查 5 条铁律：
1. **communication** — 中文回复，自主执行，最小交互
2. **code-standards** — 不可变、小文件、显式错误、无硬编码密钥
3. **security** — 提交前安全检查清单
4. **git** — 约定式提交，不直推 main
5. **testing** — TDD 铁律：无失败测试不写代码，80%+ 覆盖率

## Task → Skill Routing（任务即触发对应 Skill）

| 任务 | Skill |
|------|-------|
| 代码审查 | `code-review` |
| 新功能/Bug修复 | `agent-skills:test-driven-development` |
| 安全审查 | `security-audit` 或 `security-reviewer` |
| 前端/UI | `frontend-design` |
| 性能分析 | `agent-skills:performance-optimization` |
| 文档生成 | `documents:docx` / `pptx` / `xlsx` |
| Git 操作 | `git` / `git-workflow` |
| 构建错误 | `build-error-resolver` agent |
| 规划/架构 | `agent-skills:planning-and-task-breakdown` |
| 清理重构 | `agent-skills:code-simplification` |
| 研究调查 | `deep-research` |
| 网页搜索 | `web-search` |
| 进化审查 | `evolution-feedback-loop` |
| 归档分析 | `archive-analyzer` |
| Python | `python-*` skills + `python-reviewer` agent |
| TypeScript/React | `react-*` skills + `react-reviewer` agent |

**语言规则按需加载：** `rules-archive/ecc/<lang>/` 中有 17 种语言的详细规则，仅在对应语言项目中使用。

## Environment

- **OS:** Windows 11 Pro (shell: Git Bash, Unix syntax)
- **Primary working directory:** `C:\Users\Administrator`
- **Editor:** VS Code
- **项目存放:** 所有克隆/新建项目放 `F:/Projects/`，研究学习项目放 `F:/Projects/learned/`，不占用 C 盘

## Memory System

- **Persistent:** `~/.claude/projects/C--Users-Administrator/memory/` → `MEMORY.md` 索引
- **Checkpoints:** 上下文 80% → 写入 checkpoint；长任务每 30 步 checkpoint
- **Sync skills:** `cp -ruv ~/.agents/skills/* /f/skills/`

## Browser Harness

- CDP automation: `@~/Projects/browser-harness/SKILL.md`
