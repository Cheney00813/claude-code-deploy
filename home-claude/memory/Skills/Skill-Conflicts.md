---
name: skill-conflicts
description: Skill冲突分析 — 不可同时引用的技能组合
metadata: 
  node_type: memory
  tags: 
    - skills
    - conflicts
    - optimization
  type: reference
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# Skill Conflicts & Overlaps

> 458 skills 中识别出的冲突/重叠/冗余技能

---

## 1. 代码审查 — 17个重叠 (严重)

```
review
code-review-excellence
reviewing-code
creview
cpr-review
minimalist-review
zh-code-reviewer
multi-reviewer-patterns
receiving-code-review
requesting-code-review
review-agent-setup
architecture-review
api-contract-review
concurrency-review
academic-paper-reviewer
java-code-review
code-review  (slash command)
```

**问题**: 同时引用时，彼此冲突的审查标准和格式会让 AI 无所适从。
**建议**: 只保留 `code-review-excellence` + 按需使用 `zh-code-reviewer`。

---

## 2. Changelog — 3个完全重复

```
changelog-automation
changelog-gen
changelog-generator
```

**建议**: 只保留 `changelog-gen`，删除另外两个。

---

## 3. Git — 3个层级重叠

```
git              ← 总入口 (会包含 commit/workflow 功能)
git-commit
git-workflow
```

**问题**: `git` skill 已涵盖后两者。
**建议**: 保留 `git` + `git-worktree`（特有功能），移除 `git-commit`。

---

## 4. c- 系列 — 31个 Claude Code 开发工具

```
carchitect caudit cauto caveman ccontribute cdashboard
cdebug cdevadv cdocs cexplain chelp cmaintain cmetrics
cmodel cmodelupgrade cpostmortem cpr-review cprune cquick
credteam crefactor crelease creview creview-spec csetup
cspec cstatus csummary ctdd ctriage cupdate-arch cverify cwtf
```

**问题**: 这是 Claude Code 核心开发者的内部工作流，c- 系列之间有关联但**与你的项目无关**。同时引用会导致上下文爆炸。
**建议**: 全部禁用，用你自己的 Workflow 替代。

---

## 5. baoyu- 系列 — 21个中国社交媒体

```
baoyu-post-to-wechat / weibo / x
baoyu-danger-gemini-web       ← 标记 danger
baoyu-danger-x-to-markdown    ← 标记 danger
baoyu-image-gen / comic / infographic / slide-deck
baoyu-translate / format-markdown / url-to-markdown
...
```

**问题**: 与开发工作无关，且大量占用 skill listing 空间。两个 `danger` 标记的技能更需谨慎。
**建议**: 如果不用社交媒体发布，全部禁用。如果偶尔用，只保留 3-5 个核心的。

---

## 6. Power BI — 14个专用技能

```
power-bi power-bi-dax power-bi-deployment power-bi-diagnostics
power-bi-docs power-bi-filters power-bi-modeling power-bi-pages
power-bi-partitions power-bi-report power-bi-security
power-bi-themes power-bi-visuals
```

**问题**: 占用 ~3% 的 skill 描述预算，但你的仪表盘用的是 Streamlit。
**建议**: 全部禁用。

---

## 7. 设计系统 — 5个可能冲突

```
design              ← 通用设计
frontend-design     ← 前端设计 (ECC web rules 定制)
canvas-design       ← Canva 风格
visual-design-foundations  ← 视觉基础理论
theme-factory       ← 主题工厂
```

**问题**: `design` 和 `frontend-design` 的设计哲学可能冲突。你在 ECC web rules 里已有自己的设计标准。
**建议**: 保留 `frontend-design`（与你的 ECC web rules 配合），禁用 `design`、`canvas-design`。

---

## 8. 文档生成 — 格式重叠

```
docx                ← Word
pptx                ← PowerPoint
xlsx                ← Excel
pdf                 ← PDF
markitdown          ← 万能转换 (你的 import_hub 在用)
doc-coauthoring     ← 协作写作
documentation       ← 通用文档
```

**问题**: `documentation` 可能与具体的 `docx`/`pptx` 指令冲突。
**建议**: 按需保留，`documentation` 做通用入口。

---

## 9. Security — 22个，上下文污染

```
security-audit security-requirement-extraction sast-configuration
pentest secrets-management gdpr-data-handling pci-compliance
threat-mitigation-mapping attack-tree-construction
anti-reversing-techniques binary-analysis-patterns
container-security memory-safety-patterns mtls-configuration
vault-setup keyvault-csi-driver senhasegura
signed-audit-trails-recipe solidity-security stride-analysis-patterns
obsidian-vault-management protect-mcp-setup defense
```

**问题**: 太多安全 skill 同时引用 → 每个都会给出不同的安全检查清单 → 互相矛盾。
**建议**: 保留 `security-audit`(通用) + `secrets-management`(你刚修过) + `protect-mcp-setup`(MCP 特定)。其余按需启用。

---

## 10. writing-* — 6个语言特定写作

```
writing-python
writing-go
writing-typescript
writing-plans
writing-skills
write-a-skill
```

**问题**: 和 ECC Rules 中每种语言的 coding-style.md 有功能重叠。
**建议**: ECC Rules 已覆盖，writing-* 系列可全部禁用。

---

## 11. PUA 系列 — 5个营销 SEO

```
pua pua-en pua-ja pua-loop pua-trae
```

**问题**: 纯营销/SEO 内容生成，与你的技术开发工作无关。
**建议**: 全部禁用。

---

## 建议禁用的 Skills 数量

| 类别 | 当前 | 建议保留 | 可禁用 |
|------|------|---------|--------|
| 代码审查 | 17 | 2 | 15 |
| Changelog | 3 | 1 | 2 |
| Git | 3 | 2 | 1 |
| c- 系列 | 31 | 0 | 31 |
| baoyu- | 21 | 0-5 | 16-21 |
| Power BI | 14 | 0 | 14 |
| 设计 | 5 | 1 | 4 |
| Security | 22 | 3 | 19 |
| writing-* | 6 | 0 | 6 |
| PUA | 5 | 0 | 5 |
| **合计** | | | **~100**

---

## Related

- [[Skills-Hub|Skills Hub]]
- [[skill-dedup-reminder|Skill Dedup Reminder]]
- [[Workflow|Workflow]]
- [[Home|Home]]
