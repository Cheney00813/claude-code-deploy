---
name: compress-memory
description: >
  压缩自然语言记忆文件（CLAUDE.md、todos、偏好设置）为简洁格式。
  保留所有技术实质、代码、URL 和结构。原文件备份为 FILE.original.md。
  触发：/compress-memory FILEPATH 或 "压缩记忆文件"。
---

# Compress Memory

## 用途

将自然语言文件（.md, .txt, .typ, .tex, 无扩展名）压缩为简洁格式以节省输入 token。代码块、URL、路径、命令保留不变。原文件备份为 `<filename>.original.md`。

## 触发

`/compress-memory <filepath>` 或用户说"压缩记忆文件"、"压缩 CLAUDE.md"。

## 流程

1. 读取目标文件
2. 压缩自然语言部分（遵循下方规则）
3. 备份原文件为 `<filename>.original.md`
4. 将压缩版写入原文件路径
5. 报告压缩前后对比

## 压缩规则

### 去掉
- 冠词：a, an, the
- 填充词：just, really, basically, actually, simply, essentially, generally
- 客套话："sure"、"certainly"、"of course"、"happy to"、"I'd recommend"
- 模糊语："it might be worth"、"you could consider"、"it would be good to"
- 冗余表达："in order to" → "to"、"make sure to" → "ensure"
- 连接填充："however"、"furthermore"、"additionally"、"in addition"
- 中文填充：其实、基本上、一般来说、总的来说、非常、特别、十分
- 自指短语：我认为、我觉得、我来分析一下、让我解释一下

### 原封不动保留 (永不修改)
- 代码块（``` 及缩进代码）
- 内联代码（`反引号内容`）
- URL 和链接
- 文件路径
- 命令（npm install, git commit, docker build）
- 技术术语（库名、API 名、协议、算法）
- 专有名词（项目名、人名、公司名）
- 日期、版本号、数值
- 环境变量（$HOME, NODE_ENV）
- YAML frontmatter

### 保留结构
- 所有 markdown 标题（标题文本保留，正文压缩）
- 列表层级（保留嵌套层级）
- 编号列表（保留编号）
- 表格（压缩单元格文本，保留结构）

### 压缩
- 用短词替代长词
- 允许碎片句
- 合并重复的列表项
- 保留一个示例即可（多个相同模式的示例）

## 示例

原始：
> You should always make sure to run the test suite before pushing any changes to the main branch. This is important because it helps catch bugs early and prevents broken builds from being deployed to production.

压缩后：
> Run tests before push to main. Catch bugs early, prevent broken prod deploys.

原始：
> 你应该始终确保在推送任何更改到主分支之前运行测试套件。这很重要，因为它有助于尽早发现 bug 并防止损坏的构建被部署到生产环境。

压缩后：
> 推送前跑测试。提前发现 bug，防止损坏构建进生产。

## 边界

- 仅压缩自然语言文件（.md, .txt, .typ, .tex, 无扩展名）
- 绝不修改：.py, .js, .ts, .json, .yaml, .yml, .toml, .env, .lock, .css, .html
- 混合内容文件：仅压缩散文部分
- 原文件备份为 FILE.original.md 后再覆盖
- 永不压缩 FILE.original.md（跳过）
- 压缩后验证：代码块完整、URL 存在、标题不变
