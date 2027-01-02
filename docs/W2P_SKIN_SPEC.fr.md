# Spécification des thèmes Win2Pod `.w2p-skin`

Ce document explique comment créer, empaqueter et tester des packs de thèmes externes (`.w2p-skin`) pour Win2Pod.

---

## 1. Aperçu et limites de sécurité

- **Format** : Archive ZIP standard renommée en `.w2p-skin` (les dossiers bruts sont aussi pris en charge en développement).
- **Données uniquement** : Aucun script exécutable ; le CSS n'autorise que les propriétés `--w2p-*` filtrées.
- **Limites de taille** :
  | Type | Limite |
  |------|--------|
  | `skin.json` | **256 Ko** |
  | Fichier CSS | **64 Ko** |
  | Image (PNG) | **4 Mo** |

---

## 2. Structure du dossier

```text
my-theme/
├── skin.json        # [Requis] Manifeste du thème
├── preview.png      # [Optionnel] Aperçu dans les paramètres
├── bg_main.png      # [Optionnel] Arrière-plan principal
├── bg_mini.png      # [Optionnel] Arrière-plan mini-lecteur
├── bg_eq.png        # [Optionnel] Arrière-plan égaliseur
└── viscolor.txt     # [Optionnel] Palette de spectre Winamp 16 bandes
```

> Placez `skin.json` à la **racine** de l'archive ZIP.

---

## 3. Champs de `skin.json`

| Champ | Requis | Défaut | Description |
|-------|--------|--------|-------------|
| `format_version` | Non | `1` | Version du format (fixée à `1`) |
| `id` | **Oui** | — | Identifiant unique (minuscules, chiffres, tirets) |
| `name` | **Oui** | — | Nom d'affichage |
| `author` | Non | `null` | Auteur |
| `version` | Non | `null` | Version (ex. `"1.0.0"`) |
| `description` | Non | `null` | Courte description |
| `base` | Non | Défaut intégré | Thème de base hérité (`SkinId`) |
| `is_dark` | Non | Selon `base` | Thème sombre (`true` / `false`) |
| `palette` | Non | `{}` | Surcharges de couleurs et d'arrondis |

Formats de couleur : `#RGB`, `#RRGGBB`, `#RRGGBBAA`.

Champs `palette` :
- **Arrière-plans / bordures** : `bg_panel`, `bg_footer`, `bg_header`, `bg_card`, `bg_widget_inactive`, `bg_widget_hover`, `bg_widget_active`, `border_subtle`, `border_strong`
- **Arrondis (float)** : `window_rounding`, `card_rounding`, `button_rounding`
- **Texte** : `text_primary`, `text_secondary`, `text_muted`
- **Accents / statuts** : `accent_primary`, `accent_secondary`, `status_ok`, `status_warn`, `status_err`
- **Boutons** (`text`, `fill`, `stroke`) : `btn_green`, `btn_blue`, `btn_gold`, `btn_cyan`, `btn_red`, `btn_inactive`
- **EQ / VFD** : `eq_curve_stroke`, `eq_curve_fill`, `eq_grid_line`, `vfd_bg`, `vfd_fg`

---

## 4. Exemple minimal et empaquetage

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Bleu nuit profond avec accents néon cyan et émeraude",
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

1. **Glisser-déposer** le `.w2p-skin` dans la fenêtre Win2Pod.
2. **Importer** depuis les paramètres.
3. **Copier** dans `%APPDATA%\Win2Pod\skins\`.

---

## 6. Prompt IA prêt à copier

```text
Crée un fichier `skin.json` valide respectant la spécification `.w2p-skin` de Win2Pod.

Style souhaité : [ex. néon cyberpunk / café sombre chaleureux / nordique clair]
Mode : [is_dark: true / false]

Exigences :
1. format_version = 1.
2. Champs requis : id (minuscules et tirets), name, palette.
3. Couleurs au format #RRGGBB ou #RRGGBBAA avec un bon contraste.
4. Réponds uniquement avec du JSON valide sans commentaires.
```

---

## 7. Dépannage

| Erreur | Solution |
|--------|----------|
| `skin.json missing in skin pack` | Placez `skin.json` directement à la racine du ZIP |
| `Invalid skin.json manifest` | Corrigez la syntaxe JSON |
| `Entry '...' exceeds size limit` | Limites : image 4 Mo, JSON 256 Ko, CSS 64 Ko |
| `ZIP archive error` | Fichier corrompu ou format non ZIP |
