# PRD: 이력서 탭 분리 · PDF 추출 · 에디터 Draft 목록

## 1. 개요

현재 사이트는 `블로그` / `포트폴리오` 두 탭이고, 포트폴리오에는 프로젝트 상세만 있다.
이력(자격증·학력·활동·경력·수상·어학·병역)을 담을 자리가 없어 포트폴리오 성격과 이력서 성격이 섞여 있다.
또 에디터(`/write`)의 임시저장본은 **localStorage 키 하나(`hyeonzip-draft`)에 단 1개만** 저장돼,
쓰던 글을 두고 다른 글을 시작하면 이전 내용이 사라진다.

이번 작업은 네 가지다.

1. **이력서 탭 신설** — `/resume/` 를 만들고 이력 항목을 구조화된 데이터로 관리한다.
   포트폴리오(`/portfolio/`)는 지금처럼 **프로젝트 상세 전용**으로 남긴다.
2. **PDF 추출** — 이력서 페이지와 포트폴리오 페이지에서 버튼 하나로 그 페이지를 PDF 로 저장할 수 있게 한다.
   구현은 **인쇄용 CSS(`@media print`) + `window.print()`** 다 (라이브러리 0kB, static export 제약과 무관,
   텍스트가 선택 가능한 PDF).
3. **에디터 Draft 목록** — 임시저장본을 **여러 개** 보관하고, 에디터 좌측에 제목 목록으로 띄운다.
   제목 클릭 = 그 글로 전환, 우측 `×` = 즉시 삭제, 작성 중인 내용은 자동으로 활성 draft 에 저장된다.
4. **표기·노출 정리** — 사이트 네비와 태그·시리즈 표기를 영문(`Blog` / `Portfolio` / `Resume` / `Tags` / `Series`)으로
   통일하고, `글쓰기` 버튼은 **로컬 개발 서버에서만** 보이게 한다.

static export 제약은 그대로다. 서버·런타임 API 없이 빌드 타임 데이터 + 클라이언트 API 로만 해결한다.

## 2. 목표

- 이력서와 포트폴리오가 서로 다른 URL·다른 데이터 소스를 갖는다 (콘텐츠 성격이 섞이지 않는다)
- 이력 항목을 파일 한 곳(`content/resume.md`)에서 추가·수정할 수 있고, 레이아웃은 코드가 보장한다
- 이력서/포트폴리오 페이지에서 버튼 한 번으로 헤더·네비·버튼이 빠진 인쇄용 PDF 를 얻는다
- 인쇄 결과가 **다크 테마여도 항상 밝은 배경 + 검은 글자**로 나온다 (잉크·가독성)
- 에디터에서 글 여러 개를 동시에 굴릴 수 있고, 전환·삭제가 클릭 1회다
- 기존에 저장돼 있던 단일 draft 가 유실 없이 새 목록의 첫 항목이 된다
- 배포된 사이트(GitHub Pages)에 `글쓰기` 진입점이 노출되지 않는다

## 3. 유저 스토리

### US-001: 이력서 데이터 로더 (`lib/resume.ts` + `content/resume.md`)
**Description:** 개발자로서, 이력 항목을 구조화된 단일 파일에서 읽어 정규화된 형태로 내려주는 로더를 원한다.
UI 가 frontmatter 의 키 이름이나 누락된 필드를 몰라도 되게 하기 위해서다.

**Acceptance Criteria:**
- [ ] `content/resume.md` 를 만든다. 이력 항목은 **frontmatter(YAML)** 에 넣고 본문은 비워둔다(또는 짧은 소개문).
      섹션 키는 7개: `career` / `education` / `certifications` / `awards` / `activities` / `languages` / `military`
- [ ] 각 섹션의 항목 스키마(아래 FR-2 표)를 타입으로 정의하고, 로더가 **타입 가드로 정규화**한다
      (문자열 아닌 값·빈 문자열 제거, 누락 필드는 `null`, 배열이 아니면 빈 배열)
- [ ] `getResume()` 이 `Resume` 객체 하나를 돌려준다. `lib/posts.ts` / `lib/portfolio.ts` 와 같은 모양
      (`node:fs` + `gray-matter` 사용, **서버 전용**)
- [ ] **섹션 표시 이름과 순서의 단일 출처를 로더에 둔다** (`SECTION_LABELS` / `SECTION_ORDER`).
      `lib/portfolio.ts` 의 `LINK_LABELS` 와 같은 패턴 — UI 는 라벨 문자열을 직접 갖지 않는다
