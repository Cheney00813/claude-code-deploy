---
name: python-cli-patterns
description: |
  Python CLI 应用开发模式，基于 Click/Typer 框架。覆盖命令结构、参数设计、
  TDD 测试、错误处理、配置管理。触发词：Python CLI、Click、Typer、命令行工具、
  写一个 CLI、command line tool、argparse。
---

# Python CLI Patterns

基于 `desk-cleaner` 和 `github-sticky` 项目的实战经验。

## 技术栈选择

| 框架 | 适用场景 | 推荐度 |
|------|----------|--------|
| **Click** | 中型 CLI、需要装饰器风格、多子命令 | ⭐⭐⭐ 首选 |
| **Typer** | 利用类型注解、现代 Python | ⭐⭐⭐ 首选 |
| **argparse** | 简单工具、零依赖需求 | ⭐⭐ |
| **Fire** | 快速原型、AI 自动生成 CLI | ⭐ |

**本项目选择 Click**（成熟稳定、装饰器清晰、社区大）

## 项目结构

```
src/my_cli/
├── __init__.py
├── cli/
│   ├── __init__.py
│   └── main.py          # Click 入口 + 全局选项
├── commands/
│   ├── __init__.py       # 注册所有子命令
│   ├── scan.py
│   └── clean.py
├── core/
│   ├── __init__.py
│   ├── engine.py         # 核心逻辑
│   └── models.py         # 不可变数据类
├── config/
│   ├── __init__.py
│   ├── defaults.py       # 默认配置常量
│   └── loader.py         # YAML/ENV 配置加载
├── reporter/
│   ├── __init__.py
│   ├── console.py        # 终端输出
│   └── logger.py         # 文件日志
└── exceptions.py         # 自定义异常层次

tests/
├── unit/
│   ├── test_commands.py
│   ├── test_engine.py
│   └── test_config.py
├── integration/
│   └── test_cli_flow.py
└── conftest.py
```

## Click 命令模式

### 入口点 (main.py)
```python
import click
from desk_cleaner.commands import register_commands

@click.group()
@click.option("--verbose", "-v", is_flag=True, help="详细输出")
@click.option("--config", type=click.Path(exists=True), help="配置文件路径")
@click.pass_context
def cli(ctx: click.Context, verbose: bool, config: str | None) -> None:
    """Desk Cleaner — Windows 桌面自动整理工具"""
    ctx.ensure_object(dict)
    ctx.obj["verbose"] = verbose
    ctx.obj["config"] = config

register_commands(cli)  # 注册子命令

if __name__ == "__main__":
    cli()
```

### 子命令模式
```python
@click.command()
@click.option("--dry-run", is_flag=True, help="预览模式，不实际移动文件")
@click.option("--desktop", type=click.Path(exists=True), help="桌面路径（默认自动检测）")
@click.pass_context
def clean(ctx: click.Context, dry_run: bool, desktop: str | None) -> None:
    """扫描并整理桌面文件"""
    config = load_config(ctx.obj.get("config"))
    scanner = DesktopScanner(desktop or get_desktop_path())
    result = scanner.scan()
    # ...
```

## TDD 测试模式 (Click + pytest)

### 测试 CLI 命令
```python
from click.testing import CliRunner
from desk_cleaner.cli.main import cli

def test_cli_help_works():
    """CLI --help should show usage and exit 0."""
    runner = CliRunner()
    result = runner.invoke(cli, ["--help"])
    assert result.exit_code == 0
    assert "Desk Cleaner" in result.output

def test_dry_run_no_files_moved(tmp_path):
    """--dry-run should report actions without moving files."""
    runner = CliRunner()
    result = runner.invoke(cli, ["clean", "--dry-run", "--desktop", str(tmp_path)])
    assert result.exit_code == 0
    assert "[DRY RUN]" in result.output
```

### 测试核心逻辑（隔离）
```python
def test_scanner_detects_files(temp_desktop):
    """Scanner should enumerate all files on desktop."""
    from desk_cleaner.scanner.desktop import DesktopScanner
    
    scanner = DesktopScanner(temp_desktop)
    result = scanner.scan()
    
    assert result.total_files > 0
    assert any(a.file_path.name == "test.mp4" for a in result.actions)
```

## 错误处理层次

```python
# 自定义异常层次（不可变）
class DeskCleanerError(Exception):
    exit_code: int = 1

class ConfigError(DeskCleanerError):
    exit_code = 2  # 配置错误

class PermissionError(DeskCleanerError):
    exit_code = 3  # 权限错误

class FileLockedError(DeskCleanerError):
    exit_code = 4  # 文件被占用
```

## 退出码约定

| 退出码 | 含义 |
|--------|------|
| 0 | 成功 |
| 1 | 一般错误 |
| 2 | 配置/参数错误 |
| 3 | 权限错误 |
| 4 | 文件占用 |

## 配置管理 (YAML)

```yaml
# ~/.config/desk-cleaner/rules.yml
rules:
  - extensions: [".mp4", ".mkv", ".avi"]
    target_dir: "Desktop/娱乐/"
    category: "视频"
  - extensions: [".pdf", ".docx"]
    target_dir: "D:/文档/"
    category: "文档"
auto_create_dirs: true
log_dir: "~/.desk-cleaner/logs/"
```

## 不可变数据类

```python
from dataclasses import dataclass, field
from pathlib import Path

@dataclass(frozen=True)  # 不可变！
class FileAction:
    file_path: Path
    action: str  # MOVE | DELETE | SKIP | ERROR
    target_path: Path | None = None
    reason: str = ""

@dataclass(frozen=True)
class ScanResult:
    desktop_path: Path
    total_files: int
    actions: tuple[FileAction, ...]  # 不可变 tuple
    errors: tuple[tuple[Path, str], ...]
```

## 命名约定

- CLI 命令: 动词小写 (`scan`, `clean`, `setup`)
- 选项: `--kebab-case` (`--dry-run`, `--auto-create`)
- 模块: `snake_case` (`file_actions.py`, `rule_engine.py`)
- 常量: `UPPER_SNAKE_CASE` (`DEFAULT_RULES`, `MAX_FILE_SIZE`)

## 反模式

| ❌ 避免 | ✅ 推荐 |
|---------|--------|
| 在 CLI 命令中直接操作文件 | 通过 core 模块抽象 |
| 使用 print() 输出 | 使用 Click.echo() / logger |
| 硬编码路径 | 使用 pathlib + 配置 |
| 静默吞异常 | 显式捕获 + 友好错误消息 |
| 可变全局状态 | 通过 Click Context 传递 |
| 一个文件放所有命令 | 按功能拆分子命令模块 |
