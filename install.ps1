# ============================================================
# Claude Code 一键部署脚本 — Windows PowerShell
# 恢复全部 AI 开发环境：配置、规则、Agent、Skill、记忆
# ============================================================
param(
    [switch]$Force = $false
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$Src = Join-Path $ScriptDir "home-claude"
$Dest = "$env:USERPROFILE\.claude"
$Now = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"

function Write-Step { Write-Host "`n━━━ $($args[0]) ━━━" -ForegroundColor Cyan }
function Write-OK   { Write-Host "[✓] $($args[0])" -ForegroundColor Green }
function Write-Warn { Write-Host "[!] $($args[0])" -ForegroundColor Yellow }
function Write-Err  { Write-Host "[✗] $($args[0])" -ForegroundColor Red }

Write-Host ""
Write-Host "  ╔══════════════════════════════════════════╗"
Write-Host "  ║   🧠 Claude Code 一键部署 (Windows)      ║"
Write-Host "  ║   配置 · 规则 · Agent · Skill · 记忆     ║"
Write-Host "  ╚══════════════════════════════════════════╝"
Write-Host ""

# ── 0. 前置检查 ──
Write-Step "前置检查"
try {
    $nodeVersion = node --version 2>$null
    if ($LASTEXITCODE -ne 0) { throw "Node.js 未安装" }
    Write-OK "Node.js $nodeVersion"
} catch {
    Write-Err "需要 Node.js，请先安装 https://nodejs.org"
    Write-Err "或者运行: winget install OpenJS.NodeJS.LTS"
    exit 1
}

if (-not (Test-Path $Src)) {
    Write-Err "找不到源目录: $Src"
    Write-Err "请确保在 claude-code-deploy 仓库根目录运行此脚本"
    exit 1
}
Write-OK "源目录: $Src"

# ── 1. 备份现有配置 ──
Write-Step "备份现有配置"
if (Test-Path $Dest) {
    $Backup = "$env:USERPROFILE\.claude.backup.$Now"
    Copy-Item -Recurse $Dest $Backup
    Write-OK "已备份到: $Backup"
} else {
    Write-Warn "~/.claude 不存在，跳过备份"
}

# ── 2. 创建目录结构 ──
Write-Step "创建目录结构"
$dirs = @("rules\core", "agents", "skills", "hooks", "commands", "learnings", "ecc", "rules-archive", "scripts", "memory")
foreach ($d in $dirs) {
    $path = Join-Path $Dest $d
    if (-not (Test-Path $path)) { New-Item -ItemType Directory -Path $path -Force | Out-Null }
}
Write-OK "目录已创建"

# ── 3. 部署核心配置 ──
Write-Step "部署核心配置"
Copy-Item "$Src\CLAUDE.md"        "$Dest\CLAUDE.md"        -Force; Write-OK "CLAUDE.md"
Copy-Item "$Src\AGENTS.md"         "$Dest\AGENTS.md"         -Force; Write-OK "AGENTS.md"
Copy-Item "$Src\settings.json"     "$Dest\settings.json"     -Force; Write-OK "settings.json"
Copy-Item "$Src\keybindings.json"  "$Dest\keybindings.json"  -Force; Write-OK "keybindings.json"
Copy-Item "$Src\marketplace.json"  "$Dest\marketplace.json"  -Force; Write-OK "marketplace.json"
Copy-Item "$Src\.claudeignore"     "$Dest\.claudeignore"     -Force; Write-OK ".claudeignore"

# ── 4. 部署规则体系 ──
Write-Step "部署规则体系"
Copy-Item "$Src\rules\*"           "$Dest\rules"             -Recurse -Force; Write-OK "core rules"
Copy-Item "$Src\ecc\*"             "$Dest\ecc"               -Recurse -Force; Write-OK "ECC rules"
Copy-Item "$Src\rules-archive\*"   "$Dest\rules-archive"     -Recurse -Force; Write-OK "rules archive"

# ── 5. 部署 Agents ──
$agentCount = (Get-ChildItem "$Src\agents" -Filter "*.md" -Recurse).Count
Write-Step "部署 Agent 定义 ($agentCount 个)"
Copy-Item "$Src\agents\*"          "$Dest\agents"            -Recurse -Force; Write-OK "agents 部署完成"

# ── 6. 部署 Skills ──
$skillCount = (Get-ChildItem "$Src\skills" -Directory).Count
Write-Step "部署 Skills ($skillCount 个)"
Copy-Item "$Src\skills\*"          "$Dest\skills"            -Recurse -Force; Write-OK "skills 部署完成"

# ── 7. 部署 Hooks / Commands / Scripts ──
Write-Step "部署 Hooks & Commands"
Copy-Item "$Src\hooks\*"           "$Dest\hooks"             -Recurse -Force; Write-OK "hooks"
Copy-Item "$Src\commands\*"        "$Dest\commands"          -Recurse -Force; Write-OK "commands"
Copy-Item "$Src\scripts\*"         "$Dest\scripts"           -Recurse -Force; Write-OK "scripts"

# ── 8. 部署学习日志 ──
Write-Step "部署学习日志"
Copy-Item "$Src\learnings\*"       "$Dest\learnings"         -Recurse -Force; Write-OK "learnings"

# ── 9. 部署持久记忆 ──
Write-Step "部署持久记忆"
Copy-Item "$Src\memory\*"          "$Dest\memory"            -Recurse -Force; Write-OK "memory"

# ── 10. settings.local.json ──
Write-Step "本地设置"
$localDest = Join-Path $Dest "settings.local.json"
if (-not (Test-Path $localDest)) {
    Copy-Item "$Src\settings.local.json" $localDest
    Write-OK "settings.local.json 已创建（模板，请在新电脑上按需调整）"
} else {
    Write-Warn "settings.local.json 已存在，保留现有版本"
}

# ── 总结 ──
Write-Host ""
Write-Host "  ╔══════════════════════════════════════════╗"
Write-Host "  ║   ✅ 部署完成！                         ║"
Write-Host "  ╚══════════════════════════════════════════╝"
Write-Host ""
Write-Host "  下一步:"
Write-Host "  1. 编辑 ~/.claude/settings.json → 填入 API 密钥"
Write-Host "  2. 编辑 ~/.claude/settings.local.json → 按需添加本地权限"
Write-Host "  3. 重启 Claude Code 或终端"
Write-Host ""
if ($Backup) {
    Write-Host "  旧配置备份: $Backup"
}
Write-Host ""