- [ ] 항목이 0개인 섹션은 결과에서 **빈 배열**로 남기고, 화면이 "빈 배열이면 안 그린다"만 판단하게 한다
- [ ] `content/resume.md` 가 없어도 빌드가 깨지지 않는다 (전 섹션이 빈 `Resume` 를 돌려준다)
- [ ] 샘플 데이터로 각 섹션 1~2개씩 채워 넣는다 (실제 이력 값은 사용자가 이후 교체)
- [ ] Typecheck/lint 통과

### US-002: 이력서 페이지 (`app/resume/page.tsx` + `components/resume-section.tsx`)
**Description:** 방문자로서, 한 페이지에서 경력·학력·자격증·수상·활동·어학·병역을 위에서 아래로 훑어보고 싶다.

**Acceptance Criteria:**
- [ ] `/resume/` 경로가 생기고 `getResume()` 결과를 **빌드 타임에** 렌더한다 (클라이언트 훅 없음 = 서버 컴포넌트)
- [ ] 섹션 순서는 `SECTION_ORDER` 를 그대로 따르고 페이지에서 다시 정렬하지 않는다
- [ ] 항목이 없는 섹션은 제목째 그리지 않는다 (빈 섹션 제목만 남는 화면이 없어야 한다)
- [ ] 모든 섹션이 비면 `.empty-state` 안내 문구를 그린다
- [ ] 항목 표시는 `components/resume-section.tsx` 한 곳이 맡는다 — `{ 기간 | 제목 · 부제 | 설명 }` 의
      일관된 3단 구조. 섹션마다 다른 마크업을 만들지 않는다
- [ ] 색·간격은 `--color-*` / `--space-*` / `--radius-*` 토큰만 쓴다 (하드코딩 금지)
- [ ] `metadata.title` 은 `Resume`
- [ ] Typecheck/lint/build 통과
- [ ] 브라우저에서 확인 (dev-browser 스킬) — 라이트/다크 양쪽, 좁은 화면(≤560px) 포함

### US-003: 헤더 네비 영문화 + Resume 탭 추가
**Description:** 방문자로서, 상단 네비에서 Blog / Portfolio / Resume 세 곳을 오갈 수 있기를 원한다.

**Acceptance Criteria:**
- [ ] `components/site-header.tsx` 의 `NAV_ITEMS` 가 `Blog`(`/`) / `Portfolio`(`/portfolio/`) / `Resume`(`/resume/`) 3개
- [ ] `Resume` 탭의 `match` 는 `/resume` 로 시작하는 경로에서 활성
- [ ] `Blog` 탭의 `match` 는 기존대로 `/`, `/posts`, `/tags`, `/series` 를 모두 포함한다
- [ ] `aria-label="주요 메뉴"` 등 접근성 속성은 유지
- [ ] **좁은 화면(≤560px)에서 탭 3개 + 로고 + 테마 토글이 한 줄에 유지된다**
      (`white-space: nowrap` 과 여백 축소 media query 확인, 필요하면 여백만 조정)
- [ ] Typecheck/lint/build 통과
- [ ] 브라우저에서 확인 (dev-browser 스킬) — 360px / 560px / 데스크톱 폭

### US-004: 공통 인쇄 스타일 + PDF 버튼 컴포넌트
**Description:** 방문자로서, 화면에서 보던 페이지를 그대로 종이/PDF 형태로 얻고 싶다.
개발자로서는 인쇄 규칙을 한 곳에만 두고 여러 페이지가 재사용하기를 원한다.

**Acceptance Criteria:**
- [ ] `components/print-button.tsx` — `'use client'`, 클릭 시 `window.print()` 호출.
      라벨은 `PDF로 저장`, `.print-hide` 클래스를 달아 인쇄물에서는 자기 자신이 빠진다
