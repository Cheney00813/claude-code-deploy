---
name: task-runner
description: |
  Multi-phase task execution with checkpoint/resume. Use when the user wants to run a complex multi-step task that may be interrupted, needs progress tracking, or should support pause-and-resume. Triggers on: "run with checkpoints", "multi-phase task", "task with resume", "managed workflow", or when the user describes a task with 3+ distinct phases. Also use for long-running tasks where losing progress would be costly.
---

# Task Runner — 带断点的多阶段任务执行器

## 概述

将复杂任务拆分为阶段，每阶段完成后写入检查点文件。中断后可从中断处继续。

检查点文件：`TASKS/<slug>/checkpoint.json`

## 执行流程

### 第 0 步 — 检查是否有未完成任务

```bash
ls TASKS/*/checkpoint.json 2>/dev/null
```

如果存在未完成任务，列出给用户选择：继续执行还是新建。

### 第 1 步 — 定义任务

向用户确认：
1. 任务名称（slug，用于目录名）
2. 最终目标（一句话）
3. 阶段列表，每阶段包含：名称、输入、输出

### 第 2 步 — 生成执行计划

将计划写入 `TASKS/<slug>/plan.md`：

```markdown
# 任务: <名称>

## 目标
<一句话>

## 阶段

| # | 阶段 | 输入 | 输出 | 状态 |
|---|------|------|------|------|
| 1 | ... | ... | ... | pending |
| 2 | ... | ... | ... | pending |
```

### 第 3 步 — 逐阶段执行

对每个未完成的阶段：

1. 读取上一阶段的输出（如果有）
2. 执行当前阶段
3. 完成后更新 `checkpoint.json`：

```json
{
  "slug": "task-name",
  "current_phase": 2,
  "total_phases": 5,
  "status": "in_progress",
  "phases": {
    "1": { "status": "completed", "completed_at": "2026-05-26T20:00:00" },
    "2": { "status": "in_progress", "started_at": "2026-05-26T20:05:00" },
    "3": { "status": "pending" }
  },
  "artifacts": {
    "phase_1_output": "TASKS/task-name/output-1.md"
  }
}
```

4. 更新 `plan.md` 中对应阶段状态

### 第 4 步 — 完成/归档

全部阶段完成后：

```json
{
  "status": "completed",
  "completed_at": "2026-05-26T20:30:00"
}
```

## 中断恢复

当再次触发此 skill 时：

1. 扫描 `TASKS/*/checkpoint.json`
2. 过滤 `status: "in_progress"`
3. 列出给用户，询问：继续 / 放弃 / 查看详情

继续时：
- 读取 `checkpoint.json` 找到 `current_phase`
- 读取该阶段所需的 artifacts
- 从该阶段开始执行

## 阶段间上下文传递

每阶段输出统一放在 `TASKS/<slug>/` 下：

```
TASKS/<slug>/
├── plan.md           # 执行计划
├── checkpoint.json   # 进度
├── output-1.md       # 阶段 1 输出
├── output-2.md       # 阶段 2 输出
└── ...
```

下一阶段开始时，先读取上一阶段的 `output-N.md` 获取上下文。

## 配合其他 skills 使用

阶段内可以调用其他 skills。例如：

- 阶段 1：用 `writing-plans` 做技术方案
- 阶段 2：用 `subagent-driven-development` 并行开发
- 阶段 3：用 `test-driven-development` 写测试
- 阶段 4：用 `requesting-code-review` 做审查
- 阶段 5：用 `finishing-a-development-branch` 收尾

## 示例

用户："帮我开发用户认证模块，分规划、实现、测试、审查四个阶段"

```
TASKS/auth-module/
├── plan.md
├── checkpoint.json
├── output-1-plan.md        # 技术方案
├── output-2-implementation.md  # 实现摘要
├── output-3-tests.md       # 测试报告
└── output-4-review.md      # 审查结果
```

如果中断（比如第 3 阶段后），下次恢复时直接从第 4 阶段开始，前三个阶段的结果都在目录里。
