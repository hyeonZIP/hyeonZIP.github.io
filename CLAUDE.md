# hyeonZIP.github.io

Next.js(App Router, TypeScript) 개인 블로그. GitHub Pages 정적 호스팅.

## 필수 제약: static export

`next.config.mjs` 에 `output: 'export'` 가 걸려 있다. 다음은 **빌드가 깨지므로 쓸 수 없다**:

- Route Handlers (`app/api/**`), Server Actions, 미들웨어
- `generateStaticParams` 없는 동적 라우트 (`[slug]`)
- `next/image` 기본 로더 → `images.unoptimized: true` 로 이미 비활성화됨
- `dynamic = 'force-dynamic'`, `revalidate` 등 런타임 렌더링 옵션

서버가 필요한 기능은 전부 **클라이언트에서 외부 API 직접 호출**로 해결한다
(발행 = GitHub Contents API, 조회수·좋아요 = Supabase, 댓글 = Giscus).

`trailingSlash: true` 라 모든 경로가 `/posts/foo/` 형태다. 내부 링크를 만들 때 주의.

## 품질 체크

커밋 전 세 개 모두 통과해야 한다 (CI 에서도 같은 순서로 돈다):

```bash
npm run typecheck && npm run lint && npm run build
```

`npm run lint` 는 `eslint .` 다 (`next lint` 는 Next 16 에서 제거되어 쓰지 않는다).
`next-env.d.ts` 는 빌드가 생성하는 파일이라 gitignore + eslint ignore 양쪽에 들어가 있다.

## 스타일 & 테마

스타일은 CSS-in-JS/Tailwind 없이 **`app/globals.css` 한 파일의 CSS 변수 + BEM 유사 클래스**로 관리한다.
새 UI 를 만들 때 색상·간격을 하드코딩하지 말고 `--color-*`, `--space-*`, `--radius-*` 토큰을 쓸 것.

테마는 `<html data-theme="dark|light">` 로 스위칭한다. 라이트 값은 `[data-theme='light']` 블록에만 있고
`:root` 에는 다크 값이 들어 있다 (속성이 아직 없어도 다크로 그려진다).

- `lib/theme.ts` — `THEME_STORAGE_KEY` / `DEFAULT_THEME` 단일 출처
- `components/theme-script.tsx` — `<head>` 인라인 스크립트. hydration 전에 `data-theme` 을 확정해 깜빡임을 막는다
- `components/theme-toggle.tsx` — 클릭 시 `data-theme` 갱신 + localStorage 저장

`app/layout.tsx` 의 `<html>` 에는 `suppressHydrationWarning` 이 필요하다 (인라인 스크립트가 속성을 바꾸므로).
**테마 의존 아이콘/그래픽은 React state 로 분기하지 말고 CSS `[data-theme='...']` 셀렉터로 분기할 것** —
state 는 hydration 이후에나 맞춰져서 첫 페인트에 깜빡인다.

공용 컴포넌트는 루트 `components/`, 유틸은 루트 `lib/` 에 두고 `@/` 별칭으로 임포트한다
(`app/` 하위에 두면 라우트로 오인되기 쉽다).

## 마크다운 렌더링

`lib/markdown.ts` 의 `renderMarkdown(source) => htmlString` 이 단일 진입점이다
(unified: remark-parse → remark-gfm → remark-rehype → rehype-highlight → 커스텀 `rehypeCodeWindow` → rehype-stringify).
fs 등 Node 전용 API 를 쓰지 않아 빌드 타임·브라우저 양쪽에서 호출할 수 있다.

- **빌드 타임 렌더 페이지**: 서버 컴포넌트에서 `renderMarkdown()` 을 호출하고 `<MarkdownContent html={...} />` 에 넘긴다
- **브라우저 실시간 렌더**(에디터 프리뷰): `<MarkdownPreview source={...} />`. 이 경로만 파서가 클라이언트 번들에 포함된다.
  선택적 `srcOverrides` 로 이미지 src 만 갈아끼울 수 있다(방금 올린 이미지 — '이미지 첨부 규칙' 절 참고)

`MarkdownContent` 는 클라이언트 컴포넌트지만 **`lib/markdown.ts` 를 임포트하면 안 된다** —
임포트하는 순간 unified/highlight.js 전체(~90kB)가 클라이언트 번들에 끌려온다.
그래서 복사 버튼 라벨은 의존성 없는 `lib/codeblock.ts` 에 따로 두고 양쪽이 공유한다.

코드블럭 마크업(`.codeblock` > `.codeblock__bar` + `<pre>`)은 rehype 플러그인이 HTML 문자열로 만들기 때문에
복사 버튼은 React 노드가 아니다. 클릭은 `MarkdownContent` 의 **이벤트 위임**(`[data-copy]`)으로 처리하고
라벨은 DOM 을 직접 갱신한다. 마크업 클래스명을 바꾸면 이 핸들러도 같이 고쳐야 한다.

`remark-raw` 를 쓰지 않으므로 마크다운 안의 raw HTML 은 **이스케이프가 아니라 통째로 버려진다**(에디터 입력 XSS 방지). 의도된 동작이다.
`<div>본문</div>` 은 태그뿐 아니라 **안의 글자까지 사라지고**, `<br>` 도 사라져 두 줄이 붙는다 —
raw HTML 을 내보내는 코드(글쓰기 스킬 등)를 만들 때 "escape 되어 보이겠지" 로 착각하지 말 것.
거꾸로 **HTML 주석(`<!-- … -->`)은 렌더 결과에서 완전히 사라져** 독자에게 안 보이면서 마크다운 원문에는 남는다.
글쓰기 스킬의 `<!-- TODO: … -->` 가 이 성질을 쓴다.
문법 하이라이팅 색은 `--code-*` CSS 변수로 테마별 정의 → highlight.js 의 `.hljs-*` 클래스에 매핑돼 있다.

## URL 쿼리로 만드는 필터 UI

static export 는 서버가 쿼리스트링을 볼 수 없다. 필터·선택 상태는 **`useSearchParams()` 로 클라이언트에서만** 읽는다.
그러면 Next 가 해당 라우트를 CSR 로 bail-out 시키므로 **`<Suspense>` 경계가 필수**다 (없으면 빌드 실패).

fallback 은 빈 스켈레톤 대신 **선택 없음 상태의 같은 화면**을 서버에서 그린다 —
정적 HTML 에 전체 콘텐츠가 그대로 들어가 SEO·JS 비활성 환경이 살고, 첫 페인트도 맞는다.
그래서 화면은 `selectedTag` 만 받는 순수 표현 컴포넌트(`components/tag-filter-view.tsx`)로 두고
서버(fallback)와 클라이언트(`components/tag-filter.tsx`)가 공유한다. `/tags/` 가 이 구조의 레퍼런스다.

선택/해제는 state 가 아니라 **링크**로 표현한다(선택된 칩의 href = 쿼리 없는 경로).
그래야 새로고침·뒤로가기·링크 공유가 공짜로 따라온다. 칩 링크에는 `scroll={false}` 를 준다.
쿼리에 존재하지 않는 값이 들어오면 빈 목록 대신 **선택 없음으로 폴백**시킬 것.

