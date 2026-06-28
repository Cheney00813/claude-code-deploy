---
name: skill-dedup-reminder
description: 安装skill前检查去重+冲突检测+择优整合 — 完整的Skill生命周期管理规则
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# Skill 去重与冲突管理

**用户的规则：** 每当学习/安装新 skill 时，必须执行以下流程：

## 1. 安装前检查

在执行任何 skill 安装命令（`npx skills add`、`/plugin install`、git clone skill 仓库等）之前：

```bash
# 检查是否已存在 (精确名 + 模糊匹配)
find ~/.agents/skills/ ~/.claude/skills/ -maxdepth 1 -type d | xargs -I{} basename {} | grep -i "<skill-name>"
```

**如果已存在** → 提醒用户"这个 skill 已经装过了"，列出差异，让用户决定覆盖/跳过。

## 2. 安装后冲突检测

新 skill 安装完成后，立即执行冲突扫描：

```
1. 提取新 skill 的 name + description + 触发关键词
2. 与现有 330 skills 逐一比对
3. 检测维度：
   - 功能重叠 (两个 skill 做同一件事)
   - 触发冲突 (相同关键词触发不同 skill)
   - 指令冲突 (不同的最佳实践/标准)
   - 层级重叠 (一个是另一个的子集)
4. 生成冲突报告
```

## 3. 择优保留

如果发现冲突：

| 判断标准 | 优先级 |
|---------|--------|
| 与 ECC Rules 兼容性 | 最高 |
| 功能覆盖度 (更全面的优先) | 高 |
| 维护活跃度 (最近更新优先) | 中 |
| 描述清晰度 (触发准确优先) | 中 |
| 文件大小 (太大占用上下文 → 精简) | 低 |

**保留优秀的，删除冗余的，整合互补的。**

## 4. 整合记录

每次冲突处理完成后：
- 更新 `Skills/Skill-Conflicts.md` 记录
- 更新 `Skills/Skills-Hub.md` 统计
- 如果合并了 skill，更新合并后的内容

## 5. 历史操作

- 2026-06-04：批量删除 128 个冲突/冗余 skills，458 → 330
  - 删除清单见 `Skills/Skill-Conflicts.md`
  - 主要清除：c-系列 31、baoyu- 21、Security 19、Power BI 14、代码审查 12 等

## 相关

- [[Skills/Skill-Conflicts|Skill Conflicts Analysis]]
- [[Skills/Skills-Hub|Skills Hub]]
- [[Workflow|Workflow]]