- [ ] `app/globals.css` 에 `@media print` 블록을 추가한다:
  - [ ] **테마와 무관하게 밝은 배경/어두운 글자**로 강제한다 — `:root` 에 다크 값이 들어 있으므로
        인쇄 블록에서 `--color-*` 토큰을 라이트 값으로 다시 정의한다 (`[data-theme]` 셀렉터에 기대지 말 것)
  - [ ] 숨김: 사이트 헤더/네비, 테마 토글, `.print-hide` 가 붙은 요소, 댓글(`giscus`),
        조회수·좋아요 바, 블로그 사이드바
  - [ ] 본문 폭 제한(`--content-width`)과 음수 margin 패턴을 해제해 **용지 폭을 다 쓴다**
  - [ ] 섹션·카드 단위로 `break-inside: avoid`, 제목은 `break-after: avoid`
  - [ ] 링크는 밑줄 없는 검은 글자로 (URL 을 괄호로 덧붙이지 않는다 — 이력서가 지저분해진다)
- [ ] 인쇄 스타일은 화면 렌더에 아무 영향이 없다 (`@media print` 밖으로 새지 않는다)
- [ ] Typecheck/lint/build 통과
- [ ] 브라우저 인쇄 미리보기로 확인 (dev-browser 스킬) — 다크 테마 상태에서도 미리보기가 흰 배경인지

### US-005: 이력서 PDF 추출
**Description:** 방문자(또는 채용 담당자)로서, 이력서 페이지를 PDF 로 저장해 오프라인으로 보고 싶다.

**Acceptance Criteria:**
- [ ] `/resume/` 페이지 제목 옆(또는 우측 상단)에 `<PrintButton />` 이 있다
- [ ] 버튼 클릭 시 브라우저 인쇄 대화상자가 열린다
- [ ] 인쇄 미리보기에 헤더·네비·PDF 버튼이 보이지 않고 이력 내용만 남는다
- [ ] 섹션이 페이지 경계에서 중간에 잘리지 않는다 (`break-inside: avoid` 적용 확인)
- [ ] A4 세로 기준으로 좌우가 잘리지 않는다
- [ ] Typecheck/lint/build 통과
- [ ] 브라우저에서 확인 (dev-browser 스킬)

### US-006: 포트폴리오 PDF 추출
**Description:** 방문자로서, 포트폴리오 목록과 각 프로젝트 상세를 PDF 로 저장하고 싶다.

**Acceptance Criteria:**
- [ ] `/portfolio/` 목록 페이지에 `<PrintButton />` 이 있고, 인쇄 시 카드 그리드가
      **1열로 펴져** 카드가 잘리지 않는다
- [ ] `/portfolio/[slug]/` 상세 페이지에 `<PrintButton />` 이 있다
- [ ] 상세 인쇄 시 외부 링크 버튼(`components/portfolio-links.tsx`)은 **URL 텍스트로 보이게** 한다
      (인쇄물에서 버튼만 남으면 주소를 알 수 없다). 링크 이름은 로더의 `LINK_LABELS` 를 그대로 쓴다
- [ ] 썸네일 이미지가 인쇄물에서 페이지 폭을 넘지 않는다
- [ ] 마크다운 본문의 코드블럭이 용지 폭에서 잘리지 않고 줄바꿈된다
- [ ] Typecheck/lint/build 통과
- [ ] 브라우저에서 확인 (dev-browser 스킬)

### US-007: 다중 Draft 저장 모듈 (`lib/editor-draft.ts` 확장)
**Description:** 개발자로서, 임시저장본을 여러 개 보관·조회·삭제하는 순수 규칙을 컴포넌트와 분리해 두고 싶다.

**Acceptance Criteria:**
- [ ] `PostDraft` 에 `id`(문자열)와 `updatedAt`(숫자, epoch ms) 을 추가한다. 기존 필드
      (`title`/`slug`/`description`/`tags`/`series`/`seriesOrder`/`content`)는 **이름·타입 그대로** 둔다
      (발행 frontmatter 와 짝이라 바꾸면 `lib/post-file.ts` 도 같이 고쳐야 한다)
- [ ] 새 저장 키 `hyeonzip-drafts` 에 draft **배열**을 저장한다. 활성 draft id 는 별도 키(`hyeonzip-draft-active`)
- [ ] 함수: `readDrafts()` / `writeDrafts(list)` / `upsertDraft(list, draft)` / `removeDraft(list, id)` /
      `readActiveId()` / `writeActiveId(id)` / `createDraft()`(빈 draft + 새 id)
- [ ] **정렬은 `updatedAt` 내림차순(최근 수정 먼저)** 이고 이 규칙은 이 모듈에만 있다
- [ ] **기존 단일 키(`hyeonzip-draft`) 마이그레이션**: 새 키가 비어 있고 옛 키에 값이 있으면
      id 를 붙여 목록의 첫 항목으로 옮기고 옛 키를 지운다. 이미 새 키가 있으면 아무것도 하지 않는다
