# Win2Pod `.w2p-skin` 主题包规格书

本文档说明如何创建、打包与测试 Win2Pod 的外部主题包（`.w2p-skin`）。

---

## 1. 格式总览与安全性限制

- **封装格式**：标准 ZIP 压缩文件，扩展名改为 `.w2p-skin`（开发测试时也支持直接读取文件夹）。
- **纯数据驱动**：不允许任何脚本执行；CSS 仅允许经过滤的 `--w2p-*` 自定义属性。
- **文件大小上限**：
  | 类型 | 上限 |
  |------|------|
  | `skin.json` | **256 KB** |
  | CSS 文件 | **64 KB** |
  | 单张图片资源（PNG） | **4 MB** |

---

## 2. 目录结构

```text
my-theme/
├── skin.json        # [必填] 主题配置文件 (Manifest)
├── preview.png      # [选填] 设置页预览图
├── bg_main.png      # [选填] 主窗口 / Win2Pod Player 背景图
├── bg_mini.png      # [选填] 迷你播放器背景图
├── bg_eq.png        # [选填] 均衡器背景图
└── viscolor.txt     # [选填] Winamp 格式 16 段频谱色彩定义
```

> 打包时请确保 `skin.json` 位于 ZIP **根目录**，不要多包一层文件夹。

---

## 3. `skin.json` 字段规格

### 3.1 基本信息

| 字段 | 必填 | 默认值 | 说明 |
|------|------|--------|------|
| `format_version` | 否 | `1` | 格式版本，目前固定为 `1` |
| `id` | **是** | — | 主题唯一标识符（建议小写英文、数字、连字符） |
| `name` | **是** | — | 主题显示名称 |
| `author` | 否 | `null` | 作者名称 |
| `version` | 否 | `null` | 主题版本（如 `"1.0.0"`） |
| `description` | 否 | `null` | 主题简介 |
| `base` | 否 | 内置默认 | 继承的内置基底主题（`SkinId`） |
| `is_dark` | 否 | 依 `base` | 是否为深色主题（`true` / `false`） |
| `palette` | 否 | `{}` | 色彩与圆角覆盖（未填写的字段自动继承 `base`） |

### 3.2 色彩格式

支持以下 Hex 格式：
- `#RGB`（例如 `#0F8`）
- `#RRGGBB`（例如 `#00FF88`）
- `#RRGGBBAA`（例如 `#00FF88CC`）

### 3.3 `palette` 覆盖字段

- **背景与边框**：
  - `bg_panel`、`bg_footer`、`bg_header`、`bg_card`
  - `bg_widget_inactive`、`bg_widget_hover`、`bg_widget_active`
  - `border_subtle`、`border_strong`
- **圆角数值（float）**：
  - `window_rounding`、`card_rounding`、`button_rounding`
- **文字色彩**：
  - `text_primary`、`text_secondary`、`text_muted`
- **强调与状态色**：
  - `accent_primary`、`accent_secondary`
  - `status_ok`、`status_warn`、`status_err`
- **按钮色彩群组**（每个群组可包含 `text`、`fill`、`stroke`）：
  - `btn_green`、`btn_blue`、`btn_gold`、`btn_cyan`、`btn_red`、`btn_inactive`
- **均衡器与 VFD**：
  - `eq_curve_stroke`、`eq_curve_fill`、`eq_grid_line`
  - `vfd_bg`、`vfd_fg`

---

## 4. 最小可用示例

