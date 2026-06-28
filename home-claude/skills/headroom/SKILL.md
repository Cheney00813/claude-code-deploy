# Headroom — AI 上下文压缩层

chopratejas/headroom 在工具输出、日志、RAG、文件到达 LLM 前自动压缩，节省 60-95% token，答案不变。本地运行，数据不出机。

## 安装

```bash
pip install "headroom-ai[all]"
# 需要 Python 3.10+
```

## 三种使用方式

### 1. wrap 模式（一行包装 Claude Code）

```bash
headroom wrap claude
headroom wrap claude --memory              # 跨代理记忆
headroom wrap claude --code-graph          # 代码图增强
headroom wrap codex|cursor|aider|copilot   # 支持所有主流Agent
```

### 2. proxy 模式（零代码改动）

```bash
headroom proxy --port 8787
# 所有请求通过 localhost:8787 自动压缩
# 可与 Anthropic/OpenAI SDK 等任意客户端配合
```

### 3. MCP server 模式（作为 MCP 工具）

```bash
headroom mcp install
# 提供三个 MCP 工具：headroom_compress / headroom_retrieve / headroom_stats
```

## 压缩算法

| 算法 | 适用内容 | 方式 |
|------|---------|------|
| SmartCrusher | JSON、结构化数据 | 通用压缩 |
| CodeCompressor | Python/JS/Go/Rust/Java/C++ | AST 感知 |
| Kompress-base | 文本内容 | 本地 HF 模型 |
| Image compressor | 图片 | ML 路由，40-90% 压缩 |

## 实测效果

- 代码搜索结果: 17,765 → 1,408 tokens（92% 节省）
- SRE 故障调试: 65,694 → 5,118 tokens（92% 节省）
- GitHub Issues: 54,174 → 14,761 tokens（73% 节省）
- 代码库探索: 78,502 → 41,254 tokens（47% 节省）
- GSM8K/TruthfulQA 等基准：零精度退化

## 关键特性

- **可逆压缩 (CCR)**: 原始数据不删除，LLM 通过 `headroom_retrieve` 按需回取
- **跨代理记忆**: Claude/Codex/Gemini 共享上下文，自动去重
- **CacheAligner**: 稳定 prompt 前缀，提高 KV 缓存命中率
- **`headroom learn`**: 分析失败会话，自动修正 CLAUDE.md / AGENTS.md
- **管道扩展**: 全生命周期钩子（Setup → Pre-Start → … → Response）
- **本地运行**: 数据不出机

## 与其他方案对比

| 方案 | 覆盖范围 | 部署 | 本地 | 可逆 |
|------|---------|------|:---:|:---:|
| **Headroom** | 全部上下文 | Proxy/library/middleware/MCP | ✅ | ✅ |
| RTK | CLI 输出 | CLI wrapper | ✅ | ❌ |
| lean-ctx | CLI/MCP/规则 | CLI wrapper/MCP | ✅ | ❌ |
| Compresr/Token Co. | 文本 | 云端 API | ❌ | ❌ |
| OpenAI Compaction | 对话历史 | Provider原生 | ❌ | ❌ |

## 实用命令

```bash
headroom stats           # 查看节省统计
headroom learn           # 分析失败会话，改进规则文件
headroom wrap claude     # 最常用：包装 Claude Code
```

## 参考

- 仓库: https://github.com/chopratejas/headroom
- 文档: https://headroom-docs.vercel.app/docs
- 模型: https://huggingface.co/chopratejas/kompress-base
- 协议: Apache 2.0