`/series/` 도 같은 4종 세트다: `lib/series.ts`(경로·쿼리 상수 + 링크 생성) →
`series-list.tsx`(선택 가능한 목록) → `series-filter-view.tsx`(순수 표현) → `series-filter.tsx`(`'use client'`).
**필터 뷰가 정렬·필터까지 클라이언트에서 하면 그 규칙도 fs 비의존 모듈에 있어야 한다**
(`postsInSeries`/`bySeriesOrder` 가 `lib/series.ts` 에 있고 `lib/posts.ts` 가 그걸 쓴다 — 반대 방향이 아니다).

블로그 탭 안의 보기 전환(Posts/Tags/Series)은 `components/blog-views-nav.tsx` 다.
활성 항목을 `usePathname()` 이 아니라 **`current` prop** 으로 받아 서버 컴포넌트로 남겼다 —
보기가 3개뿐인 정적 네비에 클라이언트 번들을 늘릴 이유가 없다. 새 보기를 추가하면
`VIEWS`/`BlogView` 와 `components/site-header.tsx` 의 블로그 탭 `match` 를 **함께** 고쳐야 한다.

블로그 뷰 우측의 태그·시리즈 목록은 `components/blog-sidebar.tsx` 다. `tags`/`series` 만 받는
**순수 표현 서버 컴포넌트**라 세 뷰에 모두 붙여도 클라이언트 번들이 늘지 않는다(`/` First Load 107kB 유지).
**현재 선택 항목을 강조하지 않는 게 의도**다 — `useSearchParams()` 를 쓰는 순간 클라이언트 컴포넌트가 되고,
그러면 `lib/posts.ts` 를 임포트할 수 없다는 제약까지 따라온다(타입·href 는 `lib/tags.ts`/`lib/series.ts` 에서만 가져온다).
정렬은 `getAllTags()`/`getAllSeries()` 가 준 순서를 그대로 쓰고 **컴포넌트에서 다시 정렬하지 않는다** — 정렬 규칙의 출처를 하나로 유지한다.

세 뷰에 사이드바를 붙이는 2단 배치는 `components/blog-layout.tsx`(+ `.blog-layout` CSS) 한 곳에만 있다.
**새 블로그 뷰를 만들면 페이지에서 `getAllTags()`/`getAllSeries()` 를 불러 `<BlogLayout>` 으로 감싸기만 하면 된다**
(별도 JSON 인덱스를 만들지 말 것 — props 가 빌드 타임에 계산된다).
`/tags/`·`/series/` 는 `<Suspense>` 가 `children` 안에 들어가므로 사이드바가 자동으로 경계 **바깥**에 남는다.
폭은 에디터(`.editor`)와 같은 음수 `margin-inline` 패턴인데 기준이 `--content-width` 가 아니라 **`100%`** 다 —
`.site-main` 의 패딩 안쪽 폭을 그대로 본문 칸으로 쓰고 사이드바 폭만큼만 넓어져야 글 상세와 본문 폭이 어긋나지 않는다.
사이드바가 `null` 일 때(태그·시리즈가 전부 빔)의 1단 복귀는 `:not(:has(.blog-sidebar))` 가 맡는다 —
"둘 다 비면 안 그린다" 는 규칙이 컴포넌트에만 남게 하려는 것이다. 좁은 화면(≤900px) 숨김은 에디터와 같은 경계다.

사이트 헤더의 탭은 `components/site-header.tsx` 의 `NAV_ITEMS` 셋(Blog `/` · Portfolio `/portfolio/` · Resume `/resume/`)이다.
Blog 탭의 `match` 는 `/`·`/posts`·`/tags`·`/series` 를 모두 덮으므로 **블로그 하위 경로를 추가하면 여기도 고쳐야 한다**
(블로그 탭 안의 보기 전환은 `blog-views-nav.tsx` 쪽이다 — 둘은 별개다).

헤더에 항목을 추가할 때는 좁은 화면에서 한 줄이 유지되는지 확인할 것 —
`.site-nav__link`/`.site-header__write` 의 `white-space: nowrap` 과 `≤560px` 여백 축소 media query 가 그 대응이다.
**탭이 3개가 되면서 360px 는 여백 축소만으로 맞출 수 없다** — 그래서 `≤560px` 에서 `.site-header__write` 를 숨긴다.
한 줄에 남길 우선순위는 **로고 + 탭 + 테마 토글**이고 소유자용 글쓰기 버튼이 먼저 빠진다
(`/write/` 는 URL 로 접근 가능하고 에디터 자체가 넓은 화면용이다). 항목을 더 늘리려면 이 우선순위부터 다시 정할 것.

**소유자용 글쓰기 링크는 `SHOW_WRITE_LINK = process.env.NODE_ENV === 'development'` 로 감싸 개발 서버에만 렌더한다.**
번들러가 `process.env.NODE_ENV` 를 빌드 타임에 리터럴로 치환하므로 프로덕션 빌드에서는 상수가 `false` 로 접히고
분기가 통째로 사라진다 — 정적 HTML·클라이언트 청크 어디에도 `/write/` 링크가 남지 않는다(`.site-header__write` 도 함께 사라진다).
**`useState`/`useEffect` 같은 런타임 분기로 만들지 말 것** — hydration 후에 버튼이 되살아나 배포본에 입구가 생긴다.
같은 이유로 `typeof window`·`location.hostname` 분기도 안 된다(정적 산출물을 localhost 로 열면 그대로 나온다).
**`/write/` 라우트 자체는 빌드에 남긴다** — 감추는 것은 입구뿐이고 URL 직접 입력은 계속 되어야 한다.
숨김 규칙이 두 겹(`≤560px` CSS + 이 상수)이므로 헤더를 손볼 때 둘을 헷갈리지 말 것: CSS 는 화면 폭, 상수는 배포 여부다.

### 라벨 표기 규칙

**분류 이름은 영문, 나머지 한국어 UI 문구는 그대로**다. 영문인 것은 *이름으로 단독으로 쓰이는 자리*뿐이다 —
헤더 탭(Blog/Portfolio/Resume), 보기 전환 탭(Posts/Tags/Series), 사이드바 섹션 제목(Tags/Series),
`/tags/`·`/series/` 의 H1 과 `metadata.title`, 에디터 필드 라벨(Series / Series order / Tags).
안내 문장·빈 상태·개수 표기(`태그 5개`, `아직 시리즈가 없습니다`)는 **한국어 본문이라 건드리지 않는다**.
문장 안에 분류 이름이 들어가면 **그 단어만 갈아끼운다**(`Series (없으면 비워두세요)`, `전체 Tags`) —
문장까지 영어로 바꾸면 사이트의 나머지와 어긋난다.

- **`aria-label` 은 눈에 보이는 라벨을 따라간다.** 같은 것을 화면은 `Tags`, 스크린리더는 `태그` 로 부르면 안 된다
  (`.tag-cloud`/`.series-list`/`.tag-chips`/`.series-box` 의 `aria-label` 이 이래서 같이 바뀌었다).
  단 **분류 이름이 안 들어간 접근성 문구는 그대로 둔다** — `주요 메뉴`·`블로그 보기`·`보기 전환` 은 한국어다.
