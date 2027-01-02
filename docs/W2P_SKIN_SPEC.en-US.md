# Win2Pod `.w2p-skin` Theme Pack Specification

This document explains how to create, package, and test external theme packs (`.w2p-skin`) for Win2Pod.

---

## 1. Overview & Security Limits

- **Package format**: Standard ZIP archive renamed to `.w2p-skin` (raw folders are also supported during local development).
- **Data-driven only**: No script execution is allowed; CSS only permits filtered `--w2p-*` custom properties.
- **File size limits**:
  | Type | Limit |
  |------|-------|
  | `skin.json` | **256 KB** |
  | CSS file | **64 KB** |
  | Single image asset (PNG) | **4 MB** |

---

## 2. Directory Structure

```text
my-theme/
├── skin.json        # [Required] Theme manifest
├── preview.png      # [Optional] Settings page preview image
├── bg_main.png      # [Optional] Main window / Win2Pod Player background
├── bg_mini.png      # [Optional] Mini player background
├── bg_eq.png        # [Optional] Equalizer background
└── viscolor.txt     # [Optional] Winamp-format 16-band spectrum colors
```

> Make sure `skin.json` is at the **root** of the ZIP archive—do not wrap it inside an extra folder.

---

## 3. `skin.json` Fields

### 3.1 Basic Metadata

| Field | Required | Default | Description |
|-------|----------|---------|-------------|
| `format_version` | No | `1` | Format version (currently fixed at `1`) |
| `id` | **Yes** | — | Unique theme identifier (lowercase letters, digits, hyphens recommended) |
| `name` | **Yes** | — | Display name |
| `author` | No | `null` | Author name |
| `version` | No | `null` | Theme version (e.g. `"1.0.0"`) |
| `description` | No | `null` | Short description |
| `base` | No | Built-in default | Base built-in theme to inherit from (`SkinId`) |
| `is_dark` | No | Follows `base` | Whether this is a dark theme (`true` / `false`) |
| `palette` | No | `{}` | Color and rounding overrides (omitted keys inherit from `base`) |

### 3.2 Color Formats

Supported Hex formats:
- `#RGB` (e.g. `#0F8`)
- `#RRGGBB` (e.g. `#00FF88`)
- `#RRGGBBAA` (e.g. `#00FF88CC`)

### 3.3 `palette` Override Fields

- **Backgrounds & borders**:
  - `bg_panel`, `bg_footer`, `bg_header`, `bg_card`
  - `bg_widget_inactive`, `bg_widget_hover`, `bg_widget_active`
  - `border_subtle`, `border_strong`
- **Rounding values (float)**:
  - `window_rounding`, `card_rounding`, `button_rounding`
- **Text colors**:
  - `text_primary`, `text_secondary`, `text_muted`
- **Accents & status colors**:
  - `accent_primary`, `accent_secondary`
  - `status_ok`, `status_warn`, `status_err`
- **Button color groups** (each may contain `text`, `fill`, `stroke`):
  - `btn_green`, `btn_blue`, `btn_gold`, `btn_cyan`, `btn_red`, `btn_inactive`
- **Equalizer & VFD**:
  - `eq_curve_stroke`, `eq_curve_fill`, `eq_grid_line`
  - `vfd_bg`, `vfd_fg`

---

## 4. Minimal Working Example

`skin.json`:

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Deep navy base with neon cyan and emerald accents",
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

### Packaging Command (PowerShell)

```powershell
# Run inside the my-theme folder
Compress-Archive -Path .\skin.json, .\* -DestinationPath ..\midnight-neon.zip -Force
Move-Item ..\midnight-neon.zip ..\midnight-neon.w2p-skin -Force
```

---

## 5. Installing & Testing

1. **Drag and drop**: Drag the `.w2p-skin` file directly into the Win2Pod window.
2. **Import in Settings**: Open Settings and import the `.w2p-skin` file.
3. **Manual placement**: Copy it into `%APPDATA%\Win2Pod\skins\`.

> **Note**: Win2Pod cleans up orphan cached skin files on exit if they are neither active nor in the recent list. Make sure your test theme is imported and listed.

---

## 6. Creating a `.w2p-skin` with AI

You can pair this spec with ChatGPT, Claude, Gemini, or other AI tools to generate `skin.json` and even package it automatically.

### 6.1 Recommended Workflow

1. **Describe your style** (or provide a reference image): e.g. "warm retro cassette deck", "cyberpunk neon violet", "minimal light Nordic".
2. **Paste this spec (or the prompt template below) into AI** and ask for a valid `skin.json`.
3. **(Optional) Generate backgrounds**: Create `bg_main.png`, `bg_mini.png`, `bg_eq.png` (each under 4 MB).
4. **Package as `.w2p-skin`**: Put `skin.json` (and images) in one folder, zip them with the PowerShell command above, and rename the extension.
5. **Preview in Win2Pod**: If contrast needs tweaking, share a screenshot or notes with AI to adjust Hex codes.

### 6.2 Copy-Paste AI Prompt Template

```text
Please create a valid `skin.json` file that follows the Win2Pod `.w2p-skin` specification.

Style request: [Enter your style here, e.g., cyberpunk neon violet / warm dark café / minimal Nordic light]
Mode: [dark is_dark: true / light is_dark: false]

Requirements:
1. format_version must be 1.
2. Required fields: id (lowercase letters and hyphens), name, palette.
3. All colors must use #RRGGBB or #RRGGBBAA format.
4. Include these common fields with strong text/background contrast:
   - bg_panel, bg_header, bg_card, bg_footer
   - border_subtle, border_strong
   - text_primary, text_secondary, text_muted
   - accent_primary, accent_secondary
   - status_ok, status_warn, status_err
   - vfd_bg, vfd_fg
   - eq_curve_stroke, eq_curve_fill, eq_grid_line
   - window_rounding, card_rounding, button_rounding
5. Output valid JSON only with no comments so it can be saved directly as skin.json.
```

### 6.3 Advanced: Let an AI Coding Agent Build & Package It

If you use a terminal-capable AI agent (such as Antigravity / Claude Code), you can ask directly:

> "Using `docs/W2P_SKIN_SPEC.md`, create a dark retro amber theme named 'Retro Amber', write `skin.json`, and package it as `retro-amber.w2p-skin`."

---

## 7. Troubleshooting

| Error Message | Likely Cause & Fix |
|---------------|--------------------|
| `skin.json missing in skin pack` | The ZIP wraps files in an extra folder; place `skin.json` at the ZIP root |
| `Invalid skin.json manifest` | JSON syntax error (trailing comma, comments, or wrong value type) |
| `Entry '...' exceeds size limit` | Image exceeds 4 MB, `skin.json` exceeds 256 KB, or CSS exceeds 64 KB |
| `ZIP archive error` | Corrupted file or non-ZIP format (e.g. `.rar` / `.7z`) |
