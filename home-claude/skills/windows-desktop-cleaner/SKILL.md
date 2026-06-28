---
name: windows-desktop-cleaner
description: |
  Windows 桌面自动整理工具。扫描桌面散落文件，按扩展名规则归档，
  删除无效快捷方式和重复文件。触发词：整理桌面、桌面清理、desk clean、
  自动归档、desktop organize。
---

# Windows Desktop Cleaner

基于 `desk-cleaner` 项目 (E:/Projects/desk-cleaner/) 的实战经验构建。

## 触发条件

- "整理桌面" / "自动整理桌面"
- "清理桌面文件"
- "desk clean" / "desktop organize"
- "检查桌面是否有散落的新文件，按规则归档"

## 归档规则

| 扩展名 | 目标目录 | 说明 |
|--------|----------|------|
| `.mp4` `.mp3` `.wav` `.mkv` `.avi` `.flac` `.mov` | `桌面/娱乐/` | 音视频媒体 |
| `.pdf` `.docx` `.pptx` `.xlsx` `.csv` `.doc` `.xls` `.txt` | `D:/文档/` | 文档表格 |
| `.ps1` `.bat` `.sh` `.cmd` `.skill` `.py` `.js` `.ts` | `桌面/开发工具/` | 脚本工具 |
| `.zip` `.apk` `.exe` `.msi` `.rar` `.7z` `.iso` | `E:/Tools/` | 安装包 |
| 项目目录 (含 `.git` 或 `CLAUDE.md`) | `E:/Projects/` | 代码项目 |

## 执行流程

### 1. 扫描阶段
```bash
ls -la "C:/Users/Administrator/Desktop/" --group-directories-first
```
- 列出桌面根目录所有文件和子目录
- 排除 `desktop.ini`（系统文件）
- 统计文件类型分布

### 2. 快捷方式验证
```powershell
$ws = New-Object -ComObject WScript.Shell
Get-ChildItem "$env:USERPROFILE\Desktop" -Recurse -Filter "*.lnk" | ForEach-Object {
    $target = $ws.CreateShortcut($_.FullName).TargetPath
    if ($target -and (Test-Path $target)) {
        Write-Output "VALID: $($_.Name)"
    } else {
        Write-Output "BROKEN: $($_.Name) -> DELETE"
    }
}
```
- 有效快捷方式：保留
- 无效快捷方式（目标不存在）：**删除**

### 3. 重复文件检测
```bash
find . -maxdepth 1 -type f -not -name "*.lnk" -not -name "*.url" -not -name "desktop.ini" -printf "%s\t%f\n" | sort | uniq -D
```
- 同名 + 同大小 = 重复 → 保留旧文件，**删除新文件**

### 4. 执行移动
```bash
mv "$file" "$target_dir/"
```
- 创建目标目录（如不存在）
- 文件名冲突时添加 `_1`、`_2` 后缀
- 记录所有操作到日志

### 5. 子目录检查
已存在的分类子目录（`娱乐/` `工具/` `开发工具/` `通讯/`）中的文件也需要检查是否符合该目录的分类规则。

## 安全规则

- **NEVER** 删除或移动 `desktop.ini`
- **NEVER** 移动正在使用的文件（检查文件锁）
- **ALWAYS** 先用 `--dry-run` 预览，确认后再执行
- **ALWAYS** 在移动前验证目标目录存在或可创建
- 大文件（>1GB）移动前需用户确认

## 不可变性原则

所有文件操作遵循 ECC 不可变性规则：
- 扫描结果返回新的 `ScanResult` 对象，不修改原始数据
- 每个文件操作都是原子性的（成功或回滚）
- 操作日志不可变（追加模式）

## 输出格式

```
桌面整理报告
═══════════════════════════════
📂 扫描: X 个文件 (Y 个散落)
📁 移动: N 个文件 → 目标目录
🗑️  删除: M 个无效快捷方式
⏭️  跳过: K 个文件 (无匹配规则)
⚠️  错误: E 个文件 (权限/锁定)
═══════════════════════════════
✅ 完成
```

## 已知项目引用

- `desk-cleaner`: `E:/Projects/desk-cleaner/` (30+规则, pytest, TDD)
- 每日自动运行: Windows Task Scheduler, 凌晨 2:00

## 常见问题处理

| 问题 | 解决 |
|------|------|
| 目标目录不存在 | 自动创建 (mkdir -p) |
| 文件名冲突 | 添加 `_N` 后缀 |
| 无扩展名文件 | 跳过并报告 |
| 符号链接/交接点 | 解析目标后处理 |
| 文件被占用 | 跳过并报告错误 |