- [ ] 깨진 JSON·배열 아님·항목 타입 불일치는 조용히 걸러낸다 (throw 하지 않는다 — 기존 `parseDraft` 규칙 유지)
- [ ] **제목·본문이 모두 빈 draft 는 저장하지 않는다** (빈 항목이 목록에 쌓이지 않게)
- [ ] id 생성은 `crypto.randomUUID()` 를 쓰되 없는 환경 폴백을 둔다
- [ ] 순수 함수 부분을 `node --experimental-strip-types` 로 실행해 마이그레이션·정렬·삭제 동작을 확인
- [ ] Typecheck/lint 통과

### US-008: Draft 목록 사이드바 (`components/draft-list.tsx`)
**Description:** 글쓴이로서, 에디터 좌측에서 저장된 글 목록을 보고 클릭 한 번으로 전환하거나 지우고 싶다.

**Acceptance Criteria:**
- [ ] 목록은 **제목만** 보여준다 (설명·날짜·본문 미리보기 없음). 제목이 비면 `제목 없음`
- [ ] 각 항목 우측에 `×` 버튼이 있고, 누르면 **확인 대화상자 없이 즉시 삭제**된다
      (`aria-label` 은 `"{제목} 삭제"`)
- [ ] `×` 클릭이 항목 클릭(전환)으로 번지지 않는다 (`stopPropagation`)
- [ ] 현재 편집 중인 항목은 시각적으로 활성 표시된다 (`data-active` + `--color-*` 토큰)
- [ ] 목록 상단에 `새 글` 버튼이 있다 — 누르면 빈 draft 로 전환한다
- [ ] 저장된 draft 가 없으면 빈 안내 문구를 보여준다
- [ ] 긴 제목은 한 줄로 자른다 (`text-overflow: ellipsis`)
- [ ] 이 컴포넌트는 **표시와 콜백만** 맡는다 — 저장·정렬·삭제 규칙은 `lib/editor-draft.ts` 에 있고 여기서 재구현하지 않는다
- [ ] Typecheck/lint 통과
- [ ] 브라우저에서 확인 (dev-browser 스킬)

### US-009: 에디터에 Draft 목록 연결 (`components/post-editor.tsx` + `.editor-layout`)
**Description:** 글쓴이로서, 쓰던 글이 자동으로 보관되고 다른 글로 갔다 돌아와도 그대로이기를 원한다.

**Acceptance Criteria:**
- [ ] `/write` 가 **좌: draft 목록 / 우: 기존 에디터** 2단 레이아웃이 된다
      (`.editor-layout` — `.blog-layout` 과 같은 음수 `margin-inline` 패턴)
- [ ] Draft 목록은 **`/write` 에서만** 보인다 (다른 페이지의 사이드바에 섞이지 않는다)
- [ ] 마운트 시 활성 draft 를 복원한다. **첫 렌더는 서버와 같은 빈 draft**여야 한다(hydration mismatch 방지) —
      기존 `restored` 게이트를 유지한다
- [ ] 입력이 멈추면(디바운스 400ms) 활성 draft 가 목록에 저장되고 `updatedAt` 이 갱신된다.
      `restored` 이전에는 저장하지 않는다
- [ ] 목록에서 다른 제목을 클릭하면 **현재 내용을 먼저 저장한 뒤** 그 draft 로 갈아탄다 (내용 유실 없음)
- [ ] 활성 draft 를 삭제하면 목록의 다음 항목으로 전환하고, 목록이 비면 빈 draft 로 전환한다
- [ ] 발행에 성공하면 그 draft 를 목록에서 제거하고 빈 draft 로 전환한다
- [ ] 기존 `비우기` 버튼은 **현재 draft 만** 비운다 (다른 draft 를 지우지 않는다).
      문구를 오해 없게 다듬는다
- [ ] 이미지 업로드 중 본문 갱신은 기존대로 **함수형 갱신**만 쓴다 (draft 전환이 끼어도 입력이 날아가지 않게)
- [ ] 좁은 화면(≤900px)에서는 draft 목록을 숨긴다 (에디터·블로그 사이드바와 같은 경계)
- [ ] Typecheck/lint/build 통과
- [ ] 브라우저에서 확인 (dev-browser 스킬) — 글 2개를 번갈아 쓰며 내용이 섞이지 않는지, 새로고침 후 복원되는지

