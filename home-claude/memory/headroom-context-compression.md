---
name: headroom-context-compression
description: "chopratejas/headroom — AI context compression layer, token savings, integration with Claude Code"
metadata: 
  node_type: memory
  type: reference
  originSessionId: 112503c5-ec8a-423b-aabe-fcbca5d15d93
---

# headroom — AI 上下文压缩层

**仓库**: `chopratejas/headroom` | **协议**: Apache 2.0 | **PyPI**: `headroom-ai` | **npm**: `headroom-ai`

## 一句话

在工具输出/日志/RAG/文件到达 LLM 前自动压缩，节省 60-95% token，答案质量不变。本地运行，数据不出机。

## 核心能力

- **Library**: `compress(messages)` Python/TypeScript 内联调用
- **Proxy**: `headroom proxy --port 8787`，零代码改动
- **Agent wrap**: `headroom wrap claude|codex|cursor|aider`，一行命令
- **MCP server**: `headroom_compress` / `headroom_retrieve` / `headroom_stats`
- **Cross-agent memory**: Claude/Codex/Gemini 共享上下文，自动去重
- **`headroom learn`**: 分析失败会话，自动写入 CLAUDE.md / AGENTS.md 修正规则
- **Reversible (CCR)**: 原始数据不删，LLM 按需回取

## 压缩算法

| 算法 | 适用 | 方式 |
|------|------|------|
| SmartCrusher | JSON/结构化 | 通用 |
| CodeCompressor | Python/JS/Go/Rust/Java/C++ | AST感知 |
| Kompress-base | 文本/散文 | HF 本地模型 |
| Image compression | 图片 | ML路由 40-90% |

## 实测

- 代码搜索: 92% 节省
- SRE 调试: 92% 节省
- GitHub Issue: 73% 节省
- 代码探索: 47% 节省
- GSM8K/TruthfulQA 等基准：零精度退化

## 安装

```bash
pip install "headroom-ai[all]"
# or
npm install headroom-ai
# 需要 Python 3.10+
```

## 对 Claude Code 的使用方式

```bash
headroom wrap claude
# 支持 --memory --code-graph 等 flag
```

## 与其他方案对比

- RTK / lean-ctx: 仅压缩 CLI 输出
- Compresr / Token Co.: 云端 API，数据离开本机
- OpenAI Compaction: 仅处理对话历史
- **Headroom: 全覆盖 + 本地 + 可逆 + 跨代理**

See also: [[claude-code-configuration]], [[skills-setup]]
