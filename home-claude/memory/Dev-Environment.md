---
name: dev-environment
description: 开发环境总览 — 操作系统、工具链、AI配置
metadata: 
  node_type: memory
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# 🛠 开发环境

## 硬件

| 组件 | 规格 |
|------|------|
| CPU | Intel i5-8250U @ 1.60GHz (4C8T) |
| RAM | 16 GB |
| 系统盘 | SSD 128GB (C:) |
| 数据盘 | HDD 1TB (D:/E:/F:) |
| OS | Windows 11 Pro |
| Shell | Git Bash (/usr/bin/bash) |

## 开发工具

- **IDE**: VS Code + PyCharm 2026.1
- **终端**: Git Bash + Windows Terminal
- **数据库**: DBeaver + SQLite + MySQL
- **版本控制**: Git 2.54 + GitHub CLI 2.92
- **AI 助手**: Claude Code（主）+ GitHub Copilot（辅）

## 语言运行时

| 语言 | 版本 | 用途 |
|------|------|------|
| Python | 3.14.5 | 主力开发 |
| Node.js | 24.16.0 | 前端/脚本 |
| Anaconda3 | D:/Anaconda3 | 数据科学 |

## 虚拟化

| 工具 | 状态 | 用途 |
|------|------|------|
| WSL2 Ubuntu 24.04 | 已停止 | Linux 原生开发 |
| Docker Desktop 4.69 | 已停止 | 容器化 |
| VirtualBox 5.2.18 | 运行中 | eNSP 网络仿真 |

## AI 配置

- [[claude-code-configuration|Claude Code 配置详解]]
- [[skills-setup|Skills 安装与备份]]
- [[ECC-Rules|ECC 规则体系]]
- [[oh-my-pi-skills|oh-my-pi 插件系统]]
- [[headroom-context-compression|Headroom 压缩]]