### US-010: 태그·시리즈 영문 표기 통일
**Description:** 방문자로서, 사이트 전체에서 분류 이름이 `Tags` / `Series` 로 일관되게 보이기를 원한다.

**Acceptance Criteria:**
- [ ] `components/blog-views-nav.tsx` 의 탭 라벨: `Posts` / `Tags` / `Series`
- [ ] `components/blog-sidebar.tsx` 의 섹션 제목: `Tags` / `Series`
- [ ] `/tags/` · `/series/` 페이지의 H1 과 `metadata.title`: `Tags` / `Series`
- [ ] 에디터(`/write`)의 시리즈 입력 `placeholder`/`aria-label`, 태그 입력(`components/tag-input.tsx`) 라벨:
      `Series` / `Series order` / `Tags`
- [ ] **URL·쿼리 파라미터·frontmatter 키는 바꾸지 않는다** (`/tags/?tag=` · `/series/?series=` 그대로 —
      기존 링크가 깨지면 안 된다)
- [ ] `aria-label` 등 접근성 텍스트도 함께 영문으로 맞춰 화면 표기와 어긋나지 않게 한다
- [ ] Typecheck/lint/build 통과
- [ ] 브라우저에서 확인 (dev-browser 스킬)

### US-011: 글쓰기 버튼 로컬 전용 노출
**Description:** 사이트 소유자로서, 배포된 사이트에는 `글쓰기` 진입점이 보이지 않기를 원한다.

**Acceptance Criteria:**
- [ ] `process.env.NODE_ENV === 'development'` 일 때만 헤더의 `글쓰기` 링크를 그린다
- [ ] `npm run dev` 에서는 버튼이 보이고 `/write/` 로 이동한다
- [ ] `npm run build` 산출물(`out/index.html`)에 `/write/` 링크 문자열이 **없다** (grep 으로 확인)
- [ ] `/write/` 라우트 자체는 빌드에 그대로 남는다 (URL 직접 입력 시 접근 가능 — 발행은 PAT 없이는 불가)
- [ ] 조건 분기가 **정적으로 결정**되어 hydration mismatch 가 나지 않는다
      (`useState`/`useEffect` 로 런타임에 갈아끼우지 말 것)
- [ ] Typecheck/lint/build 통과
- [ ] 브라우저에서 확인 (dev-browser 스킬) — dev 서버와 `npx serve out` 양쪽

## 4. 기능 요구사항

**이력서**

- FR-1: `content/resume.md` 의 frontmatter 하나가 이력 데이터의 단일 출처다.
- FR-2: 섹션별 항목 스키마는 다음과 같다. 모든 필드는 문자열이며, 표시 순서는 `SECTION_ORDER` 가 정한다.

  | 섹션 키 | 표시 이름 | 필드 |
  | --- | --- | --- |
  | `career` | 경력 | `company`, `role`, `period`, `description?` |
  | `education` | 학력 | `school`, `major`, `period`, `description?` |
  | `certifications` | 자격증 | `name`, `issuer`, `date` |
  | `awards` | 수상 | `name`, `issuer`, `date`, `description?` |
  | `activities` | 활동 | `name`, `role?`, `period`, `description?` |
  | `languages` | 어학 | `name`, `score`, `date` |
  | `military` | 병역 | `status`, `branch?`, `period?` |

- FR-3: 로더(`getResume()`)는 frontmatter 를 신뢰하지 않고 타입 가드로 정규화한다. 잘못된 항목은 버린다.
- FR-4: `/resume/` 는 섹션을 `SECTION_ORDER` 순으로 그리고, 빈 섹션은 제목째 생략한다.
- FR-5: 헤더 네비는 `Blog` / `Portfolio` / `Resume` 세 항목이다.
- FR-6: 포트폴리오(`/portfolio/`)의 데이터 소스·frontmatter 스키마는 **변경하지 않는다**.

**PDF**

