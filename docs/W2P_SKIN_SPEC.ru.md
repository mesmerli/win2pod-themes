# Спецификация пакета темы Win2Pod `.w2p-skin`

Этот документ описывает создание, упаковку и тестирование внешних тем (`.w2p-skin`) для Win2Pod.

---

## 1. Обзор и ограничения безопасности

- **Формат**: Стандартный ZIP-архив с расширением `.w2p-skin`.
- **Только данные**: Выполнение скриптов запрещено; CSS разрешает только отфильтрованные свойства `--w2p-*`.
- **Лимиты**: `skin.json` (**256 КБ**), CSS (**64 КБ**), изображение PNG (**4 МБ**).

---

## 2. Структура папки

```text
my-theme/
├── skin.json        # [Обязательно] Манифест темы
├── preview.png      # [Опционально] Превью в настройках
├── bg_main.png      # [Опционально] Фон главного окна
├── bg_mini.png      # [Опционально] Фон мини-плеера
├── bg_eq.png        # [Опционально] Фон эквалайзера
└── viscolor.txt     # [Опционально] Цвета спектра Winamp
```

---

## 3. Пример и упаковка

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Тёмно-синий фон с неоновыми циановыми и изумрудными акцентами",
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

## 4. Установка

1. Перетащите `.w2p-skin` в окно Win2Pod.
2. Импортируйте через Настройки.
3. Скопируйте в `%APPDATA%\Win2Pod\skins\`.

---

## 5. Промпт для ИИ

```text
Создай корректный файл `skin.json` по спецификации `.w2p-skin` для Win2Pod.
Стиль: [напр. киберпанк неон / тёплое тёмное кафе / скандинавский светлый]
Режим: [is_dark: true / false]
Требования: format_version = 1; обязательные поля id, name, palette; цвета #RRGGBB или #RRGGBBAA с хорошим контрастом; только валидный JSON без комментариев.
```
