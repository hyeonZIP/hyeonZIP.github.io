---
title: 'static export 로 블로그를 만들 때 포기해야 하는 것들'
date: '2026-07-30'
description: 'output: export 를 켜는 순간 못 쓰게 되는 Next.js 기능과, 그 자리를 무엇으로 대신했는지 정리했습니다.'
tags: ['Next.js', 'GitHub Pages']
series: '블로그 만들기'
seriesOrder: 2
---

## 못 쓰게 되는 것들

`next.config.mjs` 에 `output: 'export'` 를 넣으면 서버가 사라집니다. 그래서 서버가 있어야 도는 기능은 전부 빌드가 깨집니다.

- Route Handlers (`app/api/**`), Server Actions, 미들웨어
- `generateStaticParams` 없는 동적 라우트
- `revalidate`, `dynamic = 'force-dynamic'` 같은 런타임 렌더링 옵션

## 대신 무엇을 쓰나

서버가 하던 일은 **브라우저에서 외부 API 를 직접 부르는 것**으로 옮겼습니다.

| 필요한 기능 | 서버가 있었다면 | 지금 |
| --- | --- | --- |
| 글 발행 | Route Handler | GitHub Contents API |
| 조회수·좋아요 | DB 쿼리 | Supabase RPC |
| 댓글 | 자체 테이블 | Giscus |

## 동적 라우트

`[slug]` 는 빌드 타임에 경로를 전부 알려줘야 합니다.

```ts
export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}
```

이것만 지키면 나머지는 평범한 Next.js 와 다르지 않습니다.