- FR-7: `/resume/`, `/portfolio/`, `/portfolio/[slug]/` 에 `PDF로 저장` 버튼을 둔다.
- FR-8: 버튼은 `window.print()` 만 호출한다. 파일명·용지·여백은 브라우저 인쇄 설정에 맡긴다.
- FR-9: `@media print` 에서 CSS 변수를 라이트 값으로 재정의해 **현재 테마와 무관하게** 밝은 배경으로 인쇄한다.
- FR-10: 인쇄 시 헤더·네비·테마 토글·PDF 버튼·댓글·조회수 바·블로그 사이드바를 숨긴다.
- FR-11: 인쇄 시 본문 폭 제한을 풀고 섹션 단위로 페이지 넘김이 끊기지 않게 한다.

**에디터 Draft**

- FR-12: 임시저장본은 localStorage 에 **배열**로 저장되며 개수 제한은 두지 않는다.
- FR-13: 활성 draft id 를 따로 저장해 새로고침 후 같은 글로 복귀한다.
- FR-14: 기존 단일 키(`hyeonzip-draft`)는 첫 실행 시 새 목록으로 1회 이관되고 삭제된다.
- FR-15: 목록은 최근 수정순으로 정렬하고 **제목만** 표시한다. 제목이 없으면 `제목 없음`.
- FR-16: 각 항목의 `×` 는 확인 없이 즉시 삭제한다.
- FR-17: 항목 클릭 시 현재 내용을 저장한 뒤 해당 draft 로 전환한다.
- FR-18: 입력은 400ms 디바운스로 활성 draft 에 자동 저장된다.
- FR-19: 제목과 본문이 모두 빈 draft 는 목록에 저장하지 않는다.
- FR-20: Draft 목록은 `/write` 에서만 렌더된다.

**표기·노출**

- FR-21: 화면 표기는 `Blog` / `Portfolio` / `Resume` / `Posts` / `Tags` / `Series` 로 통일한다.
- FR-22: URL·쿼리 파라미터·frontmatter 키·localStorage 키 이름은 표기 변경의 영향을 받지 않는다.
- FR-23: `글쓰기` 링크는 `NODE_ENV === 'development'` 에서만 렌더된다. `/write/` 라우트는 유지된다.

## 5. 범위 밖 (Non-Goals)

- 이력서 데이터의 **웹 편집 UI** — `/write` 같은 에디터를 이력서에 만들지 않는다. 파일을 직접 고친다.
- 이력서 **다국어(영문 이력서) 버전** — 이번엔 한 벌만.
- PDF **파일명·여백·머리말/꼬리말 제어** — 브라우저 인쇄 대화상자 소관이다.
  (`html2canvas`/`jsPDF` 같은 클라이언트 PDF 생성 라이브러리는 도입하지 않는다)
- 서버에서 미리 생성한 정적 PDF 파일 — 마크다운 원본과 어긋나므로 만들지 않는다.
- Draft 의 **기기 간 동기화·서버 저장** — localStorage 전용이다(브라우저를 바꾸면 목록도 바뀐다).
- Draft **검색·정렬 옵션·폴더 분류** — 목록은 최근 수정순 하나뿐이다.
- Draft **자동 충돌 해결**(같은 글을 두 탭에서 여는 경우) — 마지막 저장이 이긴다.
- 블로그 글(`/posts/`) 페이지의 PDF 버튼 — 이번 범위는 이력서·포트폴리오다.
- `/write/` 라우트 자체를 프로덕션 빌드에서 제외하는 것 — 버튼만 감춘다.
- 기존 포트폴리오 마크다운·frontmatter 구조 변경.

## 6. 디자인 고려사항

- **재사용할 기존 패턴**
  - 2단 레이아웃: `.blog-layout` 의 음수 `margin-inline` 패턴을 `.editor-layout` 이 그대로 쓴다
    (기준은 `--content-width` 가 아니라 `100%` — 본문 칸 폭이 어긋나지 않게).
  - 좁은 화면 경계는 **900px** 로 통일한다 (에디터 탭 전환·블로그 사이드바와 동일).
  - 이력서 항목 카드는 `.portfolio-card` 가 아니라 목록형이다. 기간은 `--color-text-muted`.
- **테마**: 새 UI 의 색은 전부 `--color-*` 토큰. 테마 의존 분기가 필요하면 React state 가 아니라
  `[data-theme='...']` 셀렉터로 한다(첫 페인트 깜빡임 방지).
- **Draft 목록**: 폭 220px 안팎(블로그 사이드바와 동일 감각), 항목은 한 줄 + `×` 아이콘 버튼.
- **PDF 버튼**: 페이지 제목 줄 우측. `.print-hide` 를 달아 인쇄물에서 스스로 사라진다.

