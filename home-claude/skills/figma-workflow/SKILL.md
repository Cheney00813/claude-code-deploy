---
name: figma-workflow
description: >
  Figma 设计到代码工作流。复制 Figma 链接 → 提取设计规格 → 生成代码 → 审查对齐。
  自动获取 colors/spacing/typography/components，生成匹配的 UI 代码。
  触发：Figma 链接、figma.com/file/、figma.com/design/、"设计稿转代码"、"figma to code"。
---

# Figma Design-to-Code Workflow

## 用途

从 Figma 设计文件提取设计规格，生成与之精确匹配的 UI 代码。消除"设计稿 vs 实现"的差异。

## 触发

- 用户粘贴 Figma 文件链接（`figma.com/file/...` 或 `figma.com/design/...`）
- 用户说 "设计稿转代码"、"figma to code"、"还原设计稿"
- `/figma` 命令（如有）

## 工作流

### Step 1: 提取 Figma 信息

从 Figma 链接中提取 `file_key` 和可选的 `node_id`：

```
https://www.figma.com/file/ABC123/Project-Name?node-id=1-2
                               ^^^^^^              ^^^
                              file_key           node_id
```

调用 Figma MCP：
- `get_figma_file` — 获取整个文件结构
- `get_figma_file_nodes` — 获取特定节点详情
- `get_figma_file_styles` — 提取设计令牌（颜色、排版、间距）
- `get_figma_file_components` — 提取组件库

### Step 2: 分析设计规格

从 Figma 数据中提取：

```markdown
## Design Tokens
- Primary color: #XXXXXX
- Text color: #XXXXXX
- Background: #XXXXXX
- Font: [family] [weight] [size]

## Spacing
- Section padding: XXpx
- Card gap: XXpx
- Component spacing: XXpx

## Components Needed
- Button (X variants)
- Card (Y states)
- Navigation (Z items)
```

### Step 3: 生成代码

基于提取的设计令牌生成代码：
- 使用 CSS 自定义属性或 Tailwind 配置映射设计令牌
- 组件结构与 Figma 层级对齐
- 状态（hover/focus/active/disabled）完整实现
- 响应式断点匹配设计稿

### Step 4: 验证对齐

对比检查：
- [ ] 颜色值精确匹配
- [ ] 字体家族/大小/行高匹配
- [ ] 间距/内边距匹配
- [ ] 圆角/阴影匹配
- [ ] 组件变体齐全

## 设计令牌映射

```
Figma                →  CSS/Tailwind
─────────────────────────────────────
Fill color           →  background-color / bg-*
Text color           →  color / text-*
Stroke color         →  border-color / border-*
Effect: shadow       →  box-shadow / shadow-*
Effect: blur         →  backdrop-blur / blur-*
Layout: padding      →  padding / p-*
Layout: gap          →  gap / gap-*
Typography: font     →  font-family / font-*
Typography: size     →  font-size / text-*
Typography: weight   →  font-weight / font-*
Corner radius        →  border-radius / rounded-*
```

## 示例

用户：`https://www.figma.com/file/ABC123/Dashboard?node-id=1-2 还原这个卡片组件`

→ 提取 file_key=ABC123, node_id=1-2
→ 调用 get_figma_file_nodes 获取卡片节点
→ 分析颜色、排版、间距、阴影
→ 生成 React 卡片组件代码
→ 自检：颜色匹配、间距匹配、状态完整

## 边界

- 复杂动画/交互需人工补充（Figma 不导出动画曲线）
- 图片资源需单独导出（get_figma_images）
- SVG 图标考虑用内联 SVG 或图标库替代
- 设计系统中已有的组件优先复用，不从零生成