- **`metadata.title` 은 접미사 없이 탭 이름 그대로**다(`Tags` / `Series` / `Portfolio` / `Resume`).
  `app/layout.tsx` 에 `title.template` 이 없어 `| hyeonZIP` 이 자동으로 붙지 않으므로, 한 페이지만
  직접 접미사를 달면 브라우저 탭 표기가 갈라진다.
- **라벨을 바꿔도 URL·쿼리 파라미터·frontmatter 키·localStorage 키는 절대 따라가지 않는다.**
  `/tags/?tag=` · `/series/?series=` 는 `lib/tags.ts`/`lib/series.ts` 의 상수가 단일 출처이고 표시 문자열과 무관하다
  (기존 링크·저장본이 깨진다). 라벨만 바꾸는 변경에서 `lib/` 이 diff 에 뜨면 뭔가 잘못된 것이다.

## 에디터 (/write)

분할 화면 마크다운 에디터. 상태·임시저장은 전부 클라이언트(`components/post-editor.tsx`)에 있고,
서버 페이지(`app/write/page.tsx`)는 빌드 타임에 아는 값(기존 시리즈명, 태그 인덱스)만 props 로 내려준다.
**자동완성 후보를 위해 JSON 파일을 따로 만들지 말 것** — static export 에서 props 는 빌드 타임에 계산돼
페이지 payload 에 JSON 으로 박히므로 결과가 같고, 파일을 두면 `lib/posts.ts` 와 동기화가 어긋난다.

- **임시저장 키·스키마·정렬은 `lib/editor-draft.ts` 단일 출처**다. 저장본은 **목록**이고
  (`DRAFTS_STORAGE_KEY = 'hyeonzip-drafts'`) 편집 중인 항목의 id 는 따로 둔다(`ACTIVE_DRAFT_STORAGE_KEY`).
  `readDrafts`/`writeDrafts`/`upsertDraft`/`removeDraft`/`readActiveId`/`writeActiveId`/`createDraft`.
  `PostDraft` 의 본문 필드는 발행 시 frontmatter 로 나가므로 이름을 바꾸면 발행 로직도 같이 고쳐야 한다.
  - **`id`·`updatedAt` 은 목록 관리 전용이라 frontmatter 로 나가면 안 된다.** 막는 장치는 런타임 조건이 아니라
    **타입**이다 — `lib/post-file.ts` 의 `PostFileFields = Omit<PostDraft, 'slug' | 'id' | 'updatedAt'>`.
    새 목록 전용 필드를 추가하면 이 `Omit` 에도 넣을 것(안 넣으면 발행 코드가 만질 수 있게 되고 typecheck 가 조용하다).
  - **정렬은 `updatedAt` 내림차순이고 이 모듈에만 있다.** 목록 컴포넌트에서 다시 정렬하지 말 것.
  - **빈 draft(제목·본문 모두 공백)는 저장하지 않는다**(`isEmptyDraft`). `upsertDraft` 는 빈 draft 를 받으면
    목록에서 **빼고**, `parseDrafts` 는 읽을 때도 걸러낸다 — '제목 없음' 빈 항목이 쌓이지 않게 양쪽에서 지킨다.
  - **`EMPTY_DRAFT.id` 가 비어 있는 게 의도다** — 첫 렌더는 서버 HTML 과 같아야 하므로 여기서 id 를 만들면 안 된다.
    새 글은 `createDraft()`. id 는 `crypto.randomUUID()` 지만 보안 컨텍스트에서만 있어 폴백이 필요하다.
  - 옛 단일 키(`DRAFT_STORAGE_KEY = 'hyeonzip-draft'`)는 `readDrafts()` 가 **목록이 비었을 때만** 1회 이관하고 지운다.
    읽기·삭제가 전부 `migrateSingleDraft()` 안에 있어 **에디터는 이 키를 모른다**.
- **localStorage 는 첫 렌더가 아니라 마운트 후에 읽는다** — 서버 HTML 과 달라지면 hydration 이 깨진다.
  복원(`restored`) 전에는 저장하지 않는다. 안 그러면 빈 draft 가 저장본을 덮어쓴다.
  활성 draft 는 `readActiveId()` → 목록에서 찾고, **없거나 사라졌으면 첫 항목(가장 최근), 목록도 비면 `createDraft()`** 다.
- **저장·전환의 '순서' 만 `post-editor.tsx` 에 있다**(무엇을 저장할지는 전부 `lib/editor-draft.ts`):
  - 입력이 멈추면 400ms 뒤 `upsertDraft` → 목록 state 갱신. 목록 갱신은 **함수형**이어야 한다
    (저장 대기 중에 다른 항목이 지워질 수 있다). localStorage 쓰기는 목록 state 를 비추는 effect 하나가 맡는다.
  - **전환·새 글·비우기는 모두 '현재 내용을 목록에 반영한 뒤 갈아탄다'**. 반대로 하면 마지막 입력이 날아간다.
  - **아직 고치지 않은 draft 는 저장하지 않는다** — 복원·전환 직후에 저장이 돌면 `updatedAt` 이 튀어
    클릭만으로 목록 순서가 바뀐다. 판정은 필드 비교가 아니라 **객체 참조**(`savedRef`)다:
    편집은 전부 스프레드로 새 객체를 만들므로 참조가 그대로면 손댄 적이 없다는 뜻이고, 필드가 늘어도 그대로 맞는다.
  - 활성 draft 를 지우면 **그 다음 항목**(마지막이었으면 앞 항목), 목록이 비면 새 빈 draft 로 옮긴다.
  - 발행 성공(`PublishPanel` 의 `onPublished`)이면 그 draft 를 목록에서 빼고 빈 draft 로. **패널은 성공 사실만 알리고**
    목록을 어떻게 정리할지는 에디터가 정한다.
  - '이 글 비우기' 는 **현재 draft 하나만** 목록에서 뺀다(다른 저장본은 그대로).
- `seriesOrder` 는 입력 도중 빈 값이 될 수 있어 draft 에 **문자열**로 담는다. frontmatter 로 낼 때 숫자로 변환할 것.
  `slug` 도 draft 에 있지만 frontmatter 가 아니라 **파일 경로**다(아래 발행 절 참고).
- 프리뷰 입력은 `useDeferredValue` 로 미룬다(키 입력마다 마크다운 파서를 돌리지 않기 위해).
- **좁은 화면 탭 전환은 CSS 로 한다**: `.editor__split[data-pane]` + `@media (max-width: 900px)`.
  두 패널 모두 DOM 에 남아 넓은 화면에서는 탭 state 가 아무 영향이 없다.
- 부모(`.site-main`)보다 넓히는 음수 `margin-inline` 은 **`.editor-layout`(2단 컨테이너) 하나**가 갖는다.
  `.editor` 는 그 안의 flex 항목(`flex: 1` + `min-width: 0`)일 뿐이다 — 폭 계산식은 목록이 생기기 전과 같아서
  **바깥 폭은 그대로이고 목록이 붙는 만큼 에디터 칸만 좁아진다**. 같은 게 필요한 화면은 이 패턴을 재사용할 것
  (`.blog-layout` 과 달리 좁은 화면에서 폭 해제를 하지 않는다 — 에디터는 좁은 화면에서도 본문보다 넓게 쓴다).

