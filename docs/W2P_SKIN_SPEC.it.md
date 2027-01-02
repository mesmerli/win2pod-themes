# Specifiche del pacchetto tema Win2Pod `.w2p-skin`

Questo documento spiega come creare, comprimere e testare pacchetti di temi esterni (`.w2p-skin`) per Win2Pod.

---

## 1. Panoramica e limiti di sicurezza

- **Formato**: Archivio ZIP standard rinominato in `.w2p-skin`.
- **Solo dati**: Nessuna esecuzione di script; il CSS consente solo proprietà `--w2p-*` filtrate.
- **Limiti**:
  | Tipo | Limite |
  |------|--------|
  | `skin.json` | **256 KB** |
  | File CSS | **64 KB** |
  | Singola immagine (PNG) | **4 MB** |

---

## 2. Struttura cartella

```text
my-theme/
├── skin.json        # [Obbligatorio] Manifest del tema
├── preview.png      # [Opzionale] Anteprima impostazioni
├── bg_main.png      # [Opzionale] Sfondo finestra principale
├── bg_mini.png      # [Opzionale] Sfondo mini player
├── bg_eq.png        # [Opzionale] Sfondo equalizzatore
└── viscolor.txt     # [Opzionale] Colori spettro Winamp
```

---

## 3. Campi `skin.json`

| Campo | Obbligatorio | Predefinito | Descrizione |
|-------|--------------|-------------|-------------|
| `format_version` | No | `1` | Versione formato (`1`) |
| `id` | **Sì** | — | ID univoco (minuscole, cifre, trattini) |
| `name` | **Sì** | — | Nome visualizzato |
| `author` | No | `null` | Autore |
| `version` | No | `null` | Versione |
| `description` | No | `null` | Breve descrizione |
| `base` | No | Predefinito | Tema base (`SkinId`) |
| `is_dark` | No | Come `base` | Tema scuro (`true` / `false`) |
| `palette` | No | `{}` | Colori e raggi dei bordi |

Formati colore: `#RGB`, `#RRGGBB`, `#RRGGBBAA`.

---

## 4. Esempio e creazione ZIP

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Blu notte con accenti neon ciano e smeraldo",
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

## 5. Installazione

1. Trascina il file `.w2p-skin` nella finestra di Win2Pod.
2. Importalo dalle Impostazioni.
3. Copialo in `%APPDATA%\Win2Pod\skins\`.

---

## 6. Prompt IA

```text
Crea un file `skin.json` valido secondo la specifica `.w2p-skin` di Win2Pod.

Stile: [es. cyberpunk neon / caffè scuro caldo / nordico chiaro]
Modalità: [is_dark: true / false]

Requisiti:
1. format_version = 1.
2. Campi obbligatori: id, name, palette.
3. Colori #RRGGBB o #RRGGBBAA con buon contrasto.
4. Restituisci solo JSON valido senza commenti.
```
