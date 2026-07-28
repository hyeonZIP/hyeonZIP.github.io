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

## 콘텐츠

글/포트폴리오는 `content/posts/*.md`, `content/portfolio/*.md` 마크다운 파일이고
**파일명이 곧 slug** 다. frontmatter 스키마는 README 참고. 파서를 추가할 때
frontmatter 필드명은 에디터(`/write`)의 발행 로직과 정확히 일치해야 한다 —
한쪽만 바꾸면 발행된 글이 목록에서 사라진다.

## npm audit

eslint/postcss 툴체인의 dev-only transitive 취약점이 보고된다.
`npm audit fix --force` 는 `@eslint/eslintrc` 를 0.x 로 다운그레이드해 lint 설정을 깨뜨리므로 돌리지 말 것.