에디터 좌측의 임시저장 목록은 `components/draft-list.tsx` 다(제목만 + × 즉시 삭제 + '새 글').
`blog-sidebar.tsx` 와 같은 역할 분담이다 — **표시와 콜백만 맡고** 저장·정렬·삭제 규칙은 `lib/editor-draft.ts` 에 있다.
받은 `drafts` 순서를 그대로 그리고(정렬은 그 모듈이 이미 했다) 2단 배치·좁은 화면 숨김도 페이지 레이아웃(`.editor-layout`) 쪽이다.

- **전환 클릭 핸들러는 제목 버튼이 아니라 항목(`<li>`)에 둔다.** 제목 버튼은 키보드 초점을 받는 역할만 하고
  그 클릭이 행으로 번져 같은 경로를 탄다(버튼 중첩 없이 행 전체가 클릭 대상이 된다).
  그래서 **× 는 `stopPropagation()` 이 필수**다 — 빼면 삭제가 전환까지 불러 지운 draft 를 곧바로 다시 여는 꼴이 된다.
- 빈 제목의 표시 이름은 `UNTITLED_DRAFT_LABEL`('제목 없음') 하나이고 **삭제 버튼의 `aria-label` 도 이 이름을 쓴다**
  (`{제목} 삭제`). 저장본에는 빈 문자열 그대로 남는다.
- **긴 제목을 한 줄로 자르는 데 항목 안쪽(`.draft-list__select`)의 `min-width: 0` 은 필요 없다** —
  `overflow: hidden` 이 그 버튼의 flex 자동 최소 크기까지 0 으로 만든다.
  대신 **바깥(`.editor-layout > .draft-list`)에는 `min-width: 0` 이 필요하다** — `.draft-list` 자신은
  `overflow` 가 visible 이라 `white-space: nowrap` 인 제목이 자동 최소 크기를 밀어올려
  `flex: 0 0 220px` 을 무시하고 목록 칸이 넓어진다(짧은 제목만 넣고 재면 통과해 버린다).

태그 입력은 `components/tag-input.tsx` 다(선택된 칩 + 자동완성 드롭다운 + 기존 태그 키워드 칩).
컴포넌트는 표시와 키 입력만 맡고 **표기·중복·매칭 규칙은 `lib/tags.ts`** 에 있다
(`normalizeTag` / `isSameTag` / `addTag` / `removeTag` / `suggestTags`). 태그를 다루는 새 UI 는 이 함수들을 쓸 것 —
`addTag` 가 대소문자만 다른 입력을 기존 표기로 흡수시켜(`css` → `CSS`) 같은 태그가 표기별로 갈라지는 걸 막는다.
드롭다운을 `<datalist>` 로 만들지 않은 이유는 브라우저마다 매칭 방식이 다르고 사용 횟수를 함께 보여줄 수 없기 때문이다.
후보의 하이라이트가 없을 때 Enter 는 **입력값 그대로** 추가한다(부분 매칭 후보가 새 태그 입력을 가로채면 안 된다).

## 발행 (GitHub Contents API)

서버가 없으므로 **브라우저가 GitHub 을 직접 호출**해 `content/posts/{slug}.md` 를 `main` 에 커밋한다.
UI 는 `components/publish-panel.tsx` 이고 규칙은 두 모듈로 나뉘어 있다:

- `lib/github.ts` — 저장소 좌표(`GITHUB_OWNER`/`GITHUB_REPO`/`GITHUB_BRANCH`), PAT 저장 키
  (`TOKEN_STORAGE_KEY` + `readToken`/`writeToken`/`clearToken`), `getFileSha`/`putFile`,
  그리고 **상태 코드 → 한국어 메시지 변환**(`GitHubError`/`publishErrorMessage`).
  컴포넌트가 HTTP 상태를 직접 해석하지 않게 여기서 다 흡수한다(네트워크 예외 포함).
- `lib/post-file.ts` — `slugify` / `todayISO` / `buildPostFile` / `postFilePath`. 순수 함수라
  `node --experimental-strip-types` 로 바로 돌려볼 수 있다(`gray-matter` 로 파싱해 로더 규칙과 대조하면 회귀 확인이 끝난다).

**`buildPostFile` 의 frontmatter 필드명·타입은 `lib/posts.ts` 의 `toPost` 와 짝이다.**
`date` 는 따옴표를 씌워 문자열로(안 그러면 gray-matter 가 `Date` 로 파싱한다), `seriesOrder` 는 숫자로,
`series` 가 비면 두 필드를 아예 쓰지 않는다. 한쪽만 바꾸면 발행은 성공하는데 글이 목록에서 사라진다.

- slug 는 `draft.slug` 가 비어 있으면 제목에서 자동 생성한다(`draft.slug || slugify(title)`).
  즉 **draft 에는 수동으로 고쳤을 때만 값이 남고**, 비우면 다시 자동 생성으로 돌아간다.
- 덮어쓰기는 `getFileSha()` 가 sha 를 돌려줬을 때만 확인을 띄우고, 그 sha 를 PUT 에 실어 보낸다(없으면 새 글).
- 본문은 UTF-8 → base64 로 인코딩한다. `btoa(content)` 는 한글에서 깨지므로 `TextEncoder` 를 거칠 것.
- PAT 는 이 브라우저의 localStorage 에만 있다. 발급 절차와 주의사항은 README 에 있다.

## 이미지 첨부 규칙 (lib/editor-images.ts)

에디터에 붙인 이미지를 저장소에 올릴 때의 순수 규칙이 여기 모여 있다
(`IMAGES_CONTENT_DIR` / `ALLOWED_IMAGE_TYPES` / `UNSUPPORTED_IMAGE_MESSAGE` / `isAllowedImage` /
`imageFilePath` / `imagePublicUrl` / `imageMarkdown` / `uploadingMarkdown` / `pastedImageName` / `insertAt` /
`replaceFirst` / `overrideImageSources` / `encodeBase64` / `fileToBase64`).
`lib/post-file.ts` 와 같은 급의 fs·네트워크 비의존 모듈이라 단독 실행으로 확인할 수 있다.

- **허용 목록의 단일 출처는 모듈 안의 MIME → 확장자 표**다. 새 형식을 지원하려면 표에만 추가한다.
  판정은 `in` 이 아니라 자기 속성만 본다(`'toString'` 이 통과하면 안 된다).
- **확장자는 원본 파일명이 아니라 MIME 표에서 가져온다** — 클립보드 이미지는 이름이 없을 수 있고,
  `.jpeg`/`.JPG` 표기가 갈라지는 것도 막는다. slug 는 발행과 같은 `slugify` 를 쓴다(재구현 금지).
