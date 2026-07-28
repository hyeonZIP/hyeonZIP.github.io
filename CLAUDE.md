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

## 콘텐츠

글/포트폴리오는 `content/posts/*.md`, `content/portfolio/*.md` 마크다운 파일이고
**파일명이 곧 slug** 다. frontmatter 스키마는 README 참고. 파서를 추가할 때
frontmatter 필드명은 에디터(`/write`)의 발행 로직과 정확히 일치해야 한다 —
한쪽만 바꾸면 발행된 글이 목록에서 사라진다.

## npm audit

eslint/postcss 툴체인의 dev-only transitive 취약점이 보고된다.
`npm audit fix --force` 는 `@eslint/eslintrc` 를 0.x 로 다운그레이드해 lint 설정을 깨뜨리므로 돌리지 말 것.
