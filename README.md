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

## 브라우저에서 글쓰기 (`/write`)

`/write` 는 분할 화면 마크다운 에디터다. 작성 중인 내용은 이 브라우저의 localStorage 에 자동 저장되고,
**발행** 버튼을 누르면 GitHub Contents API 로 `content/posts/{slug}.md` 를 `main` 브랜치에 커밋한다
(= 배포 워크플로우가 자동으로 돈다). static export 라 서버가 없으므로 브라우저가 GitHub 을 직접 호출한다.

### 토큰(PAT) 발급

1. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
2. **Repository access** = Only select repositories → `hyeonZIP.github.io`
3. **Permissions → Repository permissions → Contents = Read and write** (다른 권한은 필요 없다)
4. 발급된 토큰을 `/write` 의 **GitHub 토큰 (PAT)** 칸에 붙여넣으면 이 브라우저에 저장돼 다시 입력할 필요가 없다

토큰은 이 브라우저의 localStorage(`hyeonzip-github-token`)에만 저장된다 —
공용 PC 에서는 쓰지 말고, 다 썼으면 안내문의 **토큰 지우기** 를 누를 것. 유출됐다면 GitHub 에서 즉시 revoke 한다.

### 발행 규칙

- 파일 경로는 `content/posts/{slug}.md`, slug 는 제목에서 자동 생성된다(공백·기호 → 하이픈, 한글 유지). slug 칸에서 직접 고칠 수 있고 비우면 다시 자동 생성된다
- frontmatter 는 `title` / `date`(발행 시점의 오늘) / `description` / `tags` / `series?` / `seriesOrder?` 로 생성된다
- 같은 slug 파일이 이미 있으면 덮어쓸지 확인한 뒤 기존 파일의 sha 로 수정 커밋을 만든다(= 기존 글 수정)

## 배포

`main` 브랜치에 push 하면 `.github/workflows/deploy.yml` 이 typecheck → lint → build 후
`out/` 을 GitHub Pages 로 배포한다.

### 최초 1회 저장소 설정

1. GitHub 저장소 → **Settings → Pages**
2. **Source** 를 **GitHub Actions** 로 변경 (기본값인 "Deploy from a branch" 로 두면 워크플로우가 실패한다)

user site(`hyeonZIP.github.io`)이므로 `basePath` / `assetPrefix` 설정은 필요 없다.
Next.js 산출물의 `_next/` 디렉토리가 Jekyll 에 의해 무시되지 않도록 `public/.nojekyll` 을 둔다.
