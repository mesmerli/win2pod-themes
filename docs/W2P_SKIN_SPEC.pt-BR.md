# Especificação do pacote de tema Win2Pod `.w2p-skin`

Este documento explica como criar, empacotar e testar pacotes de temas externos (`.w2p-skin`) para o Win2Pod.

---

## 1. Visão geral e limites de segurança

- **Formato**: Arquivo ZIP padrão renomeado para `.w2p-skin`.
- **Somente dados**: Sem execução de scripts; CSS permite apenas propriedades `--w2p-*` filtradas.
- **Limites**:
  | Tipo | Limite |
  |------|--------|
  | `skin.json` | **256 KB** |
  | Arquivo CSS | **64 KB** |
  | Imagem única (PNG) | **4 MB** |

---

## 2. Estrutura de pastas

```text
my-theme/
├── skin.json        # [Obrigatório] Manifesto do tema
├── preview.png      # [Opcional] Prévia nas configurações
├── bg_main.png      # [Opcional] Fundo da janela principal
├── bg_mini.png      # [Opcional] Fundo do mini player
├── bg_eq.png        # [Opcional] Fundo do equalizador
└── viscolor.txt     # [Opcional] Cores do espectro Winamp
```

---

## 3. Exemplo e empacotamento

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Azul-marinho profundo com detalhes neon ciano e esmeralda",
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

## 4. Instalação

1. Arraste o `.w2p-skin` para a janela do Win2Pod.
2. Importe pelas Configurações.
3. Copie para `%APPDATA%\Win2Pod\skins\`.

---

## 5. Prompt para IA

```text
Crie um `skin.json` válido seguindo a especificação `.w2p-skin` do Win2Pod.
Estilo: [ex.: neon cyberpunk / café escuro / nórdico claro]
Modo: [is_dark: true / false]
Requisitos: format_version = 1; campos obrigatórios id, name, palette; cores #RRGGBB ou #RRGGBBAA com bom contraste; apenas JSON válido sem comentários.
```