`skin.json`：

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "深蓝底搭配霓虹青绿点缀",
  "is_dark": true,
  "palette": {
    "bg_panel": "#0B1020",
    "bg_header": "#0F172A",
    "bg_card": "#111C33",
    "border_subtle": "#243B64",
    "window_rounding": 8.0,
    "card_rounding": 6.0,
    "button_rounding": 4.0,
    "text_primary": "#E2E8F0",
    "text_secondary": "#94A3B8",
    "accent_primary": "#22D3EE",
    "accent_secondary": "#34D399",
    "vfd_bg": "#060B14",
    "vfd_fg": "#34D399"
  }
}
```

### 打包指令（PowerShell）

```powershell
# 在 my-theme 文件夹内执行
Compress-Archive -Path .\skin.json, .\* -DestinationPath ..\midnight-neon.zip -Force
Move-Item ..\midnight-neon.zip ..\midnight-neon.w2p-skin -Force
```

---

## 5. 安装与测试方式

1. **拖放安装**：直接将 `.w2p-skin` 文件拖进 Win2Pod 窗口。
2. **设置页导入**：打开设置页选择导入 `.w2p-skin` 文件。
3. **手动放置**：放入 `%APPDATA%\Win2Pod\skins\` 目录。

> **注意**：程序在正常结束时会清理未列入最近列表或当前未启用的孤儿皮肤缓存文件。测试期间请确保主题已导入并在列表中。

---

## 6. 使用 AI 辅助自动生成 `.w2p-skin`

你可以搭配 ChatGPT、Claude、Gemini 等 AI 工具，快速生成完整的主题配置文件甚至自动打包。

### 6.1 推荐工作流程

1. **准备风格描述**（或一张参考图片）：例如「温暖复古卡带机配色」、「赛博朋克紫粉霓虹」、「极简莫兰迪浅色」。
2. **将本规格书（或下方 Prompt 模板）贴给 AI**，要求输出合法的 `skin.json`。
3. **（选填）生成背景图**：使用 AI 绘图工具生成 `bg_main.png`、`bg_mini.png`、`bg_eq.png`（单张请小于 4 MB）。
4. **打包成 `.w2p-skin`**：将 `skin.json`（与图片）放入同一个文件夹，用上述 PowerShell 指令压缩并改扩展名。
5. **拖进 Win2Pod 预览微调**：如果对比度不足或文字看不清楚，再把截图或需求反馈给 AI 调整 Hex 色码。

### 6.2 可直接复制的 AI Prompt 模板

```text
请帮我创建一份符合 Win2Pod `.w2p-skin` 规格的 `skin.json` 主题文件。

主题风格需求：[在这里输入你的风格，例如：赛博朋克紫粉霓虹 / 温暖咖啡厅深色 / 北欧极简浅色]
深色或浅色：[深色 is_dark: true / 浅色 is_dark: false]

规格要求：
1. format_version 固定为 1。
2. 必填字段：id（小写英文与连字符）、name、palette。
3. 所有颜色必须使用 #RRGGBB 或 #RRGGBBAA 格式。
4. 请务必填写以下常用字段并确保文字与背景有足够对比度：
   - bg_panel, bg_header, bg_card, bg_footer
   - border_subtle, border_strong
   - text_primary, text_secondary, text_muted
   - accent_primary, accent_secondary
   - status_ok, status_warn, status_err
   - vfd_bg, vfd_fg
   - eq_curve_stroke, eq_curve_fill, eq_grid_line
   - window_rounding, card_rounding, button_rounding
5. 请只输出可直接存成 skin.json 的合法 JSON，不要加注释。
```

### 6.3 进阶：让 AI Coding Agent 一键生成并打包

如果你使用的是支持终端的 AI Agent（如 Antigravity / Claude Code），可以直接下指令：

> 「请参考 `docs/W2P_SKIN_SPEC.md`，帮我创建一个名为『Retro Amber』的深色琥珀复古主题，写出 `skin.json` 并打包成 `retro-amber.w2p-skin`。」

---

## 7. 常见错误排查

| 错误信息 | 可能原因与解法 |
|----------|----------------|
| `skin.json missing in skin pack` | ZIP 内多包了一层文件夹，请确认 `skin.json` 在压缩文件根目录 |
| `Invalid skin.json manifest` | JSON 语法错误（例如多余逗号、注释、类型错误） |
| `Entry '...' exceeds size limit` | 图片超过 4 MB、`skin.json` 超过 256 KB 或 CSS 超过 64 KB |
| `ZIP archive error` | 文件损坏或不是标准 ZIP 格式（例如误存成 `.rar` / `.7z`） |
