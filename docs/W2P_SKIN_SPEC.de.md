# Win2Pod `.w2p-skin` Designpaket-Spezifikation

Dieses Dokument erklärt, wie externe Designpakete (`.w2p-skin`) für Win2Pod erstellt, gepackt und getestet werden.

---

## 1. Überblick & Sicherheitslimits

- **Format**: Standard-ZIP-Archiv umbenannt in `.w2p-skin` (Ordner werden beim Entwickeln ebenfalls unterstützt).
- **Nur Daten**: Keine Skriptausführung; CSS erlaubt nur gefilterte `--w2p-*`-Variablen.
- **Größenlimits**:
  | Typ | Limit |
  |-----|-------|
  | `skin.json` | **256 KB** |
  | CSS-Datei | **64 KB** |
  | Einzelnes Bild (PNG) | **4 MB** |

---

## 2. Ordnerstruktur

```text
my-theme/
├── skin.json        # [Pflicht] Theme-Manifest
├── preview.png      # [Optional] Vorschau in den Einstellungen
├── bg_main.png      # [Optional] Hauptfenster-Hintergrund
├── bg_mini.png      # [Optional] Mini-Player-Hintergrund
├── bg_eq.png        # [Optional] Equalizer-Hintergrund
└── viscolor.txt     # [Optional] Winamp-Spektrumfarben
```

> `skin.json` muss direkt im **Hauptverzeichnis** der ZIP-Datei liegen.

---

## 3. `skin.json`-Felder

| Feld | Pflicht | Standard | Beschreibung |
|------|---------|----------|--------------|
| `format_version` | Nein | `1` | Formatversion (`1`) |
| `id` | **Ja** | — | Eindeutige ID (Kleinbuchstaben, Ziffern, Bindestriche) |
| `name` | **Ja** | — | Anzeigename |
| `author` | Nein | `null` | Autor |
| `version` | Nein | `null` | Version (z. B. `"1.0.0"`) |
| `description` | Nein | `null` | Kurzbeschreibung |
| `base` | Nein | Standard | Basis-Design (`SkinId`) |
| `is_dark` | Nein | Wie `base` | Dunkles Design (`true` / `false`) |
| `palette` | Nein | `{}` | Farb- und Rundungsüberschreibungen |

Farbformate: `#RGB`, `#RRGGBB`, `#RRGGBBAA`.

`palette`-Felder:
- **Hintergrund/Rahmen**: `bg_panel`, `bg_footer`, `bg_header`, `bg_card`, `bg_widget_inactive`, `bg_widget_hover`, `bg_widget_active`, `border_subtle`, `border_strong`
- **Rundungen (float)**: `window_rounding`, `card_rounding`, `button_rounding`
- **Text**: `text_primary`, `text_secondary`, `text_muted`
- **Akzent/Status**: `accent_primary`, `accent_secondary`, `status_ok`, `status_warn`, `status_err`
- **Schaltflächen** (`text`, `fill`, `stroke`): `btn_green`, `btn_blue`, `btn_gold`, `btn_cyan`, `btn_red`, `btn_inactive`
- **EQ/VFD**: `eq_curve_stroke`, `eq_curve_fill`, `eq_grid_line`, `vfd_bg`, `vfd_fg`

---

## 4. Beispiel & Packen

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Tiefes Marineblau mit Neon-Cyan- und Smaragd-Akzenten",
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

```powershell
Compress-Archive -Path .\skin.json, .\* -DestinationPath ..\midnight-neon.zip -Force
Move-Item ..\midnight-neon.zip ..\midnight-neon.w2p-skin -Force
```

---

## 5. Installation

1. `.w2p-skin` per **Drag & Drop** ins Win2Pod-Fenster ziehen.
2. In den **Einstellungen** importieren.
3. Nach `%APPDATA%\Win2Pod\skins\` kopieren.

---

## 6. KI-Prompt-Vorlage

```text
Erstelle eine gültige `skin.json` nach der Win2Pod `.w2p-skin`-Spezifikation.

Stil: [z. B. Cyberpunk-Neon / warmes dunkles Café / nordisch hell]
Modus: [is_dark: true / false]

Anforderungen:
1. format_version = 1.
2. Pflichtfelder: id, name, palette.
3. Farben im Format #RRGGBB oder #RRGGBBAA mit gutem Kontrast.
4. Nur gültiges JSON ohne Kommentare ausgeben.
```

---

## 7. Fehlerbehebung

| Fehler | Lösung |
|--------|--------|
| `skin.json missing in skin pack` | `skin.json` direkt ins ZIP-Hauptverzeichnis legen |
| `Invalid skin.json manifest` | JSON-Syntax prüfen |
| `Entry '...' exceeds size limit` | Limits: Bild 4 MB, JSON 256 KB, CSS 64 KB |
| `ZIP archive error` | Beschädigte Datei oder kein ZIP-Format |
