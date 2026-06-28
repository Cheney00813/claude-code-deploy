---
name: browser-use
description: >-
  Browser automation via direct CDP (Chrome DevTools Protocol).
  2x faster than Playwright, ~50ms command latency.
  Use when browsing websites, filling forms, taking screenshots,
  extracting data, or automating any web interaction.
version: 1.0.0
---

# Browser Use — Browser Automation Skill

## Overview

Browser Use is a fast, token-efficient browser automation tool that uses direct
Chrome DevTools Protocol (CDP) instead of Playwright. It keeps a persistent
daemon running so the browser stays alive between commands.

## Quick Start

```bash
# Navigate to a URL
browser-use open https://example.com

# Get clickable elements with indices
browser-use state

# Click element by index (from state output)
browser-use click 0

# Type into input field
browser-use input 3 "hello@example.com"

# Take screenshot
browser-use screenshot page.png

# Close the browser
browser-use close
```

## Browser Modes

| Mode | Command | Description |
|------|---------|-------------|
| Headless (default) | `browser-use open <url>` | Fast, invisible, no GUI |
| Headed | `browser-use open <url> --headed` | Visible window for debugging |
| Profile | `browser-use open <url> --profile "Default"` | Use your real Chrome + logins |
| Connect | `browser-use open <url> --connect` | Auto-discover running Chrome via CDP |

## Core Commands

### open — Navigate to a URL
```bash
browser-use open <url> [--headed] [--profile <name>] [--connect]
```

### state — Get page state (clickable elements)
```bash
browser-use state
```
Returns a list of interactive elements with indices (0, 1, 2, ...).
Each element shows its tag type, text, and attributes.

### click — Click an element by index
```bash
browser-use click <index>
```
Use indices from `browser-use state` output.

### double-click — Double click an element
```bash
browser-use double-click <index>
```

### right-click — Right click an element
```bash
browser-use right-click <index>
```

### hover — Hover over an element
```bash
browser-use hover <index>
```

### input — Type text into an input field
```bash
browser-use input <index> "<text>"
```
This clicks the element first, then types the text character by character.

### press — Press a keyboard key
```bash
browser-use press Enter
browser-use press Tab
browser-use press Escape
```

### scroll — Scroll the page
```bash
browser-use scroll down
browser-use scroll up
browser-use scroll to-bottom
browser-use scroll to-top
```

### back / forward — Navigate history
```bash
browser-use back
browser-use forward
```

### refresh — Reload the page
```bash
browser-use refresh
```

### screenshot — Take a screenshot
```bash
browser-use screenshot <filename.png>
```
Saves a PNG screenshot of the current page.

### get-text — Extract text from an element
```bash
browser-use get-text <index>
```

### get-url — Get current page URL
```bash
browser-use get-url
```

### get-title — Get current page title
```bash
browser-use get-title
```

### execute — Run JavaScript in the page
```bash
browser-use execute "document.querySelector('.btn').click()"
```

### wait — Wait for a condition
```bash
browser-use wait <ms>                    # Wait N milliseconds
browser-use wait selector ".loading"     # Wait for element to appear
browser-use wait load                    # Wait for page load
```

### close — Close the browser
```bash
browser-use close
```

## Workflow Patterns

### Pattern 1: Basic Navigation & Data Extraction
```
1. browser-use open https://example.com
2. browser-use state           → see what's on the page
3. browser-use get-text 5       → extract text from element 5
4. browser-use screenshot result.png
5. browser-use close
```

### Pattern 2: Form Filling
```
1. browser-use open https://example.com/login
2. browser-use state
3. browser-use input 0 "user@example.com"    → email field
4. browser-use input 1 "mypassword"          → password field
5. browser-use click 2                       → submit button
6. browser-use wait load
7. browser-use get-title                     → verify login success
```

### Pattern 3: Search & Scrape
```
1. browser-use open https://www.google.com
2. browser-use state
3. browser-use input 0 "claude code skills"
4. browser-use press Enter
5. browser-use wait load
6. browser-use state                          → see search results
7. Loop: browser-use get-text N for each result
8. browser-use close
```

## Tips

- **Use `state` frequently** — it's your eyes on the page
- **Indices may change** after page updates, always re-run `state`
- **Start headless**, switch to `--headed` when debugging
- **Use `wait`** after navigation and form submissions
- **Use `screenshot`** to verify visual state
- **Keep sessions short** — close the browser when done
- **For authenticated sites**, use `--profile "Default"` to reuse your Chrome profile

## Installation (if CLI not installed)

```bash
# macOS / Linux
curl -fsSL https://browser-use.com/cli/install.sh | bash

# Or via npm
npm install -g browser-use

# Or via pip
pip install browser-use
```

## Troubleshooting

- **"browser-use: command not found"** → CLI not installed, use install script above
- **"Failed to connect"** → Make sure Chrome/Chromium is installed
- **"Element not found"** → Re-run `browser-use state`, the page may have changed
- **"Permission denied"** → Try with `--connect` to use your existing Chrome