- **바이너리 base64 는 반드시 바이트 배열을 거친다.** `lib/github.ts` 의 `toBase64` 는 `TextEncoder` 기반
  (UTF-8 문자열 전용)이라 이미지에 쓰면 깨진다. 그래서 전송은 `putFile` 이 아니라
  **`putBase64File`**(이미 인코딩된 내용을 그대로 PUT) 을 쓴다 — `putFile` 은 그 위에 평문 래퍼로 얹혀 있다.
- 이미지는 리사이즈·압축 없이 원본 그대로 커밋한다. 커밋된 직후에는 Pages 배포 전이라 `/images/…` 가 404 다 —
  그래서 **에디터 프리뷰만** `overrideImageSources(html, 매핑)` 로 `<img src>` 를 objectURL 로 갈아끼운다
  (본문·발행 파일은 `/images/…` 그대로다. `MarkdownContent` 는 손대지 않는다 — 발행 글 렌더는 이 규칙을 모른다).
- **매핑 조회는 원본 키와 `decodeURI` 한 값 둘 다 본다.** 마크다운 렌더러가 URL 을 percent-encoding 해서
  `/images/스크린샷….png` 가 HTML 에서는 `%EC%8A…` 로 나온다 — 한글 파일명이 전부 여기서 어긋난다.

### 첨부 UI (components/use-editor-images.ts)

드롭·붙여넣기가 **같은 `uploadImages(files, index)`** 를 부르도록 훅으로 뺐다(React 의존이라 `lib/` 이 아니다).
`components/post-editor.tsx` 는 이벤트와 좌표만 넘기고 업로드 흐름을 알지 못한다.

- **자리표시자는 삽입·치환이 같은 함수(`uploadingMarkdown`)를 보게 한다.** 성공하면 `imageMarkdown` 으로,
  실패하면 빈 문자열로 `replaceFirst` 한다. 없으면 원본을 그대로 두는 게 규칙이다 —
  업로드 도중 사용자가 지운 자리표시자를 본문 끝에 되살리면 안 된다.
- **본문 갱신은 값이 아니라 함수형 갱신만 받는다**(`setContent((previous) => …)`). 업로드 중에도 타이핑이 계속되므로
  드롭 시점의 본문을 캡처해 쓰면 그사이 입력이 날아간다.
- **업로드는 순차적으로** 한다. 같은 브랜치에 동시 커밋하면 충돌이 나고, 이름이 같은 파일이 여러 장이면
  자리표시자 문자열도 같아져 '첫 번째 항목 치환' 순서가 어긋난다.
- 토큰이 없으면 **자리표시자도 넣지 않는다**(치환할 업로드가 없다). 허용 외 형식도 삽입 없이 안내만.
- 드롭 위치는 `caretIndexFromPoint`(표준 `caretPositionFromPoint` → WebKit `caretRangeFromPoint` → 현재 커서),
  붙여넣기는 `selectionStart`. **좌표가 뷰포트 밖이면 두 API 가 `null` 을 주므로** 폴백이 필수다
  (headless 검증에서도 그대로 재현된다).
- **붙여넣기의 `preventDefault()` 는 클립보드에 이미지가 있을 때만** 한다. 그래서 `clipboardImages()` 가
  먼저 이미지를 걸러내고 **호출부는 결과가 비었는지로 판단**한다 — 텍스트·허용 외 파일은 기본 동작에 맡긴다
  (허용 외 형식 안내는 드롭에만 있다. 붙여넣기에서 안내하려면 막지 않고 알려야 한다).
- **클립보드 이미지의 이름은 `pastedImageName` 으로 갈아끼운다**(`image.png`·무명 → `pasted-{타임스탬프}`).
  `File.name` 은 읽기 전용이라 `new File([file], name, { type })` 으로 새로 만든다(Blob 참조라 복사가 아니다).
- `onDragOver` 에서 `preventDefault()` 를 하지 않으면 브라우저가 파일을 열어버리고 `drop` 이벤트 자체가 오지 않는다.
  파일이 아닌 드래그(`dataTransfer.types` 에 `'Files'` 없음)는 기본 동작에 맡길 것.
- **프리뷰용 objectURL 매핑(`previewSources`)도 이 훅이 들고 있다.** 업로드가 성공한 파일만
  `{공개 URL → objectURL}` 로 쌓고 **언마운트 때 전부 `revokeObjectURL`** 한다(목록은 state 가 아니라 ref —
  cleanup 은 마운트 때 건 effect 라 최신 값을 봐야 한다). `post-editor.tsx` 는 이걸 `MarkdownPreview` 에
  `srcOverrides` 로 넘기기만 한다.

## 댓글 (Giscus)

포스트 상세 하단의 `components/comments.tsx` 가 `<script src="giscus.app/client.js">` 를 DOM 에 직접 넣는다
(giscus 는 data-* 속성으로만 설정을 받아서 React 노드로 표현할 수 없다).
설정값·속성·메시지는 전부 **`lib/giscus.ts` 단일 출처**다(`GISCUS_CONFIG` / `giscusAttributes` / `giscusThemeMessage` /
`isGiscusConfigured`). 컴포넌트는 giscus 의 옵션 이름을 몰라야 한다.

- **`categoryId` 가 비면 스크립트를 넣지 않고 안내문을 그린다.** id 없이 위젯을 띄우면 giscus 가 에러 iframe 만 그린다.
  Discussions 활성화 + giscus 앱 설치 절차는 README 에 있다(코드로 자동화 불가).
- **테마 동기화는 토글 컴포넌트와 연결하지 말고 `MutationObserver` 로 `<html data-theme>` 을 관찰한다.**
  테마의 단일 출처가 DOM 속성이므로, 테마를 바꾸는 주체가 늘어도 이 코드는 그대로다.
  `postMessage` 의 targetOrigin 은 `GISCUS_ORIGIN` 으로 고정할 것(`'*'` 금지).
- **`usePathname()` 을 effect 의존성에 둔다.** 매핑이 `pathname` 이라 클라이언트 내비게이션으로 다른 글에 가면
  위젯을 다시 만들어야 한다. cleanup 에서 `container.replaceChildren()` 로 이전 iframe 을 지운다.

## 조회수·좋아요 (Supabase)

서버가 없으므로 브라우저가 Supabase REST/RPC 를 직접 호출한다. 설정·요청 규칙은 **`lib/supabase.ts` 단일 출처**
(`SUPABASE_CONFIG` / `isSupabaseConfigured` / `requestStats` / `incrementView` / `toggleLike` / `formatCount`).

- **이 모듈의 함수는 throw 하지 않는다.** 미설정·네트워크·권한 오류는 전부 `null` 이고 UI 는 카운트만 숨긴다.
  단 **'실패(null)' 와 '아직 기록 없음(0)' 은 구분**해야 한다 — 실패를 0 으로 보여주면 오프라인에서 조회수가 0 으로 보인다.
- 목록 카드가 각자 `requestStats(slug)` 를 불러도 요청은 1건이다(`queueMicrotask` 로 같은 커밋의 slug 를 모아 `in.(...)`).
  카드마다 개별 요청을 넣지 말 것.
- **쓰기는 RLS 로 막고 증감은 `security definer` RPC 두 개(`increment_view`/`toggle_like`)로만** 한다.
  테이블·정책·함수 SQL 은 README 의 '조회수·좋아요 (Supabase)' 절이 단일 출처다(코드에서 자동화 불가한 수동 1회 설정).
