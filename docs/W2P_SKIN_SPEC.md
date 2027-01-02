# Win2Pod `.w2p-skin` 主題包規格書

本文件說明如何建立、打包與測試 Win2Pod 的外部主題包（`.w2p-skin`）。

---

## 1. 格式總覽與安全性限制

- **封裝格式**：標準 ZIP 壓縮檔，副檔名改為 `.w2p-skin`（開發測試時也支援直接讀取資料夾）。
- **純資料驅動**：不允許任何腳本執行；CSS 僅允許受過濾的 `--w2p-*` 自訂屬性。
- **檔案大小上限**：
  | 類型 | 上限 |
  |------|------|
  | `skin.json` | **256 KB** |
  | CSS 檔案 | **64 KB** |
  | 單張圖片資源（PNG） | **4 MB** |

---

## 2. 目錄結構

```text
my-theme/
├── skin.json        # [必填] 主題設定檔 (Manifest)
├── preview.png      # [選填] 設定頁預覽圖
├── bg_main.png      # [選填] 主視窗 / Win2Pod Player 背景圖
├── bg_mini.png      # [選填] 迷你播放器背景圖
├── bg_eq.png        # [選填] 等化器背景圖
└── viscolor.txt     # [選填] Winamp 格式 16 段頻譜色彩定義
```

> 打包時請確保 `skin.json` 位於 ZIP **根目錄**，不要多包一層資料夾。

---

## 3. `skin.json` 欄位規格

### 3.1 基本資訊

| 欄位 | 必填 | 預設值 | 說明 |
|------|------|--------|------|
| `format_version` | 否 | `1` | 格式版本，目前固定為 `1` |
| `id` | **是** | — | 主題唯一識別碼（建議小寫英文、數字、連字號） |
| `name` | **是** | — | 主題顯示名稱 |
| `author` | 否 | `null` | 作者名稱 |
| `version` | 否 | `null` | 主題版本（如 `"1.0.0"`） |
| `description` | 否 | `null` | 主題簡介 |
| `base` | 否 | 內建預設 | 繼承的內建基底主題（`SkinId`） |
| `is_dark` | 否 | 依 `base` | 是否為深色主題（`true` / `false`） |
| `palette` | 否 | `{}` | 色彩與圓角覆寫（未填寫的欄位自動繼承 `base`） |

### 3.2 色彩格式

支援以下 Hex 格式：
- `#RGB`（例如 `#0F8`）
- `#RRGGBB`（例如 `#00FF88`）
- `#RRGGBBAA`（例如 `#00FF88CC`）

### 3.3 `palette` 覆寫欄位

- **背景與邊框**：
  - `bg_panel`、`bg_footer`、`bg_header`、`bg_card`
  - `bg_widget_inactive`、`bg_widget_hover`、`bg_widget_active`
  - `border_subtle`、`border_strong`
- **圓角數值（float）**：
  - `window_rounding`、`card_rounding`、`button_rounding`
- **文字色彩**：
  - `text_primary`、`text_secondary`、`text_muted`
- **強調與狀態色**：
  - `accent_primary`、`accent_secondary`
  - `status_ok`、`status_warn`、`status_err`
- **按鈕色彩群組**（每個群組可包含 `text`、`fill`、`stroke`）：
  - `btn_green`、`btn_blue`、`btn_gold`、`btn_cyan`、`btn_red`、`btn_inactive`
- **等化器與 VFD**：
  - `eq_curve_stroke`、`eq_curve_fill`、`eq_grid_line`
  - `vfd_bg`、`vfd_fg`

---

## 4. 最小可用範例

