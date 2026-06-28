---
name: skill-dedup-checker
description: |
  安装新 skill/pr/规则/hook 之前，强制检查是否与已有 skill 冲突或重复。
  当用户要求安装 skill、添加新 skill、学习新项目转 skill、npx skills add、
  /plugin install、或克隆 skill 仓库时触发此 skill。任何涉及向 skills 库
  增加新内容的行为都应先运行此检查。
allowed-tools:
  - Bash
  - Glob
  - Grep
  - Read
---

# Skill Dedup Checker

在安装任何新 skill 之前，执行去重检查，防止重复安装和功能冲突。

## 检查流程

### Step 1: 扫描已有 skill（名称去重）

```bash
# 精确匹配 skill 目录名
find ~/.agents/skills/ ~/.claude/skills/ -maxdepth 1 -type d -name "<new-skill-name>" 2>/dev/null

# 模糊匹配（名称包含）
find ~/.agents/skills/ ~/.claude/skills/ -maxdepth 1 -type d -iname "*<keyword>*" 2>/dev/null
```

如果目录名已存在 → **阻止安装**，提示用户已存在，询问覆盖/跳过/重命名。

### Step 2: 扫描已有 skill（功能冲突）

```bash
# 搜索所有 SKILL.md 的 description 和 body，看是否描述相同功能
find ~/.agents/skills/ ~/.claude/skills/ -maxdepth 2 -name SKILL.md \
  -exec grep -li "<功能关键词1>\|<功能关键词2>" {} \;
```

如果功能重叠 >50% → **警告用户**，说明已有 skill 的覆盖范围，确认是否仍需安装。

### Step 3: 扫描同名资源（文件冲突）

```bash
# 检查要安装的 scripts/ references/ assets/ 是否与已有 skill 中的同名
find ~/.agents/skills/ -name "<filename>" 2>/dev/null
```

如果脚本/资源文件名冲突 → **警告用户**，说明哪个已有 skill 在使用同名资源。

### Step 4: 结果报告

根据严重程度分三级报告：

| 级别 | 条件 | 行为 |
|------|------|------|
| **BLOCK** | 完全相同的 skill（同 repo 同 name） | 阻止安装 |
| **WARN** | 功能重叠 >50% 或名称近似 | 列出冲突项，让用户决定 |
| **OK** | 无冲突 | 正常安装 |

## 已知 Skill 功能映射

检查时参考以下功能域映射，快速定位潜在冲突：

| 功能域 | 已有 Skills（示例） | 检查关键词 |
|--------|---------------------|------------|
| Git | git, git-worktree, git-workflow, commit, pr | git, commit, branch, merge |
| 代码审查 | code-review, reviewing-code, code-review-excellence, security-review | review, code, security |
| 测试 | tdd, test-generator, e2e-testing-patterns, testing-strategy | test, coverage, e2e |
| 文档 | docx, pdf, pptx, xlsx, markitdown, documentation | doc, file, convert |
| 前端 | frontend-design, react-state-management, responsive-design, tailwind-design-system | react, vue, css, design |
| DevOps | k8s-*, docker-*, terraform-*, helm-* | k8s, docker, terraform |
| Azure | azure-*, az-*, aks-* | azure, cloud, aks |
| Python | python-*, fastapi-*, django-* | python, pip, venv |
| 安全 | security-*, pentest, secrets-management, gdpr-* | security, auth, secret |

## 安装后的清理

安装新 skill 后：
1. 记录到 `skills-setup.md` memory
2. 同步到 F 盘：`cp -ruv ~/.agents/skills/<name> /f/skills/`
3. 如果 claude 和 agents 两处都装了，确保一致

## 示例对话

**User:** 帮我装个 git 的 skill
**Check:** 
- 已有: `git`, `git-worktree`, `git-workflow`, `commit`, `pr` 共 5 个 git 相关 skill
- 新 skill 功能：基础的 git add/commit/push 操作
- 结论: **WARN** — `git` skill 已覆盖基础操作，新 skill 是它的子集，冲突率 ~80%

**Response:** "⚠️ 已存在 5 个 Git 相关 skill，其中 `git` 已覆盖此功能。还要安装吗？"
