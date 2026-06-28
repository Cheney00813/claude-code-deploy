---
name: personal-dashboard
description: 个人数据仪表盘 — Streamlit三面板，豆瓣/GitHub/Claude
metadata: 
  node_type: memory
  tags: 
    - python
    - streamlit
    - dashboard
    - data-viz
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# Personal Dashboard

**GitHub**: [Cheney00813/personal-dashboard](https://github.com/Cheney00813/personal-dashboard)
**Local**: `E:/Projects/personal-dashboard/`
**Status**: ✅ Active (http://localhost:8501)

## Panels

| Tab | Data Source | Visuals |
|-----|------------|---------|
| Douban Movies | `douban_movies.db` (250 rows) | Rating distribution, Top 10, Country/Year charts |
| GitHub Trending | `cache.json` | Repo cards, language distribution |
| Claude Activity | `history.jsonl` (277 records) | Daily frequency, hourly heatmap, recent chats |

## Quick Start

```bash
pip install streamlit pandas
streamlit run dashboard.py
# Open http://localhost:8501

# Or double-click:
桌面/开发工具/仪表盘.bat
```

## Data Flow

```
douban_movies.db ──┐
cache.json ────────┼──→ dashboard.py ──→ Streamlit UI
history.jsonl ─────┘
```

## Related

- [[github-trending-sticky|GitHub Sticky]]
- [[douban-spider|Douban Spider]]
- [[Projects|All Projects]]
