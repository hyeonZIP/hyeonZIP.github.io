---
title: '블로그를 시작하며'
date: '2026-07-28'
description: 'Next.js static export 와 GitHub Pages 로 개인 블로그를 만들기 시작했습니다.'
tags: ['Next.js', 'GitHub Pages', '회고']
series: '블로그 만들기'
seriesOrder: 1
---

## 왜 만들었나

기록할 곳이 필요했습니다. 노션도 벨로그도 좋지만, 내 손으로 만든 공간에 글이 쌓이는 게 더 오래갈 것 같았습니다.

## 무엇으로 만들었나

- **Next.js (App Router)** — `output: 'export'` 로 정적 빌드
- **GitHub Pages** — 무료 호스팅, `main` 브랜치에 push 하면 자동 배포
- **마크다운** — 글은 전부 `content/posts/*.md` 파일

```ts
// next.config.mjs
const nextConfig = {
  output: 'export',
  trailingSlash: true,
};
```

## 앞으로

브라우저에서 바로 글을 쓰고 발행할 수 있는 에디터를 붙일 예정입니다.
