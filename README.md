# 도쿄 여행 2026-12-18 ~ 12-20

날짜별 동선 지도와 더치페이 정산을 보는 정적 페이지다. 빌드 과정 없이 `site/` 폴더를 그대로 배포한다.

- `site/data.js`: 일정, 장소 좌표, 정산 기본 항목. 내용을 바꿀 때는 이 파일만 고치면 된다.
- `site/routes.js`: 역 사이 선로 좌표 (© OpenStreetMap contributors, ODbL)
- `site/app.js`, `site/style.css`: 화면
- `site/vendor/`: Leaflet 1.9.4

로컬에서 보기: `python3 -m http.server -d site 8000`

정산 내역은 각자의 브라우저(localStorage)에만 저장된다. 서버로 보내지 않는다.
이전 블로그는 `blog-archive` 태그에 남아 있다.
