# PRD: hyeonZIP 개인 블로그 (hyeonZIP.github.io)

## 1. Introduction / Overview

GitHub Pages의 무료 정적 호스팅을 활용해 `hyeonZIP.github.io` 경로에 개인 블로그를 구축한다. 사이트는 크게 **블로그(글)** 와 **포트폴리오** 두 탭으로 구성된다.

핵심 차별점은 사이트 안에 내장된 **Velog 스타일 마크다운 에디터**다. 좌측에 마크다운을 작성하면 우측에 렌더링 결과가 실시간으로 표시되고, 발행 버튼을 누르면 GitHub API를 통해 저장소에 마크다운 파일이 커밋되어 GitHub Actions가 사이트를 자동 재배포한다. 즉, 서버 없이도 어디서든 브라우저만으로 글을 쓰고 발행할 수 있다.

디자인은 Obsidian의 차분한 색감과 Toss의 세련된 UI를 참조하며, 다크모드를 기본으로 하고 라이트모드 토글을 제공한다. 댓글은 Giscus(GitHub Discussions), 조회수·좋아요는 Supabase 무료 티어로 구현하여 전체 운영 비용을 0원으로 유지한다.

## 2. Goals

- GitHub Pages + GitHub Actions만으로 완전 무료 운영 (댓글·카운트 포함 모든 기능 무료 티어)
- 브라우저에서 글 작성 → 발행 → 수 분 내 사이트 반영되는 워크플로우 완성
- 태그 자동완성으로 기존 태그 재사용을 쉽게 하여 태그 파편화 방지
- Tag / Series 두 축으로 포스트를 탐색·필터링 가능
- 다크(기본)/라이트 테마 전환, Obsidian + Toss 감성의 일관된 디자인 시스템
- 각 포스트에 댓글, 조회수, 좋아요 제공

## 3. User Stories

### US-001: 프로젝트 스캐폴딩 + GitHub Pages 배포 파이프라인
**Description:** 개발자로서, Next.js 정적 빌드 결과물이 GitHub Pages에 자동 배포되는 기반을 만들어 이후 모든 기능이 배포 가능한 상태에서 개발되게 한다.

**Acceptance Criteria:**
- [ ] Next.js(App Router, TypeScript) 프로젝트 생성, `next.config`에 `output: 'export'` 설정
- [ ] `main` 브랜치 push 시 빌드 → GitHub Pages 배포하는 GitHub Actions 워크플로우(`.github/workflows/deploy.yml`) 작성
- [ ] `content/posts/`, `content/portfolio/` 디렉토리와 샘플 마크다운 파일 각 1개 존재
- [ ] 로컬에서 `npm run build`가 성공하고 `out/` 디렉토리가 생성됨
- [ ] Typecheck/lint passes

### US-002: 전역 레이아웃 + 다크/라이트 테마 토글
**Description:** 방문자로서, 상단 네비게이션에서 블로그/포트폴리오 탭을 오갈 수 있고 테마를 전환할 수 있다.

**Acceptance Criteria:**
- [ ] 상단 헤더에 로고(hyeonZIP), "블로그" / "포트폴리오" 탭, 테마 토글 버튼 배치
- [ ] 현재 활성 탭이 시각적으로 구분됨
- [ ] 기본 테마는 다크모드, 토글 시 라이트모드로 전환되고 선택이 localStorage에 저장되어 재방문 시 유지됨
- [ ] 색상은 CSS 변수 기반 디자인 토큰으로 정의 (Obsidian 차분한 배경 + Toss 스타일 포인트 컬러, 8px 단위 스페이싱, 둥근 모서리)
- [ ] 새로고침 시 테마가 깜빡이지 않음 (hydration 전에 테마 적용)
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-003: 마크다운 렌더링 파이프라인 + macOS 스타일 코드블럭
**Description:** 방문자로서, 포스트 본문이 보기 좋게 렌더링되고 코드블럭이 macOS 창 스타일로 표시된다.

