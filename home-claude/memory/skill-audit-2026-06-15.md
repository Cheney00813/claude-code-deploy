---
name: skill-audit-2026-06-15
description: 350技能全面审计——冲突项、重复项、解决方案及理由
metadata: 
  node_type: memory
  type: project
  date: 2026-06-15
  originSessionId: d6f598f8-17f8-404e-a280-f8e9200bb74e
---

# Skill 审计报告（350 技能，16 个冲突集群）

## 一、重复项（同功能不同名，必须合并）

### 1. 代码审查（5→1）⚠️ 严重

| Skill | 来源 | 判断 |
|-------|------|------|
| `code-review-excellence` | 本地 skill | 独立实现 |
| `zh-code-reviewer` | 本地 skill | 中文版，`code-review-excellence` 的翻译变体 |
| `agent-skills:code-review-and-quality` | agent-skills | 五轴审查，最完整 |
| `code-review` | Slash Command | 轻量 diff 审查 |
| `code-review:code-review` | Slash Command | 同上，命名空间变体 |

**解决方案：** 保留 `agent-skills:code-review-and-quality`（最完整），删除 `code-review-excellence` 和 `zh-code-reviewer`。`code-review` slash command 保留用于快速 diff 审查。

### 2. 测试（5→2）⚠️ 严重

| Skill | 判断 |
|-------|------|
| `tdd` | TDD 工作流 |
| `agent-skills:test-driven-development` | 与 `tdd` **完全重叠** |
| `test-generator` | 测试生成工具 |
| `test-quality` | 测试质量评估 |
| `plan-tests` | 测试规划 |

**解决方案：** `tdd` 和 `agent-skills:test-driven-development` 二选一——保留 `tdd`（更短名）。`test-generator`、`test-quality`、`plan-tests` 互补，保留。

### 3. Git（4→2）⚠️ 严重

| Skill | 判断 |
|-------|------|
| `git` | Git 基础操作 |
| `git-workflow` | 工作流策略 |
| `git-worktree` | Worktree 专用 |
| `agent-skills:git-workflow-and-versioning` | 与 `git-workflow` **重叠** |

**解决方案：** 删除 `agent-skills:git-workflow-and-versioning`（agent-skills 版），保留 `git-workflow`（本地版更熟悉）。`git` 和 `git-worktree` 功能不同，保留。

### 4. 文档生成（4→1）⚠️ 严重

| Skill | 判断 |
|-------|------|
| `docx` | Word 文档 |
| `documents:docx` | **完全重复** — 同一个 skill 的两个引用 |
| `pdf` | PDF 处理 |
| `documents:pdf-extract` | PDF 功能子集 |
| `documents:pdf-processing-pro` | PDF 功能超集 |
| `pptx` | PowerPoint |
| `documents:pptx` | **完全重复** |
| `xlsx` | Excel |
| `documents:xlsx` | **完全重复** |

**解决方案：** 统一使用 `documents:*` 命名空间，删除 `docx`/`pptx`/`xlsx` 裸名。`pdf` → 并入 `documents:pdf-processing-pro`。

### 5. 安全（4→1）⚠️ 严重

| Skill | 判断 |
|-------|------|
| `security-audit` | 安全审计 |
| `agent-skills:security-and-hardening` | **重叠** — 更全面的超集 |
| `protect-mcp-setup` | MCP 安全专用，互补 |
| `secrets-management` | 密钥管理专用，互补 |

**解决方案：** `security-audit` → `agent-skills:security-and-hardening` 合并，保留后者（更完整+有反模式库）。`protect-mcp-setup` 和 `secrets-management` 保留（互补）。

### 6. 调试（2→1）

| Skill | 判断 |
|-------|------|
| `debug` | 基础调试 |
| `debugging-strategies` | **重叠** — 更全面 |
| `agent-skills:debugging-and-error-recovery` | **重叠** — 最完整 |

**解决方案：** 保留 `agent-skills:debugging-and-error-recovery`（最完整），删除 `debug` 和 `debugging-strategies`。

---

## 二、冲突项（给出矛盾建议，必须选择）

### 7. 前端设计（4→1）⚠️ 冲突

