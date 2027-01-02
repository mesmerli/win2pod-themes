# Spesifikasi Paket Tema Win2Pod `.w2p-skin`

Dokumen ini menjelaskan cara membuat, mengemas, dan menguji paket tema eksternal (`.w2p-skin`) untuk Win2Pod.

---

## 1. Ringkasan & Batas Keamanan

- **Format**: Arsip ZIP standar yang diubah ekstensinya menjadi `.w2p-skin`.
- **Hanya data**: Tidak ada eksekusi skrip; CSS hanya mengizinkan properti `--w2p-*` yang difilter.
- **Batas ukuran**: `skin.json` (**256 KB**), CSS (**64 KB**), gambar PNG (**4 MB**).

---

## 2. Struktur Folder

```text
my-theme/
├── skin.json        # [Wajib] Manifest tema
├── preview.png      # [Opsional] Gambar pratinjau
├── bg_main.png      # [Opsional] Latar jendela utama
├── bg_mini.png      # [Opsional] Latar pemutar mini
├── bg_eq.png        # [Opsional] Latar equalizer
└── viscolor.txt     # [Opsional] Warna spektrum Winamp
```

---

## 3. Contoh & Pengemasan

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "Biru tua dengan aksen neon sian dan zamrud",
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

## 4. Pemasangan

1. Seret & lepas `.w2p-skin` ke jendela Win2Pod.
2. Impor dari Pengaturan.
3. Salin ke `%APPDATA%\Win2Pod\skins\`.

---

## 5. Prompt AI

```text
Buatkan `skin.json` yang valid sesuai spesifikasi `.w2p-skin` Win2Pod.
Gaya: [mis. neon cyberpunk / kafe gelap hangat / minimalis terang]
Mode: [is_dark: true / false]
Ketentuan: format_version = 1; wajib id, name, palette; warna #RRGGBB atau #RRGGBBAA dengan kontras jelas; hanya JSON valid tanpa komentar.
```
