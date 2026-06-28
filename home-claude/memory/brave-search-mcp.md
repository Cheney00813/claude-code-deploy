---
name: brave-search-mcp
description: "Brave Search MCP Server — real-time web search for Claude Code, 6 tools, 2000 free queries/month"
metadata: 
  node_type: memory
  type: reference
  originSessionId: 479d4168-bd20-4755-b68b-260b1e6c527d
---

# Brave Search MCP Server

**What:** `@anthropic-ai/mcp-server-brave-search` — MCP plugin giving Claude Code live web search via Brave Search API.

**Why:** Claude's training cutoff means it can't look up current docs, APIs, or news. Brave MCP fills that gap with structured search results.

**How to apply:** When user needs real-time info, suggest using Brave Search (if configured). Current setup: NOT yet configured.

## Tools
- `brave_web_search` — general web search
- `brave_local_search` — local business/POI (Pro)
- `brave_image_search` — image search
- `brave_video_search` — video search
- `brave_news_search` — news with freshness controls
- `brave_summarizer` — AI summaries (Pro)

## Setup
1. Get API key: https://brave.com/search/api (2000 q/mo free)
2. Add to `~/.claude/settings.json` → `mcpServers.brave-search`
3. Command: `npx -y @anthropic-ai/mcp-server-brave-search`
4. Restart Claude Code

Related: [[skills-setup]]
