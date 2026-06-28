---
name: github-trending-sticky
description: >
  Deploy a desktop sticky note widget that displays daily GitHub trending projects.
  Use this skill whenever the user mentions GitHub trending, daily GitHub projects,
  GitHub 每日趋势, desktop sticky note for repos, GitHub widget, trending repositories
  notification, or wants to see what's hot on GitHub today. Also trigger when the user
  asks for a desktop gadget, desktop widget, or any kind of daily digest/notification
  about open source projects. This skill bundles all scripts needed to deploy the full
  system in one shot — just run the setup and the sticky note appears.
---

# GitHub Trending Desktop Sticky Note

Deploy a cyberpunk-themed desktop sticky note that fetches and displays the top 10
most-starred GitHub repositories from the past 7 days. Updates automatically every
6 hours via a lightweight background scheduler.

## What you get

- **Cyberpunk terminal aesthetic** — dark theme, neon accents, scanline overlay, CRT vignette
- **Live data** — fetches real trending repos via `gh api` (authenticated, no rate-limit headaches)
- **Auto-updating** — background scheduler runs every 6 hours + on login
- **Auto-start** — shortcut in startup folder, sticky note appears on boot
- **Clickable** — each repo name links directly to its GitHub page
- **Fault-tolerant** — retries with exponential backoff, falls back to cache, tracks freshness

## Prerequisites

The target machine needs:

| Dependency | Check | Install |
|-----------|-------|---------|
| Python 3.9+ | `python --version` | https://python.org |
| GitHub CLI | `gh --version` | https://cli.github.com |
| gh authenticated | `gh auth status` | `gh auth login` |
| Web browser | Any modern browser | — |

## Quick start

1. **Confirm prerequisites** — run the checks above
2. **Deploy the scripts** — copy `scripts/` to a folder on the user's desktop (e.g. `~/Desktop/github-sticky/`)
3. **Run once manually** to verify: `python fetch_trending.py`
4. **Launch**: double-click `open_sticky.bat` (Windows) or run `open_sticky.sh` (Unix)
5. **For auto-start on boot**, copy a shortcut to the OS startup folder

That's it. The sticky note appears on screen.

## Bundled scripts

### `scripts/fetch_trending.py`
The core. Fetches trending repos via `gh api`, validates the response with a custom
exception hierarchy, handles partial failures, regenerates `sticky.html`. Contains
the full HTML/CSS inline — no external dependencies beyond Python stdlib.

Key features:
- Custom exception tree: `StickyError → ApiError / NetworkError / ParseError / ...`
- Retry with exponential backoff (3 attempts)
- Cache with ISO timestamp + 24h TTL freshness tracking
- Atomic file writes (`.tmp` → `os.replace`)
- Domain types via frozen dataclasses with `from_api_item()` validators
- Exit codes: 0=live success, 1=cache fallback, 2=fatal

### `scripts/scheduler.py`
Lightweight background process. Runs `fetch_trending.py` on a schedule, tracks job
state in a JSON log. No Celery/Redis needed — pure stdlib.

Job state machine: `PENDING → RUNNING → SUCCEEDED / FAILED`

Schedule:
- Immediate run on startup
- Every 6 hours thereafter
- After 3+ consecutive failures → retry every 30 minutes
- After 10 consecutive failures → back to 6-hour interval
- Graceful shutdown on SIGTERM/SIGINT

### `scripts/open_sticky.bat` (Windows)
Launcher that starts the scheduler in the background (hidden window via `pythonw`),
waits 5 seconds for the first fetch, then opens `sticky.html` in the default browser.

### `scripts/open_sticky.sh` (macOS/Linux)
Unix equivalent. Starts scheduler in background, opens the HTML file.

## Architecture

```
open_sticky.bat / .sh
├── scheduler.py (background, persistent)
│   ├── On startup → fetch_trending.py → sticky.html
│   ├── Every 6h   → fetch_trending.py → sticky.html
│   └── State tracked in scheduler_state.json + scheduler.log
└── sticky.html (browser, auto-refresh every 2h)
```

## Customization

Users can tweak these constants at the top of `fetch_trending.py` and `scheduler.py`:

| Setting | Default | Where |
|---------|---------|-------|
| `MAX_REPOS` | 10 | fetch_trending.py |
| `SEARCH_WINDOW_DAYS` | 7 | fetch_trending.py |
| `MAX_RETRIES` | 3 | fetch_trending.py |
| `UPDATE_INTERVAL_HOURS` | 6 | scheduler.py |
| `MORNING_UPDATE_HOUR` | 9 | scheduler.py |

## Troubleshooting

| Problem | Likely cause | Fix |
|---------|-------------|-----|
| "gh CLI not found" | GitHub CLI not installed | Install from https://cli.github.com |
| SSL certificate errors | Windows cert store issue | The skill uses `gh api` specifically to avoid this |
| Rate limit exceeded | Too many unauthenticated requests | Run `gh auth login` |
| Scheduler not running | Already running (idempotent) | Check `scheduler.log` |
| Stale data | Scheduler crashed | Restart via `open_sticky.bat` |
| Blank sticky note | API down + no cache | Wait; retry on next interval |

## Platform notes

- **Windows**: Uses `pythonw` for the scheduler (no console window). Launches via `.bat`.
- **macOS/Linux**: Uses `python3 &` for backgrounding. Launches via `.sh`.
- The HTML uses `-webkit-` prefixed CSS; works best in Chromium-based browsers.