## 7. 기술 고려사항

- **static export 제약 유지**: 새 라우트(`/resume/`)는 정적 생성이다. Route Handler·Server Action 없음.
  `trailingSlash: true` 이므로 링크는 `/resume/` 형태로 쓴다.
- **`lib/resume.ts` 는 `node:fs` 를 쓰는 서버 전용 모듈**이다. 클라이언트 컴포넌트에서 임포트하면 빌드가 깨진다.
  이력서 화면에는 클라이언트 필터가 없으므로 `lib/resume-meta.ts` 분리는 하지 않는다
  (필요해지면 `lib/post-meta.ts` 패턴으로 쪼개고 재수출을 남긴다).
- **인쇄 CSS 는 `:root` 가 다크라는 전제를 뒤집어야 한다.** `[data-theme='light']` 에만 라이트 값이 있으므로
  `@media print` 안에서 토큰을 직접 재정의하지 않으면 다크 배경 그대로 인쇄된다.
  배경색을 실제로 인쇄하려면 `print-color-adjust: exact` 가 필요할 수 있으나, 기본은
  **배경을 흰색으로 두고 글자만 검게** 가는 쪽이 안전하다.
- **`PostDraft` 필드명은 발행 frontmatter 와 짝**이다(`lib/post-file.ts` 의 `buildPostFile`).
  `id`/`updatedAt` 는 **저장 전용 필드**이므로 frontmatter 로 나가면 안 된다 — 발행 시 제외되는지 확인할 것.
- **`PublishPanel` 에 발행 성공 콜백이 필요**하다(현재는 `onSlugChange` 만 있다). 발행 후 draft 정리를
  에디터가 하려면 `onPublished` 같은 콜백을 추가한다.
- **hydration**: draft 목록도 localStorage 라 첫 렌더에 그리면 안 된다. 기존 `restored` 게이트를 재사용해
  마운트 후에 채운다.
- **번들**: `BlogSidebar`/`BlogLayout` 이 서버 컴포넌트로 남아 있는 성질을 깨지 말 것.
  Draft 목록은 `/write` 전용이라 클라이언트여도 다른 페이지 번들에 영향이 없다.
- **`NODE_ENV` 분기**는 빌드 타임에 상수로 치환되므로 프로덕션 번들에서 해당 JSX 가 통째로 사라진다.
  런타임 조건(`useEffect`)으로 만들면 HTML 에 남아 목적을 못 이룬다.

## 8. 성공 지표

- `/resume/` 에서 7개 섹션이 정의된 순서로 렌더되고, 항목 추가가 **파일 1개 수정**으로 끝난다
- 이력서·포트폴리오 PDF 가 다크 테마 상태에서도 흰 배경으로 저장되고, 헤더·버튼이 섞이지 않는다
- 글 2개를 번갈아 편집해도 내용이 섞이지 않고, 새로고침 후 마지막 글이 복원된다
- 기존 단일 draft 사용자가 업데이트 후 **내용 유실 0** 으로 목록 첫 항목에서 이어 쓸 수 있다
- `npm run build` 산출물에 `/write/` 링크가 없다
- `/` First Load JS 가 현재 수준(107kB)에서 유의미하게 늘지 않는다
- `npm run typecheck && npm run lint && npm run build` 전부 통과

## 9. 미해결 질문

- 이력서에 **인적사항(이름·연락처·GitHub·이메일)** 머리말을 둘 것인가? 둔다면 frontmatter 상단 블록으로
  넣고 PDF 첫 줄에 나오게 한다. (현재 스키마에는 없다 — 필요하면 `profile` 키를 추가)
- 이력서 항목의 **설명(`description`)을 마크다운으로 렌더**할 것인가, 평문으로 둘 것인가?
  (마크다운이면 `renderMarkdown()` 을 섹션마다 호출해야 한다)
- 포트폴리오 **목록 페이지**의 PDF 가 실제로 필요한가? (카드 요약본이라 상세 PDF 로 충분할 수 있다)
- Draft 개수가 많아졌을 때 상한(예: 50개)이나 오래된 항목 정리가 필요한가?
- `Posts` 탭 라벨을 `Posts` 로 할지 `All` 로 할지 (현재 `글`).
- 실제 이력 데이터는 사용자가 직접 채운다 — US-001 의 샘플 값은 자리표시자다.