**Acceptance Criteria:**
- [ ] GFM(표, 체크리스트, 취소선 등) 지원 마크다운 → HTML 렌더링 (remark/rehype 계열)
- [ ] 코드블럭에 문법 하이라이팅 적용 (다크/라이트 테마 각각 어울리는 배색)
- [ ] 코드블럭 상단에 macOS 신호등 버튼 3개(빨강·노랑·초록) + 언어 라벨이 있는 타이틀바 표시
- [ ] 코드블럭 우측 상단에 복사 버튼, 클릭 시 코드가 클립보드에 복사되고 복사됨 피드백 표시
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-004: 포스트 목록 페이지
**Description:** 방문자로서, 블로그 탭에서 전체 포스트를 최신순으로 훑어볼 수 있다.

**Acceptance Criteria:**
- [ ] `content/posts/*.md`의 frontmatter(title, date, description, tags, series)를 읽어 빌드 타임에 목록 생성
- [ ] 포스트 카드에 제목, 요약(description), 날짜, 태그 칩 표시
- [ ] 최신순 정렬
- [ ] 카드 클릭 시 포스트 상세 페이지로 이동
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-005: 포스트 상세 페이지
**Description:** 방문자로서, 포스트 전문을 읽고 태그·시리즈 정보를 확인할 수 있다.

**Acceptance Criteria:**
- [ ] `/posts/[slug]` 경로에 정적 생성 (모든 포스트에 대해 `generateStaticParams`)
- [ ] 제목, 날짜, 태그 칩, 본문(US-003 렌더러 사용) 표시
- [ ] 시리즈에 속한 포스트면 시리즈 박스 표시: 시리즈명 + 시리즈 내 이전/다음 글 링크 + 순번(예: 3/5)
- [ ] 태그 칩 클릭 시 해당 태그 필터 페이지로 이동
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-006: 태그 전체 보기 + 태그 필터링
**Description:** 방문자로서, 존재하는 모든 태그를 한눈에 보고 태그를 선택하면 해당 태그의 글만 필터링해 볼 수 있다.

**Acceptance Criteria:**
- [ ] 블로그 탭 내 "태그" 뷰에서 전체 태그를 사용 횟수와 함께 칩 형태로 표시
- [ ] 태그 칩 선택 시 아래에 해당 태그가 달린 포스트만 필터링되어 목록 표시
- [ ] 선택된 태그가 시각적으로 강조되고, 다시 클릭하면 선택 해제
- [ ] 필터 상태가 URL에 반영되어 새로고침/공유 시 유지됨
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-007: 시리즈별 포스트 보기
**Description:** 방문자로서, 시리즈 단위로 묶인 포스트를 시리즈별로 모아볼 수 있다.

**Acceptance Criteria:**
- [ ] 블로그 탭 내 "시리즈" 뷰에서 시리즈 목록 표시 (시리즈명, 포함된 글 개수, 최근 업데이트일)
- [ ] 시리즈 선택 시 해당 시리즈의 포스트가 `seriesOrder` 순서로 나열됨
- [ ] 시리즈에 속하지 않은 글은 시리즈 뷰에 나타나지 않음
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-008: 분할 화면 마크다운 에디터
**Description:** 블로그 주인으로서, 좌측에 마크다운을 작성하면 우측에 실제 렌더링 결과가 실시간으로 보이는 에디터에서 글을 쓸 수 있다 (Velog 스타일).

**Acceptance Criteria:**
- [ ] `/write` 페이지에 좌(입력 textarea/에디터)·우(프리뷰) 분할 레이아웃
- [ ] 좌측 입력이 우측 프리뷰에 실시간 반영되며, 프리뷰는 실제 포스트 상세 페이지와 동일한 렌더러(US-003) 사용
- [ ] 제목, 설명(요약), 시리즈명, 시리즈 순번 입력 필드 제공
- [ ] 작성 중 내용이 localStorage에 자동 임시저장되어 새로고침해도 유지됨
- [ ] 모바일 등 좁은 화면에서는 작성/프리뷰 탭 전환 방식으로 동작
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-009: 태그 입력 자동완성
**Description:** 블로그 주인으로서, 태그 입력 시 이전에 사용한 태그가 자동완성되고 아래에 키워드로 표시되어 어떤 태그를 썼는지 기억하지 못해도 재사용할 수 있다.

