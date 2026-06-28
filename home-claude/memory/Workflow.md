---
name: workflow
description: Claude Code 日常工作流 — 开发→审查→提交→部署
metadata: 
  node_type: memory
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# 🔄 工作流

## 日常开发循环

```
用户提需求
    │
    ▼
Plan Mode (复杂任务先规划)
    │
    ▼
TDD: 写测试 → 红灯 → 写代码 → 绿灯 → 重构
    │
    ▼
Code Review (code-reviewer agent 自动触发)
    │
    ▼
Security Review (auth/DB/input 相关代码)
    │
    ▼
Commit (conventional commits: feat/fix/refactor/...)
    │
    ▼
Push to GitHub
```

## 核心原则

1. **先想再计划再执行** — 复杂任务必须有 Plan
2. **不可变性优先** — 新对象 > 修改旧对象
3. **显式错误处理** — 永远不静默吞掉异常
4. **永不硬编码密钥** — 只用环境变量
5. **80% 测试覆盖率** — 先写测试

## Agent 使用规则

| 场景 | Agent | 触发 |
|------|-------|------|
| 新功能/复杂重构 | planner | 手动 |
| 写完代码 | code-reviewer | **自动** |
| Bug修复/新功能 | tdd-guide | 手动 |
| 构建失败 | build-error-resolver | **自动** |
| 安全代码 | security-reviewer | 手动 |
| 架构决策 | architect | 手动 |
| E2E测试 | e2e-runner | 手动 |

## Skill 生命周期管理

```
安装新 Skill
    │
    ▼
去重检查 → 已存在? → 提醒用户
    │ 不存在
    ▼
冲突扫描 → 功能重叠/触发冲突/指令冲突
    │ 无冲突
    ▼
择优保留 → 保留优秀 + 删除冗余 + 整合互补
    │
    ▼
更新 [[Skills/Skill-Conflicts|冲突记录]]
```

详见 [[skill-dedup-reminder|Skill 去重与冲突管理规则]]

## 相关记忆

- [[superpowers-workflow|Superpowers 工作流详情]]
- [[learn-claude-code-harness|Claude Code 内部机制]]
- [[claude-code-configuration|配置文件详解]]
- [[skill-dedup-reminder|Skill 去重提醒]]
- [[Skills/Skill-Conflicts|Skill 冲突分析]]
