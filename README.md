# Win2Pod Themes

Official static theme catalog and one-click `win2pod://install` website for **Win2Pod Bridge**.

- **Live site:** https://mesmerli.github.io/win2pod-themes/
- **Formats supported:** Classic Winamp `.wsz` and native `.w2p-skin`

## Features

- Zero build step (pure HTML + CSS + vanilla JS)
- Bilingual UI (`zh-TW` / `en`)
- Search, format filtering (`.wsz`, `.w2p-skin`, Featured), and sorting
- Real local preview screenshots for verified `.wsz` themes
- One-click `win2pod://install?url=...&name=...` links with client-side HTTPS allowlist validation:
  - `r2.webampskins.org`, `cdn.webampskins.org`, `skins.webamp.org`, `archive.org` (plus subdomains `*.webampskins.org`, `*.archive.org`)
- Custom HTTPS URL installer modal

## Local Preview

Because `app.js` loads `data/skins.json` via `fetch()`, serve this folder over HTTP:

```powershell
npx --yes serve .
# or
python -m http.server 8080
```

## Contributing a Theme

1. Add your preview PNG under `assets/previews/<id>.png`.
2. Add an entry to `skins` in `data/skins.json`:

```json
{
  "id": "unique-id",
  "name": "Theme Display Name",
  "fileName": "theme-file.wsz",
  "format": "wsz",
  "category": "classic",
  "featured": false,
  "author": "Author Name",
  "version": "1.0",
  "downloadUrl": "https://r2.webampskins.org/skins/<hash>.wsz",
  "previewImage": "assets/previews/unique-id.png",
  "sourcePage": "https://skins.webamp.org/skin/<hash>/theme-file.wsz/",
  "description": {
    "zh-TW": "繁體中文簡介",
    "en": "English description"
  },
  "tags": ["classic", "dark"],
  "palette": ["#161922", "#2e3648", "#58a6ff", "#4be3b5", "#f0f4fa"],
  "addedAt": "2027-01-01"
}
```

3. Open a Pull Request. The GitHub Pages workflow automatically validates `app.js`, `data/skins.json`, and all preview images before deploying.