**Acceptance Criteria:**
- [ ] 빌드 타임에 전체 태그 인덱스(태그명 + 사용 횟수)를 JSON으로 생성하여 에디터에서 로드
- [ ] 태그 입력 필드에 타이핑하면 기존 태그 중 매칭되는 것이 드롭다운으로 자동완성 제안됨
- [ ] 입력 필드 아래에 기존 태그들이 사용 횟수 순 키워드 칩으로 상시 표시되고, 클릭하면 태그로 추가됨
- [ ] 추가된 태그는 칩으로 표시되고 X 버튼으로 제거 가능, 중복 추가 방지
- [ ] 기존에 없는 새 태그도 자유롭게 입력 가능 (Enter로 추가)
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-010: GitHub API 발행
**Description:** 블로그 주인으로서, 에디터에서 발행 버튼을 누르면 글이 GitHub 저장소에 커밋되어 자동 배포된다.

**Acceptance Criteria:**
- [ ] GitHub Personal Access Token 입력 UI 제공, 입력한 토큰은 localStorage에 저장 (재입력 불필요)
- [ ] 발행 시 제목·날짜·설명·태그·시리즈로 frontmatter를 자동 생성하고 본문과 합쳐 `content/posts/{slug}.md` 경로로 GitHub Contents API 커밋
- [ ] slug는 제목 기반 자동 생성(한글 허용, 공백→하이픈)하되 수동 수정 가능
- [ ] 동일 slug 파일이 이미 있으면 덮어쓰기 여부를 확인 후 진행 (기존 글 수정 지원)
- [ ] 발행 성공/실패가 명확히 피드백되고, 성공 시 "잠시 후 사이트에 반영됩니다" 안내 표시
- [ ] 토큰이 유효하지 않을 때 명확한 에러 메시지 표시
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-011: Giscus 댓글
**Description:** 방문자로서, 각 포스트 하단에서 GitHub 계정으로 댓글을 달 수 있다.

**Acceptance Criteria:**
- [ ] 포스트 상세 페이지 하단에 Giscus 위젯 표시 (pathname 기준 매핑)
- [ ] 블로그 테마 전환 시 Giscus 테마도 함께 다크/라이트로 전환됨
- [ ] Giscus 설정값(repo, category 등)은 설정 파일 한 곳에서 관리
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-012: Supabase 조회수·좋아요
**Description:** 방문자로서, 각 포스트의 조회수를 볼 수 있고 좋아요를 누를 수 있다.

**Acceptance Criteria:**
- [ ] Supabase 테이블/RPC 세팅 스크립트(SQL) 문서화 (`post_stats`: slug, views, likes)
- [ ] 포스트 상세 페이지 진입 시 조회수 1 증가 (RPC increment, 클라이언트에서 호출)
- [ ] 포스트 상세 페이지에 조회수·좋아요 수 표시, 목록 카드에도 조회수 표시
- [ ] 좋아요 버튼 클릭 시 +1, 같은 브라우저에서 재클릭하면 취소(-1) — localStorage로 상태 기억
- [ ] Supabase 연결 실패 시에도 페이지 나머지 기능은 정상 동작 (카운트만 숨김/0 처리)
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-013: 포트폴리오 카드 목록
**Description:** 방문자로서, 포트폴리오 탭에서 프로젝트들을 카드 그리드로 훑어볼 수 있다.

**Acceptance Criteria:**
- [ ] `content/portfolio/*.md`의 frontmatter(title, summary, techStack, period, thumbnail, links)를 읽어 카드 그리드 렌더링
- [ ] 카드에 썸네일(없으면 플레이스홀더), 제목, 한 줄 요약, 기술 스택 칩 표시
- [ ] 카드 클릭 시 상세 페이지로 이동
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

### US-014: 포트폴리오 상세 페이지
**Description:** 방문자로서, 프로젝트의 상세 내용(설명, 역할, 기술, 링크)을 볼 수 있다.

**Acceptance Criteria:**
- [ ] `/portfolio/[slug]` 정적 생성, 본문은 마크다운 렌더러(US-003) 재사용
- [ ] 상단에 제목, 기간, 기술 스택 칩, 외부 링크(GitHub/데모) 버튼 표시
- [ ] Typecheck passes
- [ ] Verify in browser using dev-browser skill

