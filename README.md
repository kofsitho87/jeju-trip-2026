# 제주, 서쪽부터 일주일 (2026. 12. 23 — 29)

2026년 12월 23일부터 29일까지 제주 6박 7일 여행 일정을 날짜별로 보여 주는 정적 웹 페이지입니다.
**Kakao Maps JS SDK**를 사용한 인터랙티브 지도(번호 핀, 점선 경로, 날짜 전환 시 자동 범위 맞춤)와
확인 필요 7건, 저녁 선택지 토글, 체크박스(localStorage 저장), 장소별 사진 갤러리와 전체 화면 사진 보기를 포함합니다.

- 배포 주소: <https://kofsitho87.github.io/jeju-trip-2026/>
- 저장소: <https://github.com/kofsitho87/jeju-trip-2026>

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 마크업 |
| `style.css` | 밝고 차분한 에디토리얼 스타일 · 모바일/데스크톱 반응형 |
| `data.js` | 7일 일정 데이터 (장소·좌표·영업시간·확인 항목) |
| `app.js` | 탭·카드·확인 패널·사진 갤러리·라이트박스·Kakao Maps 렌더링 |
| `images/` | 장소별 사진(JPEG, 최대 720px 폭, Google Maps 장소 사진에서 내려받아 압축) |
| `config.js` | `window.KAKAO_MAP_JS_KEY` 기본값(비어 있음). 배포 시 워크플로가 덮어씀 |
| `.github/workflows/deploy.yml` | GitHub Pages 배포 + Actions Secret으로 `config.js` 생성 |

## Kakao Maps 키 설정

이 저장소에는 키 값이 커밋되지 않습니다. 두 가지 방식으로 동작합니다.

1. **GitHub Actions Secret 사용 (권장)**
   저장소 → Settings → Secrets and variables → Actions 에
   `KAKAO_MAP_JS_KEY` 라는 이름의 Secret을 추가하면, `deploy.yml`이 배포 중에만
   `config.js`에 키를 써서 올립니다.
2. **런타임 입력**
   키가 비어 있으면 지도 영역에 설정 바가 나타나고, 한 번 붙여넣으면
   브라우저의 `localStorage`(`kakao_map_js_key`)에만 저장되어 즉시 지도가 켜집니다.

카카오 Developers → 내 애플리케이션 → 앱 > 플랫폼 키 → JavaScript 키의
**JavaScript SDK 도메인**에 `https://kofsitho87.github.io` 가 등록되어 있어야 합니다.

## 데이터·개인정보

- 일정 출처: 2026-12-22에 저장한 제주 여행 확정 일정표.
- 모든 좌표는 지도 CLI로 장소명·도로명주소를 대조해 확인한 값입니다(제주도 범위 `lat 33.1–33.6`, `lng 126.1–127.0`).
- 공개 장소 정보(상호·주소·영업시간·공개 전화번호)만 포함하며, 실명·예약번호·개인 연락처 등 비공개 개인정보는 넣지 않았습니다.
- 일정 데이터의 기준일은 2026-12-22이며, 공지되지 않은 임시 휴무나 변경은 반영되지 않을 수 있습니다.

## 로컬 미리보기

```bash
python3 -m http.server 8000
# http://localhost:8000
```

`config.js`가 비어 있으면 지도 설정 바에서 JavaScript 키를 입력하거나, 로컬 확인용으로만
`window.KAKAO_MAP_JS_KEY`를 채워 사용하세요. (키를 커밋하지 마세요.)
