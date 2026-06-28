---
name: policy-watch
description: 人社厅政策文件监控 — 宁夏/江苏/南京自动检测
metadata: 
  node_type: memory
  tags: 
    - python
    - web-scraping
    - policy
    - automation
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# Policy Watch

**GitHub**: [Cheney00813/policy-watch](https://github.com/Cheney00813/policy-watch)
**Local**: `E:/Projects/policy-watch/`
**Status**: ✅ Active

## Monitored Sources

| Source | URL | Status |
|--------|-----|--------|
| 宁夏人社厅 | hrss.nx.gov.cn | ✅ |
| 江苏人社厅 | jshrss.jiangsu.gov.cn | ✅ |
| 南京市人社局 | rsj.nanjing.gov.cn | ⚠️ 403 (需要 User-Agent) |

## How It Works

```
policy_watch.py
    │
    ├── fetch HTML from 3 sources
    ├── parse <a> links matching policy patterns
    ├── compare against seen_docs.json
    ├── new docs → new_policies.md report
    └── update seen_docs.json
```

## Usage

```bash
python policy_watch.py                  # Check all sources
python policy_watch.py --source nx      # Ningxia only
python policy_watch.py --dry-run        # Preview without saving
```

## Related Documents in Vault

- [[Imported/国家职业资格目录]]
- [[Imported/2.江苏省2026年政府补贴性职业技能培训职业（工种）指导目录]]
- [[Imported/附件1.江苏省2026年政府补贴性职业技能培训项目及职业培训补贴基准]]
- [[Imported/附件3.江苏省2026年高技能人才培训补贴紧缺型职业（工种）指导目录]]
- [[Imported/游泳救生员考核实施细则（2026版）_1775704004267]]

## Related

- [[Import-Hub|Import Hub]]
- [[Projects|All Projects]]