- 좋아요의 브라우저당 1회 제한은 로그인이 없어 **localStorage 로만** 만든다 — 키·읽기·쓰기는 `lib/post-likes.ts`.
  **서버 카운트가 실제로 바뀐 뒤에만** 기록한다(실패 시 상태를 되돌릴 필요가 없다).
- 상세의 조회수 +1 은 `components/post-stats-bar.tsx` 가 마운트될 때다. 모듈 스코프 `Set` 으로 이미 센 slug 를 기억해
  StrictMode 의 이중 effect·클라이언트 내비게이션 왕복으로 중복 집계되지 않게 한다.
- 목록 카드의 조회수는 `components/post-views.tsx`. `post-card.tsx` 는 태그/시리즈 뷰에서 클라이언트 렌더되므로
  여기에 서버 전용 모듈을 끌어들이면 안 된다는 제약이 그대로 적용된다.

## 콘텐츠

글/포트폴리오는 `content/posts/*.md`, `content/portfolio/*.md` 마크다운 파일이고
**파일명이 곧 slug** 다. frontmatter 스키마는 README 참고. 파서를 추가할 때
frontmatter 필드명은 에디터(`/write`)의 발행 로직과 정확히 일치해야 한다 —
한쪽만 바꾸면 발행된 글이 목록에서 사라진다.

포스트 로딩은 `lib/posts.ts` 가 단일 진입점이다
(`getAllPostMeta` / `getAllPostSlugs` / `getPostBySlug` / `getSeriesNavigation` / `getAllSeries` / `getAllTags` / `formatPostDate`).
`node:fs` 를 쓰므로 **서버 전용** — 클라이언트 컴포넌트에서 임포트하면 빌드가 깨진다. 필요한 값은 props 로 내려줄 것.
목록 정렬은 date 내림차순이지만 **시리즈 안에서는 `seriesOrder` 오름차순**이다
(`lib/series.ts` 의 `bySeriesOrder`/`postsInSeries` 가 단일 출처 — `getSeriesNavigation` 과 시리즈 뷰가 같은 걸 쓴다).
`getAllSeries()` 는 시리즈별 `{ series, count, updatedAt }` 을 최근 업데이트순으로 준다.

클라이언트에서도 필요한 타입·표기 함수는 fs 의존이 없는 모듈에 두고 `lib/posts.ts` 가 재수출한다:
`lib/post-meta.ts`(`PostMeta` / `formatPostDate`),
`lib/tags.ts`(`TagCount` / `TAGS_PATH` / `TAG_QUERY_PARAM` / `tagHref` + 태그 조작 규칙 `normalizeTag`·`isSameTag`·`addTag`·`removeTag`·`suggestTags`),
`lib/series.ts`(`SeriesSummary` / `SERIES_PATH` / `SERIES_QUERY_PARAM` / `seriesHref` / `bySeriesOrder` / `postsInSeries`).
**클라이언트에서 렌더될 수 있는 컴포넌트는 `@/lib/posts` 가 아니라 이 모듈들에서 임포트할 것** —
`components/post-card.tsx` 가 그 예다(태그 필터 뷰가 클라이언트에서 이 카드를 그린다).
서버 코드는 지금처럼 `@/lib/posts` 하나만 보면 된다.

태그 칩은 두 종류다: `components/tag-chips.tsx`(개수 없는 단순 칩, 목록 카드·상세 공유)와
`components/tag-cloud.tsx`(사용 횟수 배지 + 선택 강조, 태그 뷰 전용).
칩이 링크이므로 **카드 전체를 감싸는 `<Link>` 안에 넣으면 안 된다**(링크 중첩).

frontmatter 는 신뢰하지 말고 로더에서 정규화한다: 타입 가드로 문자열/배열/숫자를 걸러내고,
빈 `series` 는 `null` 로, `gray-matter` 가 `Date` 로 파싱해버린 `date` 는 `YYYY-MM-DD` 문자열로 되돌린다.
날짜 표기(`formatPostDate`)는 `toLocaleDateString` 대신 문자열 파싱으로 만든다 —
빌드 머신과 브라우저의 타임존/로케일이 달라 hydration mismatch 가 나기 때문.

## 포트폴리오

포트폴리오 로딩은 `lib/portfolio.ts` 가 단일 진입점이다
(`getAllPortfolioMeta` / `getAllPortfolioSlugs` / `getPortfolioBySlug`). `lib/posts.ts` 와 같은 모양이고
`node:fs` 를 쓰므로 **서버 전용**이다. 포트폴리오 화면에는 클라이언트 필터가 없어 타입 분리 모듈을 두지 않았다 —
클라이언트에서 렌더할 일이 생기면 그때 `lib/portfolio-meta.ts` 로 쪼개고 재수출을 남길 것(`lib/post-meta.ts` 패턴).

- 로더가 frontmatter 를 정규화한다: 빈 `thumbnail` 은 `null`,
  `links` 객체는 **UI 가 키 이름을 모르게** `{ key, label, url }` 배열로 편다(`LINK_LABELS` 가 표시 이름 단일 출처).
- 목록 정렬은 `period` **내림차순**이다. `period` 가 `2026.07 ~ 진행 중` 처럼 **시작 시점(YYYY.MM)으로 시작**한다는
  전제 위에서 문자열 비교만 한다 — 표기를 바꾸려면 `byRecentPeriod` 도 같이 봐야 한다.
- 기술 스택 칩은 `components/tech-chips.tsx`. 태그 칩과 달리 **링크가 아니라** 카드 `<Link>` 안에 둬도 된다.
- 썸네일은 `next/image` 가 아니라 `<img>` 다. `images.unoptimized: true` 라 최적화 로더가 이미 꺼져 있어
  얻는 게 없고 클라이언트 JS 만 ~8kB 늘어난다(`/portfolio` First Load 111kB → 106kB).
  비율은 CSS `aspect-ratio` 가 잡는다. `@next/next/no-img-element` 는 그래서 그 줄에서만 끈다.
- 썸네일이 없으면 제목 첫 글자 플레이스홀더를 그린다(`.portfolio-card__placeholder`).
- 상세(`app/portfolio/[slug]/page.tsx`)의 외부 링크 버튼은 `components/portfolio-links.tsx` 다.
  **표시 이름을 여기서 정하지 말 것** — 로더의 `LINK_LABELS` 가 단일 출처라 새 링크 종류는 거기에 추가한다.
  외부 도메인이라 `next/link` 가 아니라 `<a target="_blank" rel="noopener noreferrer">` 다.
- 상세 헤더는 `.post-header` 가 아니라 `.portfolio-header`(flex + gap)다. 칩·링크 줄이 더 있어서
  `.page-title` 의 아래 여백을 `.portfolio-header .page-title` 에서 0 으로 지운다.
