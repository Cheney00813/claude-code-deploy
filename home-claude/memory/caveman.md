---
name: caveman
description: caveman 项目深度学习笔记 — 71k stars 的 Claude Code 技能，用 prompt engineering 砍掉 65-75% 输出 token
metadata: 
  node_type: memory
  type: reference
  source: https://github.com/JuliusBrussee/caveman
  cloned: F:/Projects/learned/caveman
  studied: 2026-06-13
  originSessionId: 1e1ac1ae-5821-4fd6-8c5f-cc94814e5c2a
---

# Caveman — 深度学习笔记

## 一句话概括

通过精心设计的系统提示词（SKILL.md）+ 钩子系统 + 压缩引擎，让 AI 编程助手用"原始人"风格输出，砍掉 ~65-75% 输出 token，保持 100% 技术准确性。支持 30+ 平台。

**核心哲学：** "why use many token when few do trick" — 大脑还是大的，嘴巴变小了。

## 架构总览

```
caveman/
├── skills/              ★ 核心 IP — 提示词即产品
│   ├── caveman/SKILL.md       主技能：6 级压缩强度
│   ├── caveman-commit/        压缩版 Conventional Commits
│   ├── caveman-review/        一行式 PR Review
│   ├── caveman-compress/      LLM 驱动的记忆文件压缩 + 验证引擎
│   ├── caveman-stats/         Token 用量统计
│   └── cavecrew/              压缩版子代理调度
├── src/hooks/            Claude Code 钩子系统
│   ├── caveman-activate.js    SessionStart → 注入规则为隐藏上下文
│   ├── caveman-mode-tracker.js UserPromptSubmit → 命令解析 + 自然语言触发
│   ├── caveman-config.js      共享模块：模式解析 + 安全文件写入
│   └── caveman-statusline.*   状态栏徽章
├── src/mcp-servers/      MCP 中间件
│   └── caveman-shrink/       代理上游 MCP，压缩工具描述
├── bin/install.js        统一安装器（30+ 平台单一源码）
├── benchmarks/           真实 Claude API 基准测试
└── evals/                三臂评估框架（baseline / terse / skill）
```

## 六大技能详解

### 1. caveman (核心技能)

**文件:** `skills/caveman/SKILL.md` (~80 行)

**核心规则:**
- 去掉：冠词(a/an/the)、填充词(just/really/basically)、客套话(sure/certainly)、模糊语
- 保留：技术术语精确、代码块原封不动、错误信息逐字引用
- 不注水：不叙述工具调用、不做装饰性表格/emoji、不长篇错误日志
- 语言跟随：用户写什么语言，就用什么语言压缩（压缩风格，不压缩语言）
- **不自指**：永远不说"caveman mode on"之类的话

**6 级强度:**

| 级别 | 做法 | 示例 |
|------|------|------|
| lite | 去填充词，保留冠词和完整句子 | "Your component re-renders because..." |
| full (默认) | 去冠词，允许碎片句 | "New object ref each render. Wrap in `useMemo`." |
| ultra | 缩写散文词(不缩写代码)，箭头表因果 | "Inline obj prop → new ref → re-render. `useMemo`." |
| wenyan-lite | 半文言 | "組件頻重繪，以每繪新生對象參照故。" |
| wenyan-full | 全文言，80-90% 字符压缩 | "每繪新生對象參照，故重繪；以 useMemo 包之則免。" |
| wenyan-ultra | 极简文言 | "新參照→重繪。useMemo Wrap。" |

**自动清晰模式 (Auto-Clarity):** 安全警告、不可逆操作确认、多步骤序列、用户重复提问时自动退出压缩模式，事后恢复。

### 2. caveman-commit

Conventional Commits 格式，主题 ≤50 字符。主体只在"为什么"不明显时才写。只输出消息，不执行 git 命令。

### 3. caveman-review

格式：`L42: 🔴 bug: user can be null. Add guard before .email.`
一行一条发现。四种严重度 emoji：bug/risk/nit/q。

### 4. caveman-compress (最复杂的子技能)

**三阶段流水线：**

```
原始文件 → [detect.py 分类] → [Claude 压缩] → [validate.py 验证]
                                    ↓ 失败
                              [Claude 定向修复] → 最多重试 2 次
                                    ↓ 仍失败
                              恢复原始文件 + 报告错误
```

**关键技术决策：**
- **YAML frontmatter 切除**：压缩前切掉 frontmatter，压缩后拼回 — Claude 倾向于篡改它
- **备份外置**：`.original.md` 备份存到 `%LOCALAPPDATA%/caveman-compress/backups/`（非源目录），防止技能自动加载器重新摄取
- **敏感文件拦截**：硬拒绝压缩凭证/密钥/SSH 密钥文件（因为这些内容会被发送到 Anthropic API）
- **空响应保护**：检测 Claude 返回空响应或与输入完全相同的输出，中止而不覆盖原文件
- **备份写入验证**：写入备份后立即回读比对，文件系统损坏时中止

**验证器 (validate.py):**
验证并检查：标题数量/文本、代码块逐字节相同、URL 完整、内联代码完整、文件路径、项目符号计数偏差 <15%

### 5. caveman-stats

从 Claude Code 会话日志读取真实 token 使用量，估算节省量。由钩子注入输出（模型不计算数字）。

### 6. cavecrew

