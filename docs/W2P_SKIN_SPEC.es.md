# Especificación del paquete de temas Win2Pod `.w2p-skin`

Este documento explica cómo crear, empaquetar y probar paquetes de temas externos (`.w2p-skin`) para Win2Pod.

---

## 1. Resumen y límites de seguridad

- **Formato**: Archivo ZIP estándar renombrado a `.w2p-skin`.
- **Solo datos**: Sin ejecución de scripts; CSS solo permite propiedades `--w2p-*` filtradas.
- **Límites**:
  | Tipo | Límite |
  |------|--------|
  | `skin.json` | **256 KB** |
  | Archivo CSS | **64 KB** |
  | Imagen individual (PNG) | **4 MB** |

---

## 2. Estructura de carpetas

```text
my-theme/
├── skin.json        # [Obligatorio] Manifiesto del tema
├── preview.png      # [Opcional] Vista previa en ajustes
├── bg_main.png      # [Opcional] Fondo ventana principal
├── bg_mini.png      # [Opcional] Fondo mini reproductor
├── bg_eq.png        # [Opcional] Fondo ecualizador
└── viscolor.txt     # [Opcional] Colores de espectro Winamp
```

---

## 3. Campos de `skin.json`

| Campo | Obligatorio | Predeterminado | Descripción |
|-------|-------------|----------------|-------------|
| `format_version` | No | `1` | Versión de formato (`1`) |
| `id` | **Sí** | — | ID único (minúsculas, números, guiones) |
| `name` | **Sí** | — | Nombre visible |
| `author` | No | `null` | Autor |
| `version` | No | `null` | Versión |
| `description` | No | `null` | Descripción corta |
| `base` | No | Predeterminado | Tema base (`SkinId`) |
| `is_dark` | No | Según `base` | Tema oscuro (`true` / `false`) |
| `palette` | No | `{}` | Colores y radios de borde |

Formatos de color: `#RGB`, `#RRGGBB`, `#RRGGBBAA`.

---

## 4. Ejemplo y empaquetado

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Azul marino profundo con acentos neón cian y esmeralda",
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

## 5. Instalación

1. Arrastra el archivo `.w2p-skin` a la ventana de Win2Pod.
2. Impórtalo desde Configuración.
3. Cópialo en `%APPDATA%\Win2Pod\skins\`.

---

## 6. Prompt para IA

```text
Crea un archivo `skin.json` válido que siga la especificación `.w2p-skin` de Win2Pod.

Estilo: [ej. neón cyberpunk / café oscuro cálido / nórdico claro]
Modo: [is_dark: true / false]

Requisitos:
1. format_version = 1.
2. Campos obligatorios: id, name, palette.
3. Colores en formato #RRGGBB o #RRGGBBAA con buen contraste.
4. Devuelve solo JSON válido sin comentarios.
```
