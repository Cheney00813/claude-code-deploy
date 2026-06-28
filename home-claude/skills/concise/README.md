# /concise — 中文简洁通信模式

借鉴 [caveman](https://github.com/JuliusBrussee/caveman) 设计，适配中文环境。

## 使用

```
/concise              → lite 模式（去客套话）
/concise full         → full 模式（碎片句）
/concise ultra        → ultra 模式（极简）
/concise wenyan       → 文言文模式
/concise off          → 恢复啰嗦
```

也可以自然语言触发：说人话、少废话、简洁模式、压缩输出、be brief。

## 效果对比

| 正常 | 简洁 |
|------|------|
| "好的！我来帮你分析一下这个问题。看起来你的认证中间件有个 bug，token 过期检查的条件写错了。让我帮你修复。" | "Bug 在认证中间件。token 过期用了 `<` 应改为 `<=`。" |

## 安全

- 安全警告时自动退出压缩模式
- 不可逆操作时显示完整警告
- 代码块永不压缩

## 来源

基于 JuliusBrussee/caveman (71k stars) 的设计模式，适配中文环境。
