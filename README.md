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

포트폴리오의 `thumbnail` 은 `public/` 기준 경로다 (`public/portfolio/foo.svg` → `thumbnail: '/portfolio/foo.svg'`).
비워 두면 카드에 제목 첫 글자 플레이스홀더가 그려진다. `links` 는 `github` / `demo` / `site` / `blog` 키를
알아보고, 그 밖의 키는 키 이름이 그대로 버튼 라벨이 된다. 목록은 `period` 내림차순이라
`period` 를 `2026.07 ~ 진행 중` 처럼 **시작 연월로 시작**하게 써야 최신 프로젝트가 앞에 온다.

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

## 댓글 (Giscus)

포스트 상세 하단의 댓글은 [giscus](https://giscus.app) — 이 저장소의 **GitHub Discussions** 에 저장된다.
설정값은 `lib/giscus.ts` 의 `GISCUS_CONFIG` 한 곳에만 있고, 글 ↔ 토론은 **경로(`pathname`)** 로 묶는다
(`/posts/hello-world/` → 같은 제목의 토론). 사이트 테마를 바꾸면 위젯 테마도 따라 바뀐다.

`categoryId` 가 비어 있으면 위젯 대신 안내문이 표시된다 — 아래 절차를 끝내야 댓글창이 뜬다.

1. 저장소 → **Settings → General → Features → Discussions** 체크
2. 저장소 → **Discussions** 탭 → 카테고리 확인. 기본 **Announcements**(형식이 *Announcement*) 를 그대로 쓴다.
   방문자가 임의로 토론을 못 만드는 형식이어야 giscus 가 글마다 하나씩만 만든다
3. [github.com/apps/giscus](https://github.com/apps/giscus) 설치 → **Only select repositories** → `hyeonZIP.github.io`
4. [giscus.app](https://giscus.app) 에서 저장소 `hyeonZIP/hyeonZIP.github.io` 입력 →
   매핑은 **경로(pathname)**, 카테고리는 **Announcements** 선택 → 아래 생성된 스크립트에서
   `data-repo-id` / `data-category-id` 값을 복사
5. `lib/giscus.ts` 의 `repoId` / `categoryId` 에 붙여넣고 커밋 (repoId 는 이미 채워져 있다)

값은 공개 식별자라 저장소에 그대로 커밋해도 된다(비밀이 아니다).

## 조회수·좋아요 (Supabase)

포스트 상세의 조회수/좋아요와 목록 카드의 조회수는 [Supabase](https://supabase.com) 에 저장된다.
서버가 없으므로 브라우저가 REST/RPC 를 직접 호출한다 — 그래서 **테이블 쓰기는 RLS 로 막고
증감은 `security definer` RPC 두 개로만** 한다(anon key 로는 임의의 값을 쓸 수 없다).

설정값은 `lib/supabase.ts` 의 `SUPABASE_CONFIG` 한 곳에만 있다. **비어 있으면 요청을 아예 보내지 않고
카운트 UI 만 숨긴다** — 나머지 기능은 그대로 동작하므로 설정 없이 배포해도 화면이 깨지지 않는다.

### 설정 절차

1. [supabase.com](https://supabase.com) 에서 프로젝트 생성
2. **SQL Editor** 에서 아래 SQL 실행
3. **Project Settings → API** 의 **Project URL** 과 **anon public** 키를
   `lib/supabase.ts` 의 `SUPABASE_CONFIG` 에 붙여넣고 커밋
   (anon key 는 브라우저에 노출되는 공개 값이다. 위 RLS 가 켜져 있어야 안전하다)

```sql
-- 글 하나당 한 줄. slug 는 content/posts/{slug}.md 의 파일명이다.
create table if not exists public.post_stats (
  slug text primary key,
  views integer not null default 0,
  likes integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.post_stats enable row level security;

-- 읽기만 허용한다. insert/update/delete 정책이 없으므로 anon 키로는 쓸 수 없다.
drop policy if exists "post_stats read" on public.post_stats;
create policy "post_stats read" on public.post_stats for select using (true);

-- 조회수 +1. 행이 없으면 만든다.
create or replace function public.increment_view(post_slug text)
returns public.post_stats
language plpgsql
security definer          -- RLS 를 우회하는 유일한 경로
set search_path = public
as $$
declare result public.post_stats;
begin
  insert into public.post_stats as s (slug, views) values (post_slug, 1)
  on conflict (slug) do update set views = s.views + 1, updated_at = now()
  returning * into result;
  return result;
end;
$$;

-- 좋아요 추가(liked = true) / 취소(liked = false). 음수로는 내려가지 않는다.
create or replace function public.toggle_like(post_slug text, liked boolean)
returns public.post_stats
language plpgsql
security definer
set search_path = public
as $$
declare result public.post_stats;
begin
  insert into public.post_stats as s (slug, likes) values (post_slug, case when liked then 1 else 0 end)
  on conflict (slug) do update
    set likes = greatest(0, s.likes + case when liked then 1 else -1 end),
        updated_at = now()
  returning * into result;
  return result;
end;
$$;

-- 읽기 권한과 RPC 실행 권한만 준다(Supabase 기본 권한에 의존하지 않도록 명시).
grant select on public.post_stats to anon, authenticated;
grant execute on function public.increment_view(text) to anon, authenticated;
grant execute on function public.toggle_like(text, boolean) to anon, authenticated;
```

로그인이 없으므로 **좋아요의 브라우저당 1회 제한은 localStorage**(`hyeonzip-likes`) 로만 만든다.
브라우저를 바꾸거나 저장소를 비우면 다시 누를 수 있다 — 정확한 집계가 아니라 가벼운 반응 지표다.

## 배포

`main` 브랜치에 push 하면 `.github/workflows/deploy.yml` 이 typecheck → lint → build 후
`out/` 을 GitHub Pages 로 배포한다.

### 최초 1회 저장소 설정

1. GitHub 저장소 → **Settings → Pages**
2. **Source** 를 **GitHub Actions** 로 변경 (기본값인 "Deploy from a branch" 로 두면 워크플로우가 실패한다)

user site(`hyeonZIP.github.io`)이므로 `basePath` / `assetPrefix` 설정은 필요 없다.
Next.js 산출물의 `_next/` 디렉토리가 Jekyll 에 의해 무시되지 않도록 `public/.nojekyll` 을 둔다.
