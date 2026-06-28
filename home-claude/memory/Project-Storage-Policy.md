---
name: project-storage-policy
description: 所有项目必须放 F 盘，不占 C 盘空间
metadata: 
  node_type: memory
  type: user
  originSessionId: c445d2bd-a5c3-413b-ac46-4d2ee12778d9
---

## Project Storage Policy

- **自有项目:** `F:/Projects/<project-name>/`（如 policy-watch、douban-spider）
- **学习/研究项目:** `F:/Projects/learned/<project-name>/`（克隆的第三方仓库）
- **工具脚本:** `F:/Projects/learned/<script>.py`（如 media_sniffer.py）
- **禁止在 C 盘新建项目目录。**

已搬迁的11个项目：MiMo-Code, awesome-python-cn, cat-catch, claw-code, codegraph, obsidian-skills, skillspector, stop-slop, system-prompts-and-models-of-ai-tools, taste-skill, media_sniffer.py

**Why:** C 盘空间有限，F 盘 331G 空闲。避免 C 盘被项目文件占满。
**How to apply:** 每次 git clone 前先 cd 到 F:/Projects/ 或 F:/Projects/learned/。CLAUDE.md Environment 部分已写入此规则。