`skin.json`：

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "深藍底搭配霓虹青綠點綴",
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
# 在 my-theme 資料夾內執行
Compress-Archive -Path .\skin.json, .\* -DestinationPath ..\midnight-neon.zip -Force
Move-Item ..\midnight-neon.zip ..\midnight-neon.w2p-skin -Force
```

---

## 5. 安裝與測試方式

1. **拖放安裝**：直接將 `.w2p-skin` 檔案拖進 Win2Pod 視窗。
2. **設定頁匯入**：開啟設定頁選擇匯入 `.w2p-skin` 檔案。
3. **手動放置**：放入 `%APPDATA%\Win2Pod\skins\` 目錄。

> **注意**：程式在正常結束時會清理未列入最近清單或目前未啟用的孤兒皮膚快取檔。測試期間請確保主題已匯入並在清單中。

---

## 6. 使用 AI 輔助自動產生 `.w2p-skin`

你可以搭配 ChatGPT、Claude、Gemini 等 AI 工具，快速產生完整的主題設定檔甚至自動打包。

### 6.1 推薦工作流程

1. **準備風格描述**（或一張參考圖片）：例如「溫暖復古卡帶機配色」、「賽博龐克紫粉霓虹」、「極簡莫蘭迪淺色」。
2. **將本規格書（或下方 Prompt 範本）貼給 AI**，要求輸出合法的 `skin.json`。
3. **（選填）產生背景圖**：使用 AI 繪圖工具生成 `bg_main.png`、`bg_mini.png`、`bg_eq.png`（單張請小於 4 MB）。
4. **打包成 `.w2p-skin`**：將 `skin.json`（與圖片）放入同一個資料夾，用上述 PowerShell 指令壓縮並改副檔名。
5. **拖進 Win2Pod 預覽微調**：如果對比度不足或文字看不清楚，再把截圖或需求回饋給 AI 調整 Hex 色碼。

### 6.2 可直接複製的 AI Prompt 範本

```text
請幫我建立一份符合 Win2Pod `.w2p-skin` 規格的 `skin.json` 主題檔案。

主題風格需求：[在這裡輸入你的風格，例如：賽博龐克紫粉霓虹 / 溫暖咖啡廳深色 / 北歐極簡淺色]
深色或淺色：[深色 is_dark: true / 淺色 is_dark: false]

規格要求：
1. format_version 固定為 1。
2. 必填欄位：id（小寫英文與連字號）、name、palette。
3. 所有顏色必須使用 #RRGGBB 或 #RRGGBBAA 格式。
4. 請務必填寫以下常用欄位並確保文字與背景有足夠對比度：
   - bg_panel, bg_header, bg_card, bg_footer
   - border_subtle, border_strong
   - text_primary, text_secondary, text_muted
   - accent_primary, accent_secondary
   - status_ok, status_warn, status_err
   - vfd_bg, vfd_fg
   - eq_curve_stroke, eq_curve_fill, eq_grid_line
   - window_rounding, card_rounding, button_rounding
5. 請只輸出可直接存成 skin.json 的合法 JSON，不要加註解。
```

### 6.3 進階：讓 AI Coding Agent 一鍵生成並打包

如果你使用的是支援終端機的 AI Agent（如 Antigravity / Claude Code），可以直接下指令：

> 「請參考 `docs/W2P_SKIN_SPEC.md`，幫我建立一個名為『Retro Amber』的深色琥珀復古主題，寫出 `skin.json` 並打包成 `retro-amber.w2p-skin`。」

---

## 7. 常見錯誤排查

| 錯誤訊息 | 可能原因與解法 |
|----------|----------------|
| `skin.json missing in skin pack` | ZIP 內多包了一層資料夾，請確認 `skin.json` 在壓縮檔根目錄 |
| `Invalid skin.json manifest` | JSON 語法錯誤（例如多餘逗號、註解、型別錯誤） |
| `Entry '...' exceeds size limit` | 圖片超過 4 MB、`skin.json` 超過 256 KB 或 CSS 超過 64 KB |
| `ZIP archive error` | 檔案損毀或不是標準 ZIP 格式（例如誤存成 `.rar` / `.7z`） |
