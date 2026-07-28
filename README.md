# hyeonZIP.github.io

개인 블로그 + 포트폴리오. Next.js(App Router) static export 를 GitHub Pages 에 배포한다.

## 로컬 개발

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm run build      # 정적 빌드 → out/
```

## 콘텐츠

글과 포트폴리오는 마크다운 파일이다.

| 경로 | 용도 | frontmatter |
| --- | --- | --- |
| `content/posts/{slug}.md` | 블로그 글 | `title`, `date`, `description`, `tags[]`, `series?`, `seriesOrder?` |
| `content/portfolio/{slug}.md` | 포트폴리오 항목 | `title`, `summary`, `techStack[]`, `period`, `thumbnail?`, `links?` |

파일명이 곧 URL slug 다 (`content/posts/hello-world.md` → `/posts/hello-world/`).

## 배포

`main` 브랜치에 push 하면 `.github/workflows/deploy.yml` 이 typecheck → lint → build 후
`out/` 을 GitHub Pages 로 배포한다.

### 최초 1회 저장소 설정

1. GitHub 저장소 → **Settings → Pages**
2. **Source** 를 **GitHub Actions** 로 변경 (기본값인 "Deploy from a branch" 로 두면 워크플로우가 실패한다)

user site(`hyeonZIP.github.io`)이므로 `basePath` / `assetPrefix` 설정은 필요 없다.
Next.js 산출물의 `_next/` 디렉토리가 Jekyll 에 의해 무시되지 않도록 `public/.nojekyll` 을 둔다.