## 4. Functional Requirements

**공통 / 레이아웃**
- FR-1: 사이트는 Next.js static export 결과물이며 GitHub Pages(`hyeonZIP.github.io`)에서 서버 없이 동작해야 한다.
- FR-2: 상단 네비게이션에 "블로그", "포트폴리오" 두 탭과 테마 토글 버튼을 제공해야 한다.
- FR-3: 기본 테마는 다크모드이고, 토글 시 라이트모드로 전환되며 선택은 localStorage에 저장되어 유지되어야 한다.
- FR-4: 모든 색상·간격은 CSS 변수 디자인 토큰으로 정의해야 한다 (Obsidian 차분한 무채색 배경 + Toss 스타일의 블루 계열 포인트 컬러).

**콘텐츠 모델**
- FR-5: 포스트는 `content/posts/{slug}.md` 마크다운 파일이며 frontmatter로 `title, date, description, tags(배열), series(선택), seriesOrder(선택)`를 가져야 한다.
- FR-6: 포트폴리오 항목은 `content/portfolio/{slug}.md`이며 frontmatter로 `title, summary, techStack(배열), period, thumbnail(선택), links(선택)`를 가져야 한다.
- FR-7: 빌드 시 전체 태그 인덱스(태그명, 사용 횟수)와 시리즈 인덱스를 JSON으로 생성해야 한다.

**마크다운 렌더링**
- FR-8: GFM(표, 체크리스트, 취소선, 자동 링크)을 지원해야 한다.
- FR-9: 코드블럭은 macOS 창 스타일 타이틀바(빨강·노랑·초록 신호등 버튼 + 언어 라벨)와 복사 버튼을 가져야 한다.
- FR-10: 에디터 프리뷰와 포스트 상세 페이지는 동일한 렌더링 컴포넌트를 사용해야 한다.

**탐색 / 필터링**
- FR-11: 블로그 탭은 "전체 글 / 시리즈 / 태그" 뷰를 제공해야 한다.
- FR-12: 태그 뷰는 모든 태그를 사용 횟수와 함께 표시하고, 태그 선택 시 해당 태그의 포스트만 아래에 필터링해 보여줘야 한다.
- FR-13: 시리즈 뷰는 시리즈 목록을 보여주고, 시리즈 내 포스트는 `seriesOrder` 오름차순으로 정렬해야 한다.
- FR-14: 포스트 상세 페이지에서 시리즈 소속 글이면 시리즈 내 이전/다음 글 내비게이션을 제공해야 한다.

**에디터 / 발행**
- FR-15: `/write` 페이지는 좌측 마크다운 입력, 우측 실시간 프리뷰의 분할 레이아웃이어야 한다.
- FR-16: 태그 입력 시 기존 태그가 prefix/부분 매칭으로 자동완성 제안되고, 입력 필드 아래에 기존 태그가 키워드 칩으로 상시 노출되어야 한다.
- FR-17: 발행 시 GitHub Contents API(PUT `/repos/{owner}/{repo}/contents/{path}`)로 마크다운 파일을 커밋해야 하며, PAT는 localStorage에 저장한다.
- FR-18: 작성 중 원고는 localStorage에 자동 임시저장되어야 한다.

**댓글 / 카운트**
- FR-19: 포스트 상세 페이지 하단에 Giscus 댓글 위젯을 pathname 매핑으로 표시하고, 사이트 테마와 동기화해야 한다.
- FR-20: 포스트 상세 페이지 진입 시 Supabase RPC로 조회수를 1 증가시키고, 조회수·좋아요 수를 표시해야 한다.
- FR-21: 좋아요는 클릭 시 증가, 재클릭 시 취소되며 localStorage로 브라우저당 1회로 제한해야 한다.
- FR-22: 외부 서비스(Supabase, Giscus) 장애 시에도 나머지 페이지 기능은 정상 동작해야 한다.

## 5. Non-Goals (Out of Scope)