- 목록·상세 모두 제목 줄이 `.page-header`(제목 + `<PrintButton />`)다. 상세는 그 줄만 `.page-header` 로 묶고
  기간·요약·칩·링크는 `.portfolio-header` 의 세로 흐름 그대로 둔다 — `gap` 과 이중 여백이 되지 않도록
  `.portfolio-header .page-header` 의 아래 여백도 **컨테이너 스코프에서** 지운다(`.page-title` 과 같은 규칙).

## 이력서

이력(경력·학력·자격증·수상·활동·어학·병역)의 단일 출처는 **`content/resume.md` 의 frontmatter 하나**다
(포트폴리오는 프로젝트 상세 전용으로 남는다 — 두 데이터 소스를 섞지 말 것).
로딩은 `lib/resume.ts` 의 `getResume()` 단일 진입점이고 `lib/posts.ts`/`lib/portfolio.ts` 와 같은 모양,
`node:fs` 를 쓰므로 **서버 전용**이다.

- **frontmatter 값에는 전부 따옴표를 씌운다.** `date: 2024.05` 는 YAML 이 숫자로, `2024-05-01` 은 `Date` 로
  파싱해 로더의 문자열 타입 가드에서 걸러진다 — 항목이 조용히 통째로 사라진다.
- **필수 필드(스키마에서 `?` 가 없는 것)가 비면 그 항목을 버린다.** 선택 필드는 `null`,
  배열이 아닌 섹션은 빈 배열이다. 빈 섹션도 `[]` 로 남기고 **"안 그린다" 판단은 화면이 한다**.
- 섹션의 **표시 이름·순서는 `SECTION_LABELS`/`SECTION_ORDER` 가 단일 출처**다(`lib/portfolio.ts` 의
  `LINK_LABELS` 패턴). 화면에서 다시 정렬하거나 라벨 문자열을 직접 갖지 말 것.
- 섹션마다 필드 이름이 다르지만(`company`/`school`/`name`/`status` …) UI 는 그걸 몰라야 한다 —
  **`resumeSections(resume)` 가 `{ 기간 | 제목 · 부제 | 설명 }` 3단으로 접어서** `SECTION_ORDER` 순서로 준다.
  섹션을 추가하면 타입·라벨·이 매핑 세 곳을 같이 고친다.
- `content/resume.md` 가 없어도 빌드가 깨지지 않는다(ENOENT 만 빈 `Resume` 로 흡수하고
  YAML 파싱 실패 등 다른 오류는 그대로 던진다 — 데이터가 조용히 사라지는 게 더 나쁘다).

화면은 `app/resume/page.tsx`(서버 컴포넌트, 클라이언트 훅 없음) + `components/resume-section.tsx` 둘뿐이다.
페이지가 하는 일은 **빈 섹션(`entries.length === 0`)을 걸러내는 것 하나**이고 — 그래야 제목만 남은 섹션이 안 생긴다 —
전부 비면 `.empty-state` 를 그린다. 정렬·라벨은 로더가 준 것을 그대로 쓴다.

- `resume-section.tsx` 는 **`import type` 으로만 `@/lib/resume` 를 본다.** 서버 전용 모듈이 런타임 의존으로
  딸려오지 않아 `/resume` First Load 가 공용 번들(103kB) 그대로다. **섹션별로 다른 마크업을 만들지 말 것** —
  섹션이 늘어도 이 컴포넌트는 그대로여야 한다(필드 이름은 `resumeSections()` 가 이미 접었다).
- 제목·부제 사이의 `·` 는 **CSS `::before` 로 넣는다**(`.resume-entry__subtitle`). 장식 문자를 JSX 텍스트로 두면
  본문에 섞여 나가고, 인접 표현식 사이에 React 가 `<!-- -->` 를 넣어 `out/` grep 도 어긋난다.
- `.resume-entry` 는 `기간 | 본문` 2열 그리드인데 **본문에 `grid-column: 2` 를 박아둔다** — 기간이 없는 항목
  (기간 미기재 병역 등)이 1열로 흘러들어 줄이 어긋나는 걸 막는다. 1단으로 펴는 `≤560px` media query 에서는
  `grid-column: auto` 로 **되돌려야 한다**(1열 그리드에 `2` 가 남으면 암묵 열이 생긴다).
- 제목 줄은 `.page-header`(제목 + `<PrintButton />`)다. 페이지는 인쇄물의 모양을 모른다 — 아래 '인쇄 / PDF 저장' 참고.
- **기간 열 폭(`--resume-period-width: 148px`)은 A4 세로 폭의 예산 안에 있어야 한다.** A4 210mm 에서
  1in 여백을 잡으면 본문 폭이 ~624px 라 `148px + gap 24px` 를 빼고도 본문 열이 남는다. 이 값을 키울 때는
  좁은 용지에서 좌우가 잘리지 않는지 같이 볼 것.

## 인쇄 / PDF 저장

PDF 는 라이브러리 없이 **인쇄용 CSS + `window.print()`** 로 만든다(파일명·용지·여백은 브라우저 인쇄 대화상자 소관).
버튼은 `components/print-button.tsx`(`'use client'`, 하는 일은 `window.print()` 호출 하나)이고
**인쇄물의 모양은 전부 `app/globals.css` 의 `@media print` 블록 하나가 정한다**.

- **인쇄 블록에서 `--color-*` 토큰을 라이트 값으로 다시 정의한다.** `:root` 에 다크 값이 있고 라이트는
  `[data-theme='light']` 에만 있으므로, 재정의를 빼면 **다크 테마 상태에서 다크 배경 그대로 인쇄된다**.
  셀렉터(`:root, [data-theme='dark'], [data-theme='light']`)는 특이도가 같아 **파일 끝이라는 순서로** 이긴다 —
  블록을 파일 중간으로 옮기지 말 것. 배경은 `print-color-adjust: exact` 로 강제하지 않는다(잉크·가독성).
- **인쇄에서 빼고 싶은 요소에는 새 규칙 대신 `.print-hide` 를 붙인다.** PDF 버튼 자신이 그렇게 사라진다.
  고정 숨김 목록은 헤더·**푸터**·테마 토글·댓글(`.comments`)·조회수 바(`.post-stats`)·블로그 사이드바 —
  사이트 껍데기는 전부 뺀다(이력서 PDF 마지막 줄에 `© hyeonZIP` 이 남지 않아야 한다).
- **버튼은 `.page-header`(제목 줄) 안에 제목과 나란히 놓는다.** `.page-header` 는 `제목 | 동작 버튼` 을 한 줄로
  묶는 재사용 클래스이고, `.portfolio-header` 처럼 `.page-title` 의 아래 여백을 **컨테이너 스코프에서만** 지운다.
  버튼이 인쇄에서 빠져도 제목만 남은 같은 줄이라 여백이 흔들리지 않는다.
- **페이지 쪽에는 인쇄 관련 코드가 `<PrintButton />` 한 줄뿐이어야 한다** — 인쇄물의 모양을 페이지가 알면
  `@media print` 단일 출처가 깨진다. 새 화면에 PDF 저장을 붙일 때 그 화면 전용 인쇄 규칙을 만들지 말 것.