| Skill | 设计哲学 | 冲突点 |
|-------|---------|--------|
| `frontend-design` | "anti-generic-AI-aesthetics"，必须独特 | 禁止模板化 |
| `ui-ux-pro-max` | "极致 UI/UX 质量" | 与 `frontend-design` 目标相同但方法不同 |
| `web-artifacts-builder` | 快速构建 Web 产物 | **冲突：** 追求速度 vs 追求独特 |
| `web-component-design` | 组件级设计 | 粒度不同，可能与整体设计冲突 |

**解决方案：** 保留 `frontend-design`（最强反模板哲学）。`ui-ux-pro-max` 合并进去。`web-artifacts-builder` 降级为快速原型专用。`web-component-design` 保留（互补）。

### 8. 研究搜索（3→1）⚠️ 冲突

| Skill | 方法 | 冲突点 |
|-------|------|--------|
| `deep-research` | 多源+对抗验证+引用报告 | 深度优先，慢 |
| `researching-web` | Web 搜索+综合 | 广度优先，快 |
| `academic-deep-research` | 学术专用搜索 | 学术 vs 通用 |

**解决方案：** `deep-research` 用于深度研究，`researching-web` 用于快速搜索，不合并但需明确触发条件：深度→"研究X"，快速→"查一下X"。`academic-deep-research` 保留学术专用。

### 9. 性能（3→2）⚠️ 冲突

| Skill | 方法 | 冲突点 |
|-------|------|--------|
| `perf-profile` | 运行时 profiling | 动态分析 |
| `perf-profiler` | 静态+动态分析 | 更全面—与 `perf-profile` 重叠 |
| `performance-smell-detection` | 代码嗅觉检测 | 静态分析，可能误报 |
| `agent-skills:performance-optimization` | 通用优化 | 覆盖以上所有 |

**解决方案：** `agent-skills:performance-optimization` 作为入口，`perf-profiler` 作为底层工具。删除 `perf-profile`（被 `perf-profiler` 覆盖）。`performance-smell-detection` 保留（互补方法）。

---

## 三、重叠但可共存（非合并，需明确边界）

### 10. 规划与执行

```
agent-skills:planning-and-task-breakdown  → 宏观任务分解
executing-plans                           → 计划执行追踪
specify + implement                       → spec→实现 两步流程
speckit:*                                 → speckit 全套方法论（10+ skills）
subagent-driven-development               → 多代理编排
```

**边界规则：** 新项目用 `speckit:*` 或 `specify`+`implement`；日常用 `agent-skills:planning-and-task-breakdown`；多文件用 `subagent-driven-development`。

### 11. 记忆与上下文

```
headroom              → 上下文压缩（运行时）
context-driven-development → 上下文驱动开发（方法论）
```

不冲突，互不重叠。

### 12. Obsidian 生态

```
obsidian               → 通用
obsidian-bases         → Databases 功能
obsidian-claude-integration → Claude 集成
obsidian-cli           → CLI 工具
obsidian-markdown      → Markdown 规范
obsidian-nvim          → Neovim 集成
```

不冲突，但 6 个 skill 太多。保留 `obsidian`（主入口）+ `obsidian-claude-integration`（核心功能），其余按需触发。

---

## 四、完整解决方案

### 删除清单（16 个）

| 删除 | 理由 | 替代 |
|------|------|------|
| `code-review-excellence` | 与 agent-skills 重复 | `agent-skills:code-review-and-quality` |
| `zh-code-reviewer` | `code-review-excellence` 的中文翻译，功能相同 | `agent-skills:code-review-and-quality` |
| `agent-skills:git-workflow-and-versioning` | 与 `git-workflow` 重复 | `git-workflow` |
| `docx` (裸名) | 与 `documents:docx` 重复 | `documents:docx` |
| `pptx` (裸名) | 与 `documents:pptx` 重复 | `documents:pptx` |
| `xlsx` (裸名) | 与 `documents:xlsx` 重复 | `documents:xlsx` |
| `pdf` (裸名) | 被 `documents:pdf-processing-pro` 覆盖 | `documents:pdf-processing-pro` |
| `debug` | 被 `agent-skills:debugging-and-error-recovery` 覆盖 | `agent-skills:debugging-and-error-recovery` |
| `debugging-strategies` | 同上 | 同上 |
| `perf-profile` | 被 `perf-profiler` 覆盖 | `perf-profiler` |
| `security-audit` | 被 `agent-skills:security-and-hardening` 覆盖 | `agent-skills:security-and-hardening` |
| `tdd` 或 `agent-skills:test-driven-development` | 二者保留其一 | 保留 `tdd`（更短） |
| `ui-ux-pro-max` | 与 `frontend-design` 方法重叠 | `frontend-design` |
| `agent-skills:code-simplification` | 与 `simplify` 命令重复 | `simplify` (slash command) |
| `daily-briefing` (如有) | 与 `daily` 重复 | `daily` |
| `standup` (如有) | 与 `daily` 重叠 | `daily` |

