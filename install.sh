#!/usr/bin/env bash
# ============================================================
# Claude Code 一键部署脚本 — Linux / macOS / WSL
# 恢复全部 AI 开发环境：配置、规则、Agent、Skill、记忆
# ============================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="$SCRIPT_DIR/home-claude"
DEST="$HOME/.claude"
NOW=$(date '+%Y-%m-%d_%H-%M-%S')

# ── 颜色 ──
RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; CYAN='\033[0;36m'; NC='\033[0m'
info()  { echo -e "${GREEN}[✓]${NC} $1"; }
warn()  { echo -e "${YELLOW}[!]${NC} $1"; }
err()   { echo -e "${RED}[✗]${NC} $1"; }
step()  { echo -e "\n${CYAN}━━━ $1 ━━━${NC}"; }

echo ""
echo "  ╔══════════════════════════════════════════╗"
echo "  ║   🧠 Claude Code 一键部署               ║"
echo "  ║   配置 · 规则 · Agent · Skill · 记忆    ║"
echo "  ╚══════════════════════════════════════════╝"
echo ""

# ── 0. 前置检查 ──
step "前置检查"
command -v node >/dev/null 2>&1 || { err "需要 Node.js，请先安装 https://nodejs.org"; exit 1; }
info "Node.js $(node --version)"

if [ ! -d "$SRC" ]; then
  err "找不到源目录: $SRC"
  err "请确保在 claude-code-deploy 仓库根目录运行此脚本"
  exit 1
fi
info "源目录: $SRC"

# ── 1. 备份现有配置 ──
step "备份现有配置"
if [ -d "$DEST" ]; then
  BACKUP="$HOME/.claude.backup.$NOW"
  cp -r "$DEST" "$BACKUP"
  info "已备份到: $BACKUP"
else
  warn "~/.claude 不存在，跳过备份"
fi

# ── 2. 创建目录结构 ──
step "创建目录结构"
mkdir -p "$DEST"/{rules/core,agents,skills,hooks,commands,learnings,ecc,rules-archive,scripts,memory}
info "目录已创建"

# ── 3. 部署配置 ──
step "部署核心配置"
cp "$SRC/CLAUDE.md"        "$DEST/CLAUDE.md"        && info "CLAUDE.md"
cp "$SRC/AGENTS.md"         "$DEST/AGENTS.md"         && info "AGENTS.md"
cp "$SRC/settings.json"     "$DEST/settings.json"     && info "settings.json"
cp "$SRC/keybindings.json"  "$DEST/keybindings.json"  && info "keybindings.json"
cp "$SRC/marketplace.json"  "$DEST/marketplace.json"  && info "marketplace.json"
cp "$SRC/.claudeignore"     "$DEST/.claudeignore"     && info ".claudeignore"

# ── 4. 部署规则 ──
step "部署规则体系"
cp -r "$SRC/rules/"*        "$DEST/rules/"            && info "core rules"
cp -r "$SRC/ecc/"*           "$DEST/ecc/"              && info "ECC rules"
cp -r "$SRC/rules-archive/"* "$DEST/rules-archive/"    && info "rules archive"

# ── 5. 部署 Agents ──
step "部署 Agent 定义 ($(find "$SRC/agents" -type f -name '*.md' | wc -l) 个)"
cp -r "$SRC/agents/"*       "$DEST/agents/"           && info "agents 部署完成"

# ── 6. 部署 Skills ──
step "部署 Skills ($(find "$SRC/skills" -maxdepth 1 -type d | wc -l) 个)"
cp -r "$SRC/skills/"*       "$DEST/skills/"           && info "skills 部署完成"

# ── 7. 部署 Hooks / Commands / Scripts ──
step "部署 Hooks & Commands"
cp -r "$SRC/hooks/"*        "$DEST/hooks/"            && info "hooks"
cp -r "$SRC/commands/"*     "$DEST/commands/"         && info "commands"
cp -r "$SRC/scripts/"*      "$DEST/scripts/"          && info "scripts"

# ── 8. 部署学习日志 ──
step "部署学习日志"
cp -r "$SRC/learnings/"*    "$DEST/learnings/"        && info "learnings"

# ── 9. 部署持久记忆 ──
step "部署持久记忆"
cp -r "$SRC/memory/"*       "$DEST/memory/"           && info "memory"

# ── 10. Skill 同步到 F 盘（可选） ──
step "可选: Skill 同步到 /f/skills/"
if [ -d "/f" ]; then
  mkdir -p /f/skills
  cp -ruv "$SRC/skills/"* /f/skills/ 2>/dev/null && info "Skills 已同步到 /f/skills/"
else
  warn "F 盘不存在，跳过同步（仅 Linux/macOS 用户忽略此警告）"
fi

# ── 11. settings.local.json ──
step "本地设置"
if [ ! -f "$DEST/settings.local.json" ]; then
  cp "$SRC/settings.local.json" "$DEST/settings.local.json"
  info "settings.local.json 已创建（模板，请在新电脑上按需调整）"
else
  warn "settings.local.json 已存在，保留现有版本"
fi

# ── 总结 ──
echo ""
echo "  ╔══════════════════════════════════════════╗"
echo "  ║   ✅ 部署完成！                         ║"
echo "  ╚══════════════════════════════════════════╝"
echo ""
echo "  下一步:"
echo "  1. 编辑 ~/.claude/settings.json → 填入 API 密钥"
echo "  2. 编辑 ~/.claude/settings.local.json → 按需添加本地权限"
echo "  3. 重启 Claude Code 或终端"
echo ""
if [ -n "${BACKUP:-}" ]; then
  echo "  旧配置备份: $BACKUP"
fi
echo ""
