---
name: ecc-rules
description: ECC规则体系 — 20套语言规则、安装、使用
metadata: 
  node_type: memory
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# ECC 规则体系

> 来源：`E:/Projects/ECC-main/ECC-main/`

## 规则结构

```
rules/
├── common/     ← 通用原则（始终加载）
│   ├── coding-style.md     不可变性、KISS、DRY、YAGNI
│   ├── testing.md          80%覆盖率、TDD、AAA模式
│   ├── security.md         密钥管理、输入验证、SQL注入
│   ├── git-workflow.md     约定式提交、PR工作流
│   ├── development-workflow.md  研究→规划→TDD→审查→提交
│   ├── code-review.md      审查触发条件、严重级别
│   ├── agents.md           代理编排规则
│   ├── patterns.md         仓储模式、API响应格式
│   ├── performance.md      模型选择策略、上下文管理
│   └── hooks.md            钩子系统配置
├── zh/         ← 中文翻译版
├── web/        ← Web前端扩展（CSS、动画、性能、安全）
├── python/     ← Python特定
├── typescript/ ← TypeScript特定
├── rust/       ← Rust特定
├── golang/     ← Go特定
├── ...（共20套语言规则）
```

## 安装位置

```bash
~/.claude/rules/ecc/
├── common/
├── zh/
├── web/
├── python/
└── ...
```

## 核心规则速查

| 规则 | 要点 |
|------|------|
| 不可变性 | 始终创建新对象，永不修改现有对象 |
| 文件大小 | 200-400行理想，800行上限 |
| 函数大小 | <50行 |
| 嵌套深度 | <4层 |
| 测试覆盖率 | >=80% |
| 密钥管理 | 只用环境变量，永不硬编码 |
| 提交格式 | `type: description` |

## 相关记忆

- [[claude-code-configuration|Claude Code 配置]] — CLAUDE.md 引用 ECC 规则
- [[Dev-Environment|开发环境]] — 规则安装和维护