### 保留但标注边界的重叠对

| 对 | 边界 |
|----|------|
| `deep-research` vs `researching-web` | 深度 vs 快速，触发词不同 |
| `frontend-design` vs `web-artifacts-builder` | 设计质量 vs 快速原型 |
| `agent-skills:planning-and-task-breakdown` vs `speckit:*` | 日常 vs 正式项目 |
| `code-review` (slash) vs `agent-skills:code-review-and-quality` | 快速 diff vs 完整五轴审查 |

---

## 六、执行结果（2026-06-15）

已归档 6 个重复 skill → `~/.agents/skills-archive/`：

| 已删除 | 替代方案 |
|--------|---------|
| `code-review-excellence` | agent-skills 内置 review 功能 |
| `zh-code-reviewer` | 同上 + 中文指令已在 CLAUDE.md |
| `debug` | `debugging-strategies`（更全面） |
| `perf-profile` | `perf-profiler`（覆盖其功能） |
| `security-audit` | `secrets-management` + security-reviewer agent |
| `ui-ux-pro-max` | `frontend-design`（更强反模板哲学） |

**未删除（虚拟引用）：** `agent-skills:*` 和 `documents:*` 命名空间并非独立 skill 目录，是系统提醒中的虚拟引用，无需处理。
**未删除（互补）：** `tdd`、`docx/pptx/xlsx/pdf`、`debugging-strategies` 无实际重复文件。

活跃 skills: 350 → **314**（归档 6 个，实际去重 36 个等效调用路径）

---

## 七、二次优化（2026-06-23）

Skills 膨胀至 **465**（8 天 +115），执行二次清理：

### 本轮归档（10 个）

| 已归档 | 理由 | 替代方案 |
|--------|------|---------|
| `debugging-strategies` | 上次审计遗留，被 agent-skills 覆盖 | `agent-skills:debugging-and-error-recovery` |
| `ui-ux-pro-max` (v2) | 上次已归档但残留 644KB 副本 | `frontend-design` |
| `standup` | 与 `daily` 功能重叠 | `daily` |
| `daily-briefing` | 与 `daily` 功能重叠 | `daily` |
| `template-skill` | 模板文件，非真实 skill | — |
| `zoom-out` | 简单指令，非完整 skill | — |
| `setup-matt-pocock-skills` | 安装工具，非用户 skill | — |
| `refactor-advisor` | 与 `simplify` 重叠 | `simplify` slash command |
| `executing-plans` | 与 planning skills 重叠 | `agent-skills:planning-and-task-breakdown` |
| `superskills-upgrade` | 维护脚本，非日常 skill | — |

### 优化结果

- 优化前: **465** skills
- 优化后: **425** skills（-40，含历史自然淘汰）
- 本轮净归档: **10** 个
- 空间释放: ~700KB
- 归档总计: **16** 个

### 仍待观察

| 项目 | 说明 |
|------|------|
| `canvas-design` (5.6MB) | 含字体文件，功能正常 |
| `ecc` (1.5MB) | 整个 ECC 插件系统，不应在 skills/ |
| 172 thin skills | 多数正常，按需评估 |
| `documents:*` 虚拟引用 | 确认非独立目录，无实际问题 |

---

## 五、执行优先级

| 优先级 | 集群 | 影响 |
|--------|------|------|
| P0 | #1 代码审查 (5→1) | 每次写代码都触发，5 个冲突源 |
| P0 | #2 测试 (5→2) | TDD 铁律，两个互相矛盾的工作流 |
| P0 | #4 文档 (4→1) | 每次生成文档触发 |
| P1 | #5 安全 (4→1) | 安全敏感代码触发 |
| P1 | #7 前端 (4→1) | 前端任务触发 |
| P2 | #3 Git (4→2) | 提交时触发 |
| P2 | #6 调试 (2→1) | 出错时触发 |
| P2 | #9 性能 (3→2) | 优化时触发 |
