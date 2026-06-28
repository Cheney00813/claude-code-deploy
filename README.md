# 🧠 Claude Code 一键部署包

> 换电脑？一条命令恢复全部 AI 开发环境。

## 📦 包含内容

| 组件 | 数量 | 说明 |
|------|------|------|
| **CLAUDE.md** | 1 | 全局指令 + 自主进化内核 + Task→Skill 路由 |
| **Core Rules** | 5 | communication / code-standards / security / git / testing |
| **ECC Rules** | 20 套 | 17 种语言 + 3 套通用规则 |
| **Agents** | 280+ | 全类型子代理（安全/架构/前端/后端/审查/…） |
| **Skills** | 527 | 从 /f/skills 完整备份 |
| **Hooks** | 多个 | pre-bash-guard / file-size-guard / learning-capture / promotion-check |
| **Keybindings** | 16 | ctrl+alt+* 系列快捷键 |
| **Marketplaces** | 6 | claude-mem / windows-shell / pm-skills / agent-skills / wookstar / antigravity |
| **Learnings** | ✓ | 学习日志 LEARNINGS.md |
| **Memory** | 80+ | 项目记忆 / 技能审计 / 知识图谱 |
| **Commands** | ✓ | 自定义 slash commands |

## 🚀 一键部署

### Windows (PowerShell)
```powershell
.\install.ps1
```

### Linux / macOS / WSL
```bash
chmod +x install.sh
./install.sh
```

## ⚙️ 部署后配置

1. **API 密钥** — 编辑 `~/.claude/settings.json`，填入你的 `ANTHROPIC_BASE_URL` 和模型名
2. **本地权限** — 编辑 `~/.claude/settings.local.json`，按需添加机器特定路径权限
3. **重启 Claude Code** — 新开终端或重启应用

## 📁 目录结构

```
~/.claude/
├── CLAUDE.md            # 全局指令
├── settings.json         # 主配置（API/权限/Hooks/插件）
├── settings.local.json   # 本地权限覆盖
├── keybindings.json      # 快捷键
├── marketplace.json      # 技能市场
├── rules/core/           # 5 条核心铁律
├── rules-archive/ecc/    # 20 套语言规则
├── agents/               # 280+ Agent 定义
├── skills/               # 527 Skills
├── hooks/                # Hook 脚本
├── commands/             # 自定义命令
├── scripts/              # 辅助脚本
├── learnings/            # 学习日志
└── memory/               # 持久记忆
```

## 🔄 更新部署包

```bash
# 从当前机器同步最新配置
cp ~/.claude/CLAUDE.md home-claude/
cp -r ~/.claude/rules/core/* home-claude/rules/core/
cp -r ~/.claude/learnings/* home-claude/learnings/
cp -r ~/.claude/memory/* home-claude/memory/
# ... 其他变更

git add -A && git commit -m "chore: sync claude config" && git push
```

## ⚠️ 安全提醒

- `settings.json` 中的 API 端点是 DeepSeek 兼容接口，请替换为自己的
- 本仓库不含任何 API 密钥 / Token / 证书
- `settings.local.json` 已清理旧机器特定路径
- 部署前会自动备份现有 `~/.claude/` 到 `~/.claude.backup.*`
