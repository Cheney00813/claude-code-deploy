---
name: desk-cleaner
description: Windows桌面自动整理 — 30条扩展名规则，每日凌晨运行
metadata: 
  node_type: memory
  tags: 
    - python
    - windows
    - automation
    - desktop
  type: project
  originSessionId: 08f389e1-452f-48e1-ae3b-c0d09c0538da
---

# Desk Cleaner

**GitHub**: [Cheney00813/desk-cleaner](https://github.com/Cheney00813/desk-cleaner)
**Local**: `E:/Projects/desk-cleaner/`
**Status**: ✅ Active (daily at 2:00 AM)

## Rules (30+ extensions)

| Rule | Target |
|------|--------|
| `.mp4 .mp3 .wav .mkv .avi .flac` | Desktop/娱乐/ |
| `.pdf .docx .pptx .xlsx .csv` | D:/文档/ |
| `.ps1 .bat .sh .cmd .skill` | Desktop/开发工具/ |
| `.zip .apk .exe .msi .rar .7z` | E:/Tools/ |
| Project dirs (has `.git`/`CLAUDE.md`) | E:/Projects/ |
| Broken `.lnk` shortcuts | DELETE |
| Duplicate files (same name+size) | DELETE newer |
| Empty dirs | DELETE |

## Usage

```bash
python desk_cleaner.py --dry-run    # Preview only
python desk_cleaner.py              # Execute
python desk_cleaner.py -v           # Verbose with errors

# Setup daily auto-run
powershell -File setup_task.ps1

# One-click from desktop
双击 桌面/开发工具/整理桌面.bat
```

## Related

- [[github-trending-sticky|GitHub Sticky]]
- [[policy-watch|Policy Watch]]
- [[Projects|All Projects]]
