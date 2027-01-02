# Win2Pod `.w2p-skin` 테마 팩 사양서

이 문서는 Win2Pod용 외부 테마 팩(`.w2p-skin`)을 만들고, 패키징하고, 테스트하는 방법을 설명합니다.

---

## 1. 개요 및 보안 제한

- **패키지 형식**: 확장자를 `.w2p-skin`으로 바꾼 표준 ZIP 압축 파일(로컬 개발 시 폴더 직접 읽기도 지원).
- **데이터 기반 전용**: 스크립트 실행은 허용되지 않으며, CSS는 필터링된 `--w2p-*` 사용자 지정 속성만 허용됩니다.
- **파일 크기 제한**:
  | 유형 | 제한 |
  |------|------|
  | `skin.json` | **256 KB** |
  | CSS 파일 | **64 KB** |
  | 단일 이미지 리소스(PNG) | **4 MB** |

---

## 2. 디렉터리 구조

```text
my-theme/
├── skin.json        # [필수] 테마 매니페스트
├── preview.png      # [선택] 설정 화면 미리보기 이미지
├── bg_main.png      # [선택] 메인 창 배경
├── bg_mini.png      # [선택] 미니 플레이어 배경
├── bg_eq.png        # [선택] 이퀄라이저 배경
└── viscolor.txt     # [선택] Winamp 형식 16밴드 스펙트럼 색상
```

> `skin.json`은 반드시 ZIP의 **루트**에 위치해야 합니다(추가 상위 폴더로 감싸지 마세요).

---

## 3. `skin.json` 필드

### 3.1 기본 정보

| 필드 | 필수 | 기본값 | 설명 |
|------|------|--------|------|
| `format_version` | 아니오 | `1` | 형식 버전(현재 `1` 고정) |
| `id` | **예** | — | 고유 식별자(영문 소문자, 숫자, 하이픈 권장) |
| `name` | **예** | — | 표시 이름 |
| `author` | 아니오 | `null` | 제작자 이름 |
| `version` | 아니오 | `null` | 버전(예: `"1.0.0"`) |
| `description` | 아니오 | `null` | 짧은 설명 |
| `base` | 아니오 | 기본 내장 테마 | 상속할 내장 테마(`SkinId`) |
| `is_dark` | 아니오 | `base` 따름 | 다크 테마 여부(`true` / `false`) |
| `palette` | 아니오 | `{}` | 색상 및 모서리 둥글기 재정의 |

### 3.2 색상 형식

- `#RGB` (예: `#0F8`)
- `#RRGGBB` (예: `#00FF88`)
- `#RRGGBBAA` (예: `#00FF88CC`)

### 3.3 `palette` 주요 필드

- **배경 및 테두리**: `bg_panel`, `bg_footer`, `bg_header`, `bg_card`, `bg_widget_inactive`, `bg_widget_hover`, `bg_widget_active`, `border_subtle`, `border_strong`
- **모서리 둥글기(float)**: `window_rounding`, `card_rounding`, `button_rounding`
- **텍스트**: `text_primary`, `text_secondary`, `text_muted`
- **강조 및 상태 색상**: `accent_primary`, `accent_secondary`, `status_ok`, `status_warn`, `status_err`
- **버튼 그룹**(`text`, `fill`, `stroke`): `btn_green`, `btn_blue`, `btn_gold`, `btn_cyan`, `btn_red`, `btn_inactive`
- **이퀄라이저 및 VFD**: `eq_curve_stroke`, `eq_curve_fill`, `eq_grid_line`, `vfd_bg`, `vfd_fg`

---

## 4. 최소 예제

```json
{
  "format_version": 1,
  "id": "midnight-neon",
  "name": "Midnight Neon",
  "author": "Your Name",
  "version": "1.0.0",
  "description": "딥 네이비 배경과 네온 시안/에메랄드 포인트",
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

### 패키징 명령(PowerShell)

```powershell
Compress-Archive -Path .\skin.json, .\* -DestinationPath ..\midnight-neon.zip -Force
Move-Item ..\midnight-neon.zip ..\midnight-neon.w2p-skin -Force
```

---

## 5. 설치 및 테스트

1. **드래그 앤 드롭**: `.w2p-skin` 파일을 Win2Pod 창으로 끌어다 놓기.
2. **설정에서 가져오기**: 설정 화면에서 `.w2p-skin` 선택.
3. **수동 배치**: `%APPDATA%\Win2Pod\skins\` 폴더에 복사.

---

## 6. AI로 `.w2p-skin` 자동 생성하기

```text
Win2Pod `.w2p-skin` 사양에 맞는 유효한 `skin.json`을 만들어 주세요.

스타일 요청: [예: 사이버펑크 네온 / 따뜻한 다크 카페 / 미니멀 라이트]
모드: [다크 is_dark: true / 라이트 is_dark: false]

요구사항:
1. format_version은 1로 고정.
2. 필수 필드: id(소문자와 하이픈), name, palette.
3. 모든 색상은 #RRGGBB 또는 #RRGGBBAA 형식.
4. 충분한 대비를 갖추어 주요 필드(bg_*, border_*, text_*, accent_*, status_*, vfd_*, eq_*, *_rounding) 작성.
5. 주석 없는 유효한 JSON만 출력.
```

---

## 7. 문제 해결

| 오류 메시지 | 원인 및 해결 |
|-------------|--------------|
| `skin.json missing in skin pack` | ZIP 내부에 상위 폴더가 한 겹 더 있습니다. 루트에 배치하세요 |
| `Invalid skin.json manifest` | JSON 구문 오류(쉼표, 주석, 잘못된 타입 등) |
| `Entry '...' exceeds size limit` | 이미지 4 MB, `skin.json` 256 KB, CSS 64 KB 초과 |
| `ZIP archive error` | 파일 손상 또는 ZIP이 아닌 형식 |
