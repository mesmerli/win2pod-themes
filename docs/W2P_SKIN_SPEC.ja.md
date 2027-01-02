# Win2Pod `.w2p-skin` テーマパック仕様書

このドキュメントでは、Win2Pod 用の外部テーマパック（`.w2p-skin`）の作成・パッケージ化・テスト方法を説明します。

---

## 1. 概要とセキュリティ制限

- **形式**：拡張子を `.w2p-skin` に変更した標準 ZIP アーカイブ（開発時はフォルダ直接読み込みにも対応）。
- **データ駆動のみ**：スクリプト実行は不可。CSS はフィルタ済みの `--w2p-*` カスタムプロパティのみ許可されます。
- **サイズ上限**：
  | 種類 | 上限 |
  |------|------|
  | `skin.json` | **256 KB** |
  | CSS ファイル | **64 KB** |
  | 画像アセット 1 枚（PNG） | **4 MB** |

---

## 2. ディレクトリ構成

```text
my-theme/
├── skin.json        # [必須] テーマ設定ファイル (Manifest)
├── preview.png      # [任意] 設定画面用プレビュー画像
├── bg_main.png      # [任意] メインウィンドウ背景
├── bg_mini.png      # [任意] ミニプレーヤー背景
├── bg_eq.png        # [任意] イコライザー背景
└── viscolor.txt     # [任意] Winamp 形式 16 バンドスペクトラム配色
```

> `skin.json` は必ず ZIP の**ルート直下**に配置してください（余計な親フォルダを含めないでください）。

---

## 3. `skin.json` フィールド仕様

### 3.1 基本情報

| フィールド | 必須 | 既定値 | 説明 |
|-----------|------|--------|------|
| `format_version` | いいえ | `1` | 形式バージョン（現在は `1` 固定） |
| `id` | **はい** | — | 一意の識別子（小文字英数字・ハイフン推奨） |
| `name` | **はい** | — | 表示名 |
| `author` | いいえ | `null` | 作者名 |
| `version` | いいえ | `null` | バージョン（例：`"1.0.0"`） |
| `description` | いいえ | `null` | 概要 |
| `base` | いいえ | 既定テーマ | 継承元の内蔵テーマ（`SkinId`） |
| `is_dark` | いいえ | `base` に準拠 | ダークテーマかどうか（`true` / `false`） |
| `palette` | いいえ | `{}` | 色と角丸の上書き（未指定項目は `base` を継承） |

### 3.2 カラー形式

- `#RGB`（例：`#0F8`）
- `#RRGGBB`（例：`#00FF88`）
- `#RRGGBBAA`（例：`#00FF88CC`）

### 3.3 `palette` 上書き項目

- **背景・枠線**：`bg_panel`、`bg_footer`、`bg_header`、`bg_card`、`bg_widget_inactive`、`bg_widget_hover`、`bg_widget_active`、`border_subtle`、`border_strong`
- **角丸（float）**：`window_rounding`、`card_rounding`、`button_rounding`
- **テキスト**：`text_primary`、`text_secondary`、`text_muted`
- **アクセント・状態色**：`accent_primary`、`accent_secondary`、`status_ok`、`status_warn`、`status_err`
- **ボタングループ**（各 `text` / `fill` / `stroke`）：`btn_green`、`btn_blue`、`btn_gold`、`btn_cyan`、`btn_red`、`btn_inactive`
- **イコライザー・VFD**：`eq_curve_stroke`、`eq_curve_fill`、`eq_grid_line`、`vfd_bg`、`vfd_fg`

---

## 4. 最小サンプル

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "深いネイビーにネオンシアンとエメラルドのアクセント",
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

### パッケージ化（PowerShell）

```powershell
Compress-Archive -Path .\skin.json, .\* -DestinationPath ..\midnight-neon.zip -Force
Move-Item ..\midnight-neon.zip ..\midnight-neon.w2p-skin -Force
```

---

## 5. インストールとテスト

1. **ドラッグ＆ドロップ**：`.w2p-skin` を Win2Pod ウィンドウへ直接ドロップ。
2. **設定からインポート**：設定画面で `.w2p-skin` を選択。
3. **手動配置**：`%APPDATA%\Win2Pod\skins\` にコピー。

---

## 6. AI で `.w2p-skin` を自動生成する

ChatGPT / Claude / Gemini などにこの仕様書や以下のプロンプトを渡すだけで、`skin.json` を生成できます。

```text
Win2Pod `.w2p-skin` 仕様に準拠した `skin.json` を作成してください。

スタイルの希望：[例：サイバーパンク風ネオン / 落ち着いたカフェ風ダーク / 北欧ミニマルライト]
モード：[ダーク is_dark: true / ライト is_dark: false]

要件：
1. format_version は 1 固定。
2. 必須項目：id（小文字英数字とハイフン）、name、palette。
3. 色はすべて #RRGGBB または #RRGGBBAA 形式。
4. 主要項目（bg_*, border_*, text_*, accent_*, status_*, vfd_*, eq_*, *_rounding）を十分なコントラストで定義。
5. コメント無しの有効な JSON のみを出力。
```

---

## 7. トラブルシューティング

| エラー | 原因と対処 |
|--------|------------|
| `skin.json missing in skin pack` | ZIP 内に余計なフォルダがあります。ルート直下に配置してください |
| `Invalid skin.json manifest` | JSON 構文エラー（末尾カンマ・コメント・型違いなど） |
| `Entry '...' exceeds size limit` | 画像 4 MB、`skin.json` 256 KB、CSS 64 KB の上限超過 |
| `ZIP archive error` | ファイル破損または ZIP 以外の形式（`.rar` / `.7z` など） |
