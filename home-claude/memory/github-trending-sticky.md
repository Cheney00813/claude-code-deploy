---
name: github-trending-sticky
description: GitHub Trending 桌面便签 — 赛博朋克风格，自动刷新
metadata: 
  node_type: memory
  tags: 
    - python
    - github
    - desktop-widget
    - automation
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# GitHub Trending Sticky

**GitHub**: [Cheney00813/github-trending-sticky](https://github.com/Cheney00813/github-trending-sticky)
**Local**: `E:/Projects/github-sticky/`
**Status**: ✅ Active (auto-updates every 6h)

## Overview

Cyberpunk-themed desktop sticky note showing daily GitHub trending projects.
Fetched via `gh api`, rendered as self-contained HTML.

## CLI Arguments (v2)

```bash
python fetch_trending.py                   # Default: 7 days, 10 repos
python fetch_trending.py -l Python -s 3 -n 5  # Python, 3 days, 5 repos
python fetch_trending.py -l Rust -o rust.html  # Custom output
python fetch_trending.py --help
```

## Architecture

```
fetch_trending.py   → gh api → GitHub Search API
    │                           ↓
    ├── cache.json (24h TTL)   repos
    │                           ↓
    └── sticky.html ← generate_html()
                  ↓
            Desktop widget (420x720)
            Auto-refresh every 2h
```

## Scheduler

```bash
python scheduler.py    # Background daemon, polls every 5min
```

| Trigger | Action |
|---------|--------|
| Every 6h | Full refresh |
| 9:00 AM | Morning update |
| 3+ failures | Retry in 30min |

## Related

- [[desk-cleaner|Desk Cleaner]]
- [[personal-dashboard|Dashboard]]
- [[Projects|All Projects]]
