---
title: 'unified 로 마크다운 파이프라인 만들기'
date: '2026-07-26'
description: 'remark 와 rehype 를 어떤 순서로 엮었고, 왜 rehype-raw 는 넣지 않았는지 정리했습니다.'
tags: ['마크다운', 'Next.js']
series: '마크다운 렌더러'
seriesOrder: 1
---

## 체인의 순서

`unified` 는 플러그인을 꽂는 순서가 그대로 처리 순서입니다.

```ts
unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeStringify);
```

`remark-*` 는 마크다운 트리(mdast)를, `rehype-*` 는 HTML 트리(hast)를 다룹니다. 둘의 경계가 `remark-rehype` 입니다.
그래서 표나 체크리스트를 담당하는 `remark-gfm` 은 반드시 `remark-rehype` **앞**에 와야 합니다.

## rehype-raw 를 넣지 않은 이유

`rehype-raw` 를 넣으면 마크다운 안에 적은 raw HTML 이 실제 태그로 살아납니다.
편해 보이지만, 브라우저 에디터로 쓴 글을 그대로 렌더하는 구조에서는 입력이 곧 실행이 됩니다.

넣지 않으면 raw HTML 이 이스케이프되어 화면에 문자 그대로 나옵니다. 표현력을 조금 잃는 대신 걱정거리가 하나 줄었습니다.
나중에 필요해지면 sanitize 를 함께 넣기로 했습니다.