压缩版子代理：investigator（只读定位器，haiku）、builder（1-2 文件外科手术编辑）、reviewer（diff 审查，一行发现 + 严重度 emoji）。

## 钩子架构（Claude Code 专用）

**通信机制：** 通过标志文件 `$CLAUDE_CONFIG_DIR/.caveman-active`

```
SessionStart 钩子 ──写入 "full"──▶ .caveman-active ◀──写入模式── UserPromptSubmit 钩子
                                                    │
                                                 读取
                                                    ▼
                                           caveman-statusline.sh
                                         [CAVEMAN] / [CAVEMAN:ULTRA]
```

### caveman-activate.js (SessionStart)
1. 写入活动模式到标志文件
2. 读取 SKILL.md，过滤强度表仅保留当前级别行，作为隐藏 stdout 输出 → Claude Code 注入为系统上下文
3. 检测是否缺少状态栏配置，如缺少则附加设置提示

### caveman-mode-tracker.js (UserPromptSubmit)
三职责：
1. **斜杠命令激活**：`/caveman ultra` → 写标志文件
2. **自然语言激活/停用**：匹配 "talk like caveman" / "normal mode"
3. **每轮强化**：当其他插件注入竞争性指令后，发出小的 `hookSpecificOutput` JSON 提醒

### caveman-config.js (共享模块)
- `getDefaultMode()` — 四级优先级：环境变量 → 仓库本地配置 → 用户配置 → `'full'`
- `safeWriteFlag()` — 符号链接安全写入（O_NOFOLLOW，原子 temp+rename，0600 权限）
- 仓库本地配置支持团队检入 `.caveman/config.json` 设置项目默认值

## caveman-shrink MCP 中间件

**用途：** 包装任何上游 MCP 服务器，在工具/提示/资源描述到达模型之前压缩它们。

**核心技术 — 哨兵保护：**
```javascript
// 1. 用数字哨兵替换所有受保护段
"Use `useMemo` for caching" → "Use \x000\x00 for caching"
// 2. 压缩散文
"Use \x000\x00 for caching" → "Use \x000\x00 cache"
// 3. 恢复原始段
"Use \x000\x00 cache" → "Use `useMemo` cache"
```

受保护内容：代码块、内联代码、URL、文件路径、CONST_CASE、dotted.method()、版本号

## 分发矩阵

| 层级 | 代理 | 机制 | 自动激活？ |
|------|------|------|-----------|
| Tier 1 | Claude Code, Codex, Gemini, opencode | 插件 + 钩子系统 | ✅ 会话启动即激活 |
| Tier 2 | Cursor, Windsurf, Cline, Copilot | npx skills add + always-on 规则文件 | ✅ 始终在线规则 |
| Tier 3 | Junie, Trae, Warp, 其他 20+ | npx skills add | ❌ 需手动 /caveman |

## 基准测试数据

**输出 token 削减（10 个真实提示，Claude API 实测）：**

| 任务 | 正常 | Caveman | 节省 |
|------|-----:|--------:|-----:|
| React 重渲染解释 | 1180 | 159 | 87% |
| 修复认证中间件 | 704 | 121 | 83% |
| PostgreSQL 连接池 | 2347 | 380 | 84% |
| Docker 多阶段构建 | 1042 | 290 | 72% |
| React 错误边界 | 3454 | 456 | 87% |
| **平均** | **1214** | **294** | **65%** |

## 关键设计洞察

### 1. 提示词工程即产品
整个项目的核心 IP 就是 `SKILL.md` 文件 — 精心编写的系统提示词。代码只是基础设施，提示词是产品。

### 2. 渐进式压缩
不让用户二选一（开/关），而是提供 6 个强度级别，满足不同场景需求。

### 3. 安全边界 > 压缩效率
Auto-Clarity 规则在安全警告和破坏性操作时自动退出压缩 — 安全不能为 brevity 让步。

### 4. 验证闭环
caveman-compress 不是"压缩完就完事" — 它会验证输出、定向修复、重试。压缩质量由自动化保证。

### 5. 多平台单一源码
通过 `bin/install.js` 中的 `PROVIDERS` 数组 + CI 同步工作流，30+ 平台共享同一套 SKILL.md 源码。

### 6. 诚实评估
evals/ 使用三臂设计（baseline / terse / skill），确保改进是技能本身的效果，而不是"任何简洁提示词"的效果。

### 7. 记忆文件也是目标
caveman-compress 不仅压缩输出，还压缩 CLAUDE.md、项目笔记等**输入** token — 长期 ROI 更高。

## 生态体系

| 项目 | 功能 |
|------|------|
| **caveman** (本项目) | 输出压缩 |
| **caveman-code** | 完整终端编程代理 |
| **cavemem** | 跨代理记忆 |
| **cavekit** | 规范驱动的构建循环 |
| **cavegemma** | Gemma 4 31B 微调版 |

## 可迁移到我工作流的要点

1. **钩子注入模式**：SessionStart 钩子写标志文件 + 输出隐藏规则上下文，可复用到其他"始终在线"的行为修改
2. **多级配置解析**：环境变量 → 仓库本地 → 用户全局 → 默认值，这个模式可直接复用
3. **哨兵保护压缩**：替换保护段 → 处理 → 恢复，适合任何需要安全修改文本的场景
4. **验证+定向修复循环**：比"重新生成整个输出"更高效、更可靠
5. **压缩风格不压缩语言**：多语言支持的设计原则