- 본문 폭 제한(`.site-main`)과 음수 `margin-inline` 패턴(`.blog-layout`/`.editor-layout`)은 인쇄에서 **해제**해 용지 폭을 다 쓴다.
  **음수 margin 화면을 새로 만들면 이 목록에 추가할 것** — 안 하면 인쇄물이 한쪽으로 밀린다.
- **모든 규칙은 `@media print` 안에만 둔다.** 한 줄이라도 밖으로 새면 화면이 같이 바뀐다(변이 H 가 이걸 잡는다).
- **종이에서 누를 수 없는 링크는 주소를 글자로 덧붙인다** — `.portfolio-link::after { content: ' ' attr(href) }`.
  위쪽 전역 규칙(`a::after { content: none }`)은 **클래스 셀렉터라 특이도로 이긴다**. 표시 이름은 로더가
  이미 그려둔 텍스트(`LINK_LABELS`)를 쓰고 CSS 가 라벨을 만들지 않는다. 긴 URL 은 `word-break: break-all` +
  알약 스타일 해제(`display: block`, `white-space: normal`)로 용지 밖을 넘지 않게 한다.
  **URL 덧붙이기는 기본이 아니라 예외다** — 이력서·본문 링크는 그대로 두고 외부 링크 버튼에만 적용한다.
- **화면에서 가로 스크롤로 도망치는 요소는 종이에서 잘린다.** 코드블럭(`.codeblock pre`)은 인쇄에서
  `overflow-x: visible` + `white-space: pre-wrap` 으로 줄바꿈시킨다. `overflow: auto` 를 쓰는 UI 를 새로 만들면
  인쇄 규칙도 같이 생각할 것(표 `.markdown table` 은 아직 남아 있다).
- **카드 그리드는 1열로 펴고 이미지 칸의 높이를 묶는다.** `.portfolio-grid` 가 용지 폭 1열이 되면
  16/9 썸네일이 ~440px 라 카드 한 장이 한 페이지를 먹는다 — `.portfolio-card__thumb { aspect-ratio: auto; height: 140px }`
  로 높이만 제한한다(잘라내기는 `object-fit: cover` 가 이미 한다).
- 검증은 CDP `Emulation.setEmulatedMedia {media:'print'}` + `getComputedStyle` 이다. 실제 인쇄 대화상자가 필요 없고
  **`screen` 으로 되돌려 화면 렌더가 그대로인지까지 한 번에** 본다. 이 override 는 세션이 끊겨도 남으므로
  하네스 시작에서 `media: ''` 로 먼저 지울 것.

## 글쓰기 스킬 (.claude/skills/)

러프한 메모를 **블로그 본문 마크다운 초안**으로 바꾸는 Claude Code 프로젝트 스킬을 저장소에 커밋해 둔다
(`.claude/skills/<이름>/SKILL.md`, frontmatter 는 `name`(= 디렉토리명) + `description`).
`retro`(회고) 가 레퍼런스이고 `troubleshoot`·`daily` 도 **같은 출력 계약**을 따른다.

- **출력 계약은 세 스킬이 동일하다**: 본문 마크다운만 — frontmatter 없음, H1 없음(`##` 부터),
  파일 저장·발행 없음(결과를 대화에 출력하면 사용자가 `/write` 에 붙여넣는다).
  새 스킬을 추가하면 이 계약 문단을 그대로 복사할 것 — 스킬 파일은 서로를 참조하지 않고 **자기완결**이어야 한다.
- **창작 금지가 공통 규칙**이고, 빈 맥락은 지어내지 말고 `<!-- TODO: 질문 -->` 으로 남긴다.
  렌더러가 HTML 주석을 **버리기** 때문에(위 '마크다운 렌더링' 절) 독자에게는 안 보이고 에디터 원문에만 남는다.
  같은 이유로 스킬 출력은 **순수 마크다운 문법만** 써야 한다 — raw HTML 은 안의 글자까지 사라진다.
- 편집 수위가 스킬마다 다르다: `daily`(소제목 + 문단 정돈만) < `retro`(+ 마무리 절 제안) <
  `troubleshoot`(+ 고정 7절 양식). 새 스킬은 이 축의 어디인지 SKILL.md 에 적을 것.
  **수위가 낮은 스킬은 "안 하는 일" 을 명시적으로 적어야 한다** — `daily` 가 `retro` 의 마무리 절 제안과
  `troubleshoot` 의 양식 배치를 **하지 않는다**고 못 박지 않으면, 상위 스킬의 습관(끝에 소감 한 줄 붙이기)이
  그대로 새어 들어온다. 수위 표만으로는 부족하다.
- **양식이 고정된 스킬(`troubleshoot`)은 병합 규칙을 같이 적는다.** 7절(기존 → 계기 → 대안 → 트레이드오프 →
  선택 → 결과 → 인사이트)은 뼈대지 검사표가 아니라서, 대안이 하나뿐이면 3·4절을 합치는 식의 조정을
  허용해야 한다(안 적으면 한 줄짜리 빈 절이 양산된다). 대신 **절을 통째로 지우는 것은 막고** TODO 로 물리게 한다.
- **스킬은 코드가 아니라 문서라 typecheck/lint/build 가 잡아주지 않는다.** 수용 기준의 "샘플 입력으로 확인" 은
  `/tmp` 하네스로 기계 검증할 수 있다: 출력에서 frontmatter/H1 부재·`##` 시작·raw HTML 부재를 단언하고,
  `renderMarkdown()` 에 통과시켜 TODO 가 안 보이는지 보고, 영문·숫자 토큰이 전부 입력에 있는지로 창작 여부를 잡는다.
  **고정 양식 스킬은 소제목이 사용자 표현이 아니므로**(양식이 준 라벨) 창작 검사에서 소제목을 빼고 본문만 볼 것 —
  대신 소제목은 '선언된 절 역할을 순서대로 덮는가' 로 따로 단언한다(병합된 소제목은 역할 2개를 덮는다).
- **'내용 증식' 은 문장 수가 아니라 공백·문장부호를 뺀 본문 글자 수로 잰다.** 구어체 메모는 마침표가 거의 없어
  문장 수로 비교하면 입력이 과소 집계되고, 문장 쪼개기·마침표 붙이기는 어차피 스킬이 허용하는 편집이다.
  글자 수는 띄어쓰기 교정·문장 분리에 흔들리지 않으면서 문장을 하나 지어내면 바로 늘어난다
  (`daily` 검증은 304 = 304 로 정확히 맞았고, 감상 한 문장을 넣자 1.043 으로 걸렸다).
- **하네스는 통과시키고 끝내지 말고 일부러 규칙을 어긴 변이본으로 되돌려 볼 것.** 마무리 절 창작·감상 한 문장
  추가·격식체 세탁·raw HTML·절 순서 뒤집기를 각각 넣어 실패하는지 보면, 통과가 "검사가 허술해서" 인지
  아닌지가 갈린다(`daily` 는 5종 변이가 각각 8/4/3/2/1건을 띄웠다).

## npm audit

eslint/postcss 툴체인의 dev-only transitive 취약점이 보고된다.
`npm audit fix --force` 는 `@eslint/eslintrc` 를 0.x 로 다운그레이드해 lint 설정을 깨뜨리므로 돌리지 말 것.
