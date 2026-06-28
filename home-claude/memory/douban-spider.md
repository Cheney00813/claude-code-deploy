---
name: douban-spider
description: 豆瓣电影Top250爬虫 v2.0 — 毕业设计优化版，29个测试用例
metadata: 
  node_type: memory
  tags: 
    - python
    - scrapy
    - web-scraping
    - graduation
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# Douban Spider v2.0

**GitHub**: [Cheney00813/douban-spider](https://github.com/Cheney00813/douban-spider)
**Local**: `D:/文档/毕业作品-优化版/doubanSpider/`
**Status**: ✅ Released

## Tech Stack

- **Scrapy** 2.x — async web crawling
- **SQLite** — zero-dependency local storage
- **MySQL** — optional remote storage
- **pytest** — 29 test cases
- **python-dotenv** — credential management
- **mypy + ruff** — type checking + linting

## Key Features

| Feature | Detail |
|---------|--------|
| SQL injection protection | Parameterized queries |
| Immutable data model | Frozen dataclass items |
| User-Agent rotation | Random browser headers |
| Polite crawling | AutoThrottle + 2s delay |
| Dual storage | SQLite + MySQL + JSON/CSV |
| Type safety | 100% type annotations |

## Quick Start

```bash
cd 毕业作品-优化版/doubanSpider
pip install -r requirements.txt
scrapy crawl douban                    # Full crawl
scrapy crawl douban -s CLOSESPIDER_ITEMCOUNT=5  # Test
pytest tests/ -v                       # 29 tests
```

## Version History

| Version | Changes |
|---------|---------|
| v2.0 | Fixed SQL injection, immutable items, 29 tests, .env config |
| v1.0 | Basic Scrapy spider + MySQL pipeline |

## Related

- [[Projects|All Projects]]
- [[毕业论文]]
- [[Dev-Environment|Dev Environment]]