- 사이트 내 검색 기능
- RSS 피드, sitemap 자동화
- 다국어(i18n) 지원
- 방문자 회원가입/로그인 시스템 (댓글은 Giscus의 GitHub 로그인 사용)
- 서버 사이드 API, 데이터베이스 직접 운영 (Supabase 관리형만 사용)
- 글 예약 발행, 초안 공개 워크플로우
- WYSIWYG 편집 (마크다운 텍스트 편집만 지원)
- 에디터 내 이미지 업로드 (Open Questions 참고 — 초기에는 URL 삽입만)

## 6. Design Considerations

- **컬러:** 다크모드 기본. Obsidian처럼 순수 검정이 아닌 차분한 다크 그레이 배경(`#1e1e2e` 계열), 낮은 채도의 텍스트. 포인트 컬러는 Toss 블루(`#3182f6` 계열). 라이트모드는 흰 배경 + 동일 포인트 컬러.
- **타이포/레이아웃:** Toss 스타일의 넉넉한 여백, 큰 타이틀, 부드러운 그림자와 12~16px 둥근 모서리 카드. 본문은 Pretendard 등 한글 가독성 좋은 폰트.
- **코드블럭:** macOS 창 모티프 — 상단 바에 신호등 3버튼, 중앙 또는 좌측에 언어 라벨, 우측에 복사 버튼.
- **에디터:** Velog 참조 — 상단에 제목 입력(큰 폰트), 그 아래 태그 입력, 본문 분할 화면. 하단 고정 바에 임시저장 상태 + 발행 버튼.
- **반응형:** 모바일에서 목록은 1열, 에디터는 작성/프리뷰 탭 전환.

## 7. Technical Considerations

- **스택:** Next.js (App Router, TypeScript) + `output: 'export'`. 동적 라우트는 모두 `generateStaticParams`로 정적 생성.
- **배포:** GitHub Actions → GitHub Pages 공식 액션(`actions/deploy-pages`). user site이므로 basePath 불필요.
- **콘텐츠 파싱:** gray-matter(frontmatter) + remark/rehype(GFM, 하이라이팅은 shiki 또는 rehype-pretty-code). 에디터 프리뷰는 클라이언트에서 동일 파이프라인 재사용 가능한 구조로 설계.
- **발행:** GitHub Contents API는 CORS를 허용하므로 브라우저에서 직접 호출 가능. PAT는 `repo` 최소 권한(fine-grained: contents write)으로 발급 안내. 토큰은 localStorage 보관 — 개인 1인용 관리 도구임을 문서에 명시.
- **Supabase:** `post_stats(slug text pk, views int, likes int)` 테이블 + `increment_view(slug)`, `toggle_like(slug, delta)` RPC. anon key는 공개되어도 되도록 RLS + RPC로만 쓰기 허용.
- **Giscus:** 저장소 Discussions 활성화 + giscus 앱 설치 필요 (수동 1회 세팅, README/문서에 절차 기록).
- **테마 깜빡임 방지:** `<head>` 인라인 스크립트로 localStorage 테마를 hydration 전에 `data-theme` 속성으로 적용.

## 8. Success Metrics

- 브라우저에서 글 작성 → 발행 → 5분 내 사이트에 새 글 반영
- 태그 자동완성으로 기존 태그를 타이핑 2~3자 내에 선택 가능
- Lighthouse 성능·접근성 점수 90 이상 (포스트 상세 페이지 기준)
- 호스팅·댓글·카운트 포함 월 운영 비용 0원
- 다크/라이트 전환 시 모든 컴포넌트(코드블럭, Giscus 포함)가 일관되게 전환

## 9. Open Questions

- 에디터에서 이미지 업로드 지원 방식: GitHub 커밋(저장소 용량 증가) vs 외부 이미지 호스팅(예: GitHub Issues 드래그 업로드 활용) — 추후 별도 PRD로 결정
- 포스트/시리즈 대표 썸네일 이미지를 지원할지 여부
- About(자기소개) 페이지를 포트폴리오 탭에 포함할지 별도 페이지로 둘지
- 기존 글 수정·삭제 UI를 에디터에 통합할 범위 (현재는 동일 slug 덮어쓰기로 수정만 지원)
